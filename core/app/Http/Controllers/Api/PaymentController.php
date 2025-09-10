<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use App\Models\Payments;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Support\Facades\Http;
use App\Models\SubscriptionManagement;
use App\Models\UserSubscriptionTotalLimit;
use App\Notifications\SubscriptionPaymentNotification;

class PaymentController extends Controller
{
    /**
     * Create a payment with immediate capture
     */
    public function createPayment(Request $request)
    {
        $request->validate([
            'subscription_id' => 'required|exists:subscription_management,id',
            'user_id'         => 'required|exists:users,id'
        ]);

        $subscription = SubscriptionManagement::findOrFail($request->subscription_id);
        $user         = User::findOrFail($request->user_id);

        $amount   = intval(round($subscription->price * 100)); // minor units
        $orderId  = Str::uuid();

        $payload = [
            'payment' => [
                'operation'  => 'PURCHASE',       // purchase directly
                'intent'     => 'AUTO_CAPTURE',   // capture immediately
                'recurrence' => [
                    'type'     => 'RECURRING',
                    'sequence' => 'FIRST'
                ]
            ],
            'order' => [
                'items' => [
                    [
                        'reference'        => 'SUBSCRIPTION-' . $subscription->id,
                        'name'             => $subscription->name,
                        'quantity'         => 1,
                        'unit'             => 'subscription',
                        'unitPrice'        => $amount,
                        'grossTotalAmount' => $amount,
                        'netTotalAmount'   => $amount
                    ]
                ],
                'amount'   => $amount,
                'currency' => 'SEK',
                'reference'=> $orderId
            ],
            'checkout' => [
                'integrationType' => 'HostedPaymentPage',
                'returnUrl'       => route('payment.return'),
                'cancelUrl'       => route('payment.cancel'),
                'termsUrl'        => 'https://example.com/terms'
            ],
            'notificationUrl' => route('payment.webhook')
        ];

        $response = Http::withHeaders([
            'Authorization'   => config('services.nexi.key'),
            'Content-Type'    => 'application/json',
            'Idempotency-Key' => (string) Str::uuid(),
        ])->post(config('services.nexi.base_url') . '/v1/payments', $payload);

        if ($response->successful()) {
            Payments::create([
                'user_id'         => $user->id,
                'subscription_id' => $subscription->id,
                'payment_uuid'    => $orderId,
                'amount'          => $amount,
                'currency'        => 'SEK',
                'status'          => 'pending', // until webhook updates
                'payment_method'  => 'nexi',
                'transaction_id'  => $response['paymentId'] ?? null,
                'payload'         => $response->json()
            ]);

            return response()->json([
                'status'      => 'success',
                'paymentId'   => $response['paymentId'],
                'checkoutUrl' => $response['hostedPaymentPageUrl'] ?? null
            ]);
        }

        return response()->json(['status' => 'error', 'message' => $response->body()], 400);
    }

    /**
     * Webhook from Nexi
     */
    public function webhook(Request $request)
    {
        \Log::info('Nexi Webhook:', [$request->all()]);

        $transactionId = $request->input('transactionId') ?? $request->input('transaction.id');
        $status        = $request->input('status') ?? $request->input('transaction.status');

        if ($transactionId && $status) {
            Payments::where('transaction_id', $transactionId)
                ->update(['status' => strtolower($status)]);
        }

        return response()->json(['status' => 'ok']);
    }

    public function paymentReturn(Request $request)
    {
        $paymentStatus = $this->chargePayment($request->query('paymentid'));
        return $paymentStatus;
        return response()->json(['status' => 'Payment completed']);
    }

    public function paymentCancel(Request $request)
    {
        return response()->json(['status' => 'Payment cancelled']);
    }

    public function chargePayment($paymentId)
    {
        $payment = Payments::where('transaction_id', $paymentId)->firstOrFail();
        $user    = User::find($payment->user_id);
        $subscription = SubscriptionManagement::find($payment->subscription_id);

        $amount = $payment->amount; // Already in minor units

        $response = Http::withHeaders([
            'Authorization'   => config('services.nexi.key'),
            'Content-Type'    => 'application/json',
            'Idempotency-Key' => (string) Str::uuid(),
        ])->post(config('services.nexi.base_url') . "/v1/payments/{$paymentId}/charges", [
            'amount' => $amount
        ]);

        if ($response->successful()) {
            $payment->update(['status' => 'charged']);

            

            if ($subscription) {
                $daysLimit = is_numeric($subscription->duration) 
                                ? (int) $subscription->duration 
                                : 30;

                $appliesLimit = (int) $subscription->number_of_job_applications;

                $userSubscription = UserSubscriptionTotalLimit::where('user_id', $payment->user_id)->first();

                if ($userSubscription) {
                    if ($userSubscription->end_date && $userSubscription->end_date->isFuture()) {
                        $userSubscription->update([
                            'total_days_limit'    => $userSubscription->total_days_limit + $daysLimit,
                            'total_applies_limit' => $userSubscription->total_applies_limit + $appliesLimit,
                            'end_date'            => $userSubscription->end_date->copy()->addDays($daysLimit),
                        ]);
                    } else {
                        $userSubscription->update([
                            'total_days_limit'    => $daysLimit,
                            'total_applies_limit' => $appliesLimit,
                            'start_date'          => now(),
                            'end_date'            => now()->addDays($daysLimit),
                        ]);
                    }
                } else {
                    UserSubscriptionTotalLimit::create([
                        'user_id'              => $payment->user_id,
                        'total_days_limit'     => $daysLimit,
                        'total_applies_limit'  => $appliesLimit,
                        'start_date'           => now(),
                        'end_date'             => now()->addDays($daysLimit),
                    ]);
                }
            }

            if ($user && $subscription) {
                $user->notify(new SubscriptionPaymentNotification(
                    'Subscription Purchased',
                    "Subscription purchased successfully – ({$subscription->name})"
                ));
            }

            return response()->json([
                'status'  => 'success',
                'message' => 'Payment charged successfully & subscription updated',
                'data'    => $response->json()
            ]);
        }

        if ($user && $subscription) {
            $user->notify(new SubscriptionPaymentNotification(
                'Payment Failed',
                "Payment failed for – ({$subscription->name}). Please try again."
            ));
        }

        return response()->json([
            'status'  => 'error',
            'message' => $response->body()
        ], 400);
    }



}
