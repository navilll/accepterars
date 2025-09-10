<?php

namespace App\Models;

use App\Models\User;
use App\Models\JobPost;
use App\Models\ApplyJobsAttachments;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Builder;

class ApplyJobs extends Model
{
    protected $guarded = [];

    public function attachments()
    {
        return $this->hasMany(ApplyJobsAttachments::class,'applied_job_id');
    }

    public function job()
    {
        return $this->belongsTo(JobPost::class, 'job_id');
    }

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function scopeFilter(Builder $query, $filters)
    {
        if (!empty($filters['search'])) {
            $query->where(function ($q) use ($filters) {
                $q->where('budget', 'like', "%{$filters['search']}%");
            });
        }
    }
}
