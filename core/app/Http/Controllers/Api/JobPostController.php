<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use App\Models\JobPost;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use Illuminate\Support\Carbon;
use App\Http\Controllers\Controller;
use App\Notifications\JobPostedNotification;

class JobPostController extends Controller
{
    public function all_jobs(Request $request)
    {
        $categoryIds = $request->input('categories');

        if (is_string($categoryIds)) {
            $categoryIds = explode(',', $categoryIds);
        }
    
        $jobPostsQuery = JobPost::with(['category', 'attachments', 'user', 'applied_jobs'])
            ->where('status', 'open')
            ->when(auth()->check(), function ($query) {
                $query->where('user_id', '!=', auth()->id())
                    ->whereDoesntHave('applied_jobs', function ($q) {
                        $q->where('user_id', auth()->id());
                    });
            })
            ->when(!empty($categoryIds), function ($query) use ($categoryIds) {
                $query->whereIn('category_id', $categoryIds);
            })
            ->orderBy('id', 'desc');
            
        $jobPosts = $jobPostsQuery->paginate(10)->withQueryString()->through(function ($job) {
            return [
                'id'                => $job->id,
                'title'             => $job->title,
                'description'       => $job->description,
                'location'          => $job->location,
                'budget'            => $job->budget,
                'deadline'          => Carbon::parse($job->deadline)->format('d M Y'),
                'other_category'    => $job->other_category,
                'category'          => $job->category ? [
                    'id'            => $job->category->id,
                    'name'          => $job->category->name,
                    'created_at'    => $job->category->created_at->diffForHumans(),
                ] : null,
                'user'              => [
                    'id'            => $job->user->id,
                    'name'          => $job->user->name,
                    'email'         => $job->user->email,
                ],
                'attachments'       => $job->attachments->map(function ($attachment) {
                    return [
                        'id'        => $attachment->id,
                        'file_name' => $attachment->file_name,
                        'url'       => asset('assets/img/jobs-attachments/' . $attachment->file_name),
                    ];
                }),
                'number_of_applies' => $job->applied_jobs->count(),
                'status'            => $job->status,
                'created_days_ago'  => $job->created_at->diffForHumans(),
                'created_at'        => $job->created_at->format('d M Y'),
                'updated_at'        => $job->updated_at->format('d M Y'),
            ];
        });
            
        return response()->json([
            'status' => true,
            'jobPosts' => $jobPosts,
        ]);
    }

    public function index(Request $request)
    {
        
        $jobPosts = JobPost::with('category','attachments','applied_jobs')
        ->where([
            'user_id' => auth()->id(),
        ])
        ->orderBy('id', 'desc')
        ->paginate(10)
        ->withQueryString()
        ->through(function ($job) {
            return [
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
                'user'              => [
                    'id'        => $job->user->id,
                    'name'      => $job->user->name,
                    'email'     => $job->user->email,
                ],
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
        });

        return response()->json([
            'status' => true,
            'jobPosts' => $jobPosts,
        ]);
    }
    
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'location' => 'required|string|max:255',
            'budget' => 'required|numeric|min:0',
            'deadline' => 'required|date',
            'attachments' => 'nullable|array',
            'attachments.*' => 'file|mimes:pdf,jpg,jpeg,png,doc,docx|max:5120',
            'category_id'    => 'required|exists:categories,id',
            'other_category'  => 'required_if:category_id,3|nullable',
        ], [
            'other_category.required_if' => 'Please specify a category if you selected "Other".',
        ]);

        $jobPost = JobPost::create([
            'user_id' => auth()->id(),
            'title' => $request->input('title'),
            'description' => $request->input('description'),
            'category_id' => $request->input('category_id'),
            'location' => $request->input('location'),
            'budget' => $request->input('budget'),
            'deadline' => $request->input('deadline'),
            'other_category' => $request->input('other_category'),
        ]);

        $files = [];

        if ($request->hasFile('attachments')) {
            foreach ($request->file('attachments') as $file) {
                $fileName = uniqid() . '.' . $file->getClientOriginalExtension();
                $file->move(public_path('assets/img/jobs-attachments'), $fileName);

                $files[] = ['file_name' => $fileName];
            }
        }

        if (!empty($files)) {
            $jobPost->attachments()->createMany($files);
        }

        $user = User::find(auth()->id());
        $user->notify(new JobPostedNotification($jobPost));

        return response()->json([
            'status' => true,
            'message' => 'Job Created successfully',
        ]);

    }
}
