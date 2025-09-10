<?php

namespace App\Http\Controllers\Api;

use Carbon\Carbon;
use Illuminate\Http\Request;
use App\Models\Payments;
use App\Models\UserSubscriptionTotalLimit;
use App\Http\Controllers\Controller;
use App\Models\SubscriptionManagement;

class SubscriptionController extends Controller
{
    public function index()
    {
        $subcriptions = SubscriptionManagement::where('status','Active')->get()->map(function ($subcription) {
            return [
                'id'                         => $subcription->id,
                'name'                       => $subcription->name,
                'price'                      => $subcription->price,
                'number_of_job_applications' => $subcription->number_of_job_applications,
                'duration'                   => $subcription->duration,
                'description'                => $subcription->description,
                'status'                     => $subcription->status,
                'created_at_human'           => $subcription->created_at->diffForHumans(),
            ];
        });
    
        return response()->json([
            'status' => true,
            'data' => $subcriptions,
        ]);
    }

	public function mySubscriptions()
	{
    	$userId = auth()->id();

       	$subscriptions = Payments::with('subscription')
    		->where('user_id', $userId)
    		->where('status', 'charged')
            ->get()
    		->map(function ($payment) {
       			$startDate = $payment->created_at;
        		$endDate = $startDate->copy()
            	->addDays((int)($payment->subscription->duration ?? 30));

            	$status = Carbon::now()->between($startDate, $endDate) ? 'active' : 'inactive';

            return [
                'subscription_name' => $payment->subscription->name ?? null,
                'price' => $payment->subscription->price,
                'created_date' => $startDate->format('Y-m-d'),
                'end_date' => $endDate->format('Y-m-d'),
                'status' => $status,
            ];
        });

    	return response()->json([
        	'status' => true,
        	'data' => $subscriptions
    	]);
	}

	public function activeSubscription()
	{
    	$userId = auth()->id();

    	$latestPayment = Payments::with('subscription')
        	->where('user_id', $userId)
        	->where('status', 'charged')
        	->latest()
        	->first();

    	$limits = UserSubscriptionTotalLimit::where('user_id', $userId)->latest()->first();

    	if (!$limits || !$latestPayment) {
        	return response()->json([
            	'status' => false,
            	'message' => 'No active subscription found'
        	]);
    	}

        $status = Carbon::now()->between($limits->start_date, $limits->end_date)
                ? 'active'
                : 'inactive';

    	$data = [
        	'subscription_name' => $latestPayment->subscription->name ?? null,
        	'renewal_date' => $limits->end_date->format('Y-m-d'),
        	'total_applies_limit' => $limits->total_applies_limit,
        	'status' => $status,
    	];

    	return response()->json([
        	'status' => true,
        	'data' => $data
    	]);
	}
}
