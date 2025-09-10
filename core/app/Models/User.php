<?php

namespace App\Models;

use App\Models\JobPost;
use App\Models\Category;
use App\Models\ApplyJobs;
use App\Models\RatingAndReviews;
use Laravel\Sanctum\HasApiTokens;
use App\Models\UserProfileDocuments;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasApiTokens,HasFactory, Notifiable;

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $guarded = [];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function category()
    {
        return $this->belongsTo(Category::class, 'category_id', 'id');
    }

    public function documents()
    {
        return $this->hasMany(UserProfileDocuments::class,'user_id');
    }

    public function ratings()
    {
        return $this->hasMany(RatingAndReviews::class,'user_id');
    }

    public function jobPosts()
    {
        return $this->hasMany(JobPost::class);
    }

    public function ApplyJobs()
    {
        return $this->hasMany(ApplyJobs::class,'user_id');
    }

    public function scopeFilter(Builder $query, $filters)
    {
        if (!empty($filters['search'])) {
            $query->where(function ($q) use ($filters) {
                $q->where('email', 'like', "%{$filters['search']}%")
                  ->orWhere('name', 'like', "%{$filters['search']}%");
            });
        }
    }
}
