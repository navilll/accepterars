<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\Payments;
use Illuminate\Http\Request;

class PaymentListController extends Controller
{
    public function index($id)
    {
        $subscriptions = Payments::with('subscription')
            ->where('user_id', $id)
            ->orderBy('id', 'desc')
            ->get() // fetch the data first
            ->map(function ($payment) {
                return [
                    'id' => $payment->id,
                    'subscription_name' => $payment->subscription->name ?? 'N/A',
                    'amount' => ($payment->amount) / 100,
                    'status' => $payment->status,
                    'currency' => $payment->currency,
                    'transaction_id' => $payment->transaction_id,
                    'payment_date' => $payment->created_at->format('d M Y'),
                ];
            });

        return Inertia::render('PaymentList/Index', [
            'subscriptions' => $subscriptions,
        ]);
    }
}
