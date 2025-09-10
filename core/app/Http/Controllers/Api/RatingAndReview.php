<?php

namespace App\Http\Controllers\Api;

use App\Models\JobPost;
use App\Models\ApplyJobs;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use App\Models\RatingAndReviews;
use App\Http\Controllers\Controller;
use App\Notifications\JobClosedNotification;

class RatingAndReview extends Controller
{
    public function index($id)
    {
        $job = JobPost::with(['category', 'attachments', 'applied_jobs', 'user'])->findOrFail($id);

        $formatted = [
            'id'                => $job->id,
            'title'             => $job->title,
            'description'       => $job->description,
            'location'          => $job->location,
            'budget'            => $job->budget,
            'deadline'          => Carbon::parse($job->deadline)->format('d/M/Y'),
            'other_category'    => $job->other_category,
            'category'          => $job->category ? [
                'id'        => $job->category->id,
                'name'      => $job->category->name,
                'created_at'=> $job->category->created_at->diffForHumans(),
            ] : null,
            'user'              => $job->user ? [
                'id'        => $job->user->id,
                'name'      => $job->user->name,
                'email'     => $job->user->email,
            ] : null,
            'attachments'       => $job->attachments->map(function ($attachment) {
                return [
                    'id'        => $attachment->id,
                    'file_name' => $attachment->file_name,
                    'url'       => asset('assets/img/jobs-attachments/' . $attachment->file_name),
                ];
            }),
            'number_of_applies' => $job->applied_jobs->count(),
            'created_days_ago'  => $job->created_at->diffForHumans(),
            'created_at'        => $job->created_at->format('d/M/Y'),
            'updated_at'        => $job->updated_at->format('d/M/Y'),
        ];

        return response()->json([
            'status' => true,
            'jobPost' => $formatted,
        ]);
    }


    public function indexRatingAndReview($id)
    {
        $ratings = RatingAndReviews::with(['user'])
            ->where('user_id', $id)
            ->get()
            ->map(function ($rating) {
                return [
                    'id'        => $rating->id,
                    'user_id'   => $rating->user_id,
                    'rating'    => $rating->rating,
                    'review'    => $rating->review,
                    'created_at'=> $rating->created_at->format('d/M/Y'),
                    'user'      => [
                        'id'    => $rating->user->id,
                        'name'  => User::where('user_id',$rating->rated_by)->get('name'),
                        'email' => $rating->user->email,
                        'category' => $rating->user->category ? [
                            'id'    => $rating->user->category->id,
                            'name'  => $rating->user->category->name,
                        ] : null,
                    ],
                ];
            });

        return response()->json([
            'status' => true,
            'ratings' => $ratings,
        ]);
    }



    public function store(Request $request)
    {
        $request->validate([
            'apply_id' => 'required',
            'job_post_id' => 'required|exists:job_posts,id',
            'rating' => 'required|integer|min:1|max:5',
            'review' => 'nullable|string|max:1000',
        ]);

        $ratingandReview = RatingAndReviews::create([
            'job_id' => $request->input('job_post_id'),
            'user_id' => $request->apply_id,
            'rating' => $request->input('rating'),
            'review' => $request->input('review'),
        ]);

        $jobClosed = JobPost::findOrFail($request->input('job_post_id'));
        $jobClosed->status = 'closed';
        $jobClosed->closed_by = $request->input('apply_id');
        $jobClosed->save();

        $completedApplyJob = ApplyJobs::findOrFail($request->input('apply_id'));
        $completedApplyJob->shortlisted = 3;
        $completedApplyJob->save();

        $jobClosed->user->notify(new JobClosedNotification($jobClosed));

        return response()->json([
            'status' => true,
            'message' => 'Rating and review submitted successfully.',
        ]);
    }
}
