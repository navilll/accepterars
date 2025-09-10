<?php

namespace App\Models;

use App\Models\User;
use App\Models\Category;
use App\Models\ApplyJobs;
use App\Models\JobAttachment;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

class JobPost extends Model
{
    protected $guarded = [];

    public function attachments()
    {
        return $this->hasMany(JobAttachment::class,'job_id');
    }

    public function applied_jobs()
    {
        return $this->hasMany(ApplyJobs::class, 'job_id');
    }

    public function category()
    {
        return $this->belongsTo(Category::class);
    }
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function scopeFilter(Builder $query, $filters)
    {
        if (!empty($filters['search'])) {
            $query->where(function ($q) use ($filters) {
                $q->where('title', 'like', "%{$filters['search']}%")
                ->orWhere('budget', 'like', "%{$filters['search']}%");
            });
        }
    }
}
