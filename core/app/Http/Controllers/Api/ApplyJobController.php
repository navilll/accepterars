<?php

namespace App\Http\Controllers\Api;

use Carbon\Carbon;
use App\Models\User;
use App\Models\JobPost;
use App\Models\ApplyJobs;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\UserSubscriptionTotalLimit;
use App\Notifications\JobApplicantNotification;
use App\Notifications\JobApplicationNotification;

class ApplyJobController extends Controller
{
    public function index(Request $request, $id)
    {
        $appliedJobs = ApplyJobs::with(['job', 'attachments','user'])->where('job_id',$id)->where('shortlisted', '=' , 0)->orderBy('id', 'desc');

        $appliedJobs = $appliedJobs->paginate(10)->withQueryString()->through(function ($applies) {
            return [
                'id'                => $applies->id,
                'description'       => $applies->description,
                'budget'            => $applies->budget,
                'job_status'        => $applies->job->status,
                'applcant_status'   => $applies->status,
                'shortlisted'       => $applies->shortlisted,
                'category'          => $applies->job->category ? [
                    'id'            => $applies->job->category->id,
                    'name'          => $applies->job->category->name,
                ] : null,
                'attachments'       => $applies->attachments->map(function ($attachment) {
                    return [
                        'id'        => $attachment->id,
                        'file_name' => $attachment->file_name,
                        'url'       => asset('assets/img/apply-jobs-attachments/' . $attachment->file_name),
                    ];
                }),
                'user'              => $applies->user ? [
                    'id'            => $applies->user->id,
                    'name'          => $applies->user->name,
                    'email'         => $applies->user->email,
                ] : null,
                'created_days_ago'  => $applies->created_at->diffForHumans(),
                'created_at'        => $applies->created_at->format('d M Y'),
                'updated_at'        => $applies->updated_at->format('d M Y'),
            ];
        });
        
        return response()->json([
            'status' => true,
            'applyJobs' => $appliedJobs,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'job_id' => 'required|exists:job_posts,id',
            'description' => 'required|string',
            'budget' => 'required|numeric|min:0',
            'attachments' => 'nullable|array',
            'attachments.*' => 'file|mimes:pdf,jpg,jpeg,png,doc,docx|max:5120',
        ]);

        // 🔹 Check user's subscription limits
        $userLimit = UserSubscriptionTotalLimit::where('user_id', auth()->id())->first();

        if (!$userLimit) {
            return response()->json([
                'status' => false,
                'message' => 'You do not have an active subscription to apply for jobs.',
            ], 403);
        }

        // Convert end_date to Carbon for comparison
        $endDate = $userLimit->end_date ? Carbon::parse($userLimit->end_date) : null;

        if ($userLimit->total_applies_limit <= 0) {
            return response()->json([
                'status' => false,
                'message' => 'You have reached your maximum allowed job applications.',
            ], 403);
        }

        if ($endDate && $endDate->isPast()) {
            return response()->json([
                'status' => false,
                'message' => 'Your subscription period has ended. Please renew to apply for jobs.',
            ], 403);
        }

        // 🔹 Create job application
        $applyJobs = ApplyJobs::create([
            'user_id' => auth()->id(),
            'job_id' => $request->input('job_id'),
            'description' => $request->input('description'),
            'budget' => $request->input('budget'),
        ]);

        // Handle file uploads
        $files = [];
        if ($request->hasFile('attachments')) {
            foreach ($request->file('attachments') as $file) {
                $fileName = uniqid() . '.' . $file->getClientOriginalExtension();
                $file->move(public_path('assets/img/apply-jobs-attachments'), $fileName);
                $files[] = ['file_name' => $fileName];
            }
        }
        if (!empty($files)) {
            $applyJobs->attachments()->createMany($files);
        }

        // 🔹 Send notifications
        $user = User::find(auth()->id());
        $job = JobPost::find($request->job_id);
        $job->user->notify(new JobApplicationNotification($job, $user));
        $user->notify(new JobApplicantNotification($job));

        // 🔹 Decrease the applies limit
        $userLimit->decrement('total_applies_limit', 1);

        return response()->json([
            'status' => true,
            'message' => 'Applied For Job Successfully',
        ]);
    }


    public function my_applys(Request $request)
    {
        $userId = auth()->id();
        $appliedJobs = ApplyJobs::with(['job', 'attachments','user'])->where('user_id', $userId)->orderBy('id', 'desc');

        $appliedJobs = $appliedJobs->paginate(10)->withQueryString()->through(function ($applies) {
            return [
                'id'                => $applies->id,
                'description'       => $applies->description,
                'budget'            => $applies->budget,
                'job'               => $applies->job,
                'job_user_id'               => $applies->job->user,
                'job_attachments'   => $applies->job->attachments->map(function ($attachment) {
                    return [
                        'id'        => $attachment->id,
                        'file_name' => $attachment->file_name,
                        'url'       => asset('assets/img/jobs-attachments/' . $attachment->file_name),
                    ];
                }),
                'shortlisted'       => $applies->shortlisted,
                'category'          => $applies->job->category ? [
                    'id'            => $applies->job->category->id,
                    'name'          => $applies->job->category->name,
                ] : null,
                'attachments'       => $applies->attachments->map(function ($attachment) {
                    return [
                        'id'        => $attachment->id,
                        'file_name' => $attachment->file_name,
                        'url'       => asset('assets/img/apply-jobs-attachments/' . $attachment->file_name),
                    ];
                }),
                'job_title'         => $applies->job->title,
                'user'              => $applies->user ? [
                    'id'            => $applies->user->id,
                    'name'          => $applies->user->name,
                    'email'         => $applies->user->email,
                ] : null,
                'created_days_ago'  => $applies->created_at->diffForHumans(),
                'created_at'        => $applies->created_at->format('d M Y'),
                'updated_at'        => $applies->updated_at->format('d M Y'),
            ];
        });
        
        return response()->json([
            'status' => true,
            'applyJobs' => $appliedJobs,
        ]);
    }
}
