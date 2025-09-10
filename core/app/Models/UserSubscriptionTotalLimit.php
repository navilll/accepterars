<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class UserSubscriptionTotalLimit extends Model
{
    protected $guarded = [];

    protected $casts = [
        'start_date' => 'datetime',
        'end_date'   => 'datetime',
    ];
}
