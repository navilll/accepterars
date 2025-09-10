<?php

namespace App\Models;

use App\Models\Payments;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

class SubscriptionManagement extends Model
{
    protected $guarded = [];

    public function scopeFilter(Builder $query, $filters)
    {
        if (!empty($filters['search'])) {
            $query->where(function ($q) use ($filters) {
                $q->where('name', 'like', "%{$filters['search']}%");
            });
        }
    }

    public function payments()
    {
        return $this->hasMany(Payments::class, 'subscription_id');
    }
}
