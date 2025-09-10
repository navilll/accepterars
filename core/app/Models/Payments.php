<?php

namespace App\Models;

use App\Models\User;
use App\Models\SubscriptionManagement;
use Illuminate\Database\Eloquent\Model;

class Payments extends Model
{
    protected $fillable = [
        'user_id',
        'subscription_id',
        'payment_uuid',
        'amount',
        'currency',
        'status',
        'payment_method',
        'transaction_id',
        'payload',
    ];

    protected $casts = [
        'payload' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function subscription()
    {
        return $this->belongsTo(SubscriptionManagement::class);
    }
}
