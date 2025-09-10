<?php

namespace App\Http\Controllers\Api;

use App\Models\ApplyJobs;
use Illuminate\Http\Request;
use App\Models\RatingAndReviews;
use App\Http\Controllers\Controller;
use App\Notifications\ShortlistNotification;

class ProposalController extends Controller
{
    public function index(Request $request, $id)
    {
        $proposal = ApplyJobs::with(['job', 'attachments'])->find($id);

        $formattedProposal = [
            'id'                => $proposal->id,
            'description'       => $proposal->description,
            'budget'            => $proposal->budget,
            'job_status'        => $proposal->job->status,
            'shortlisted'       => $proposal->shortlisted,
            'category'          => $proposal->job && $proposal->job->category ? [
                'id'            => $proposal->job->category->id,
                'name'          => $proposal->job->category->name,
            ] : null,
            'attachments'       => $proposal->attachments->map(function ($attachment) {
                return [
                    'id'        => $attachment->id,
                    'file_name' => $attachment->file_name,
                    'url'       => asset('assets/img/apply-jobs-attachments/' . $attachment->file_name),
                ];
            }),
            'created_days_ago'  => $proposal->created_at->diffForHumans(),
            'created_at'        => $proposal->created_at->format('d M Y'),
            'updated_at'        => $proposal->updated_at->format('d M Y'),
        ];

        return response()->json([
            'status' => true,
            'proposal' => $formattedProposal,
        ]);
    }

    public function shortlist(Request $request, $id)
    {
        $proposal = ApplyJobs::findOrFail($id);
        $proposal->shortlisted = true;
        $proposal->save();

        $job = $proposal->job;
        $proposal->user->notify(new ShortlistNotification($job));

        return response()->json([
            'status' => true,
            'message' => $proposal->shortlisted ? 'Proposal shortlisted successfully.' : 'Failed to shortlist proposal.',
        ]);
    }

    public function shortlisted_list(Request $request, $id)
    {
        $shortlistedProposals = ApplyJobs::with(['job', 'attachments','user'])
            ->where(function ($query) {
                $query->where('shortlisted', true)
                    ->orWhere('shortlisted', 3);
                })
            ->where('job_id', $id)
            ->orderBy('id', 'desc')
            ->paginate(10)
            ->withQueryString()
            ->through(function ($proposal) {
                return [
                    'id'                => $proposal->id,
                    'job_id'            => $proposal->job_id,
                    'closed_by'        => $proposal->job->closed_by,
                    'description'       => $proposal->description,
                    'budget'            => $proposal->budget,
                    'job_status'        => $proposal->job->status,
                    'shortlisted'            => $proposal->shortlisted,
                    'category'          => $proposal->job->category ? [
                        'id'            => $proposal->job->category->id,
                        'name'          => $proposal->job->category->name,
                    ] : null,
                    'attachments'       => $proposal->attachments->map(function ($attachment) {
                        return [
                            'id'        => $attachment->id,
                            'file_name' => $attachment->file_name,
                            'url'       => asset('assets/img/apply-jobs-attachments/' . $attachment->file_name),
                        ];
                    }),
                    'rating_and_review' => RatingAndReviews::where('user_id', $proposal->user_id)
                        ->get(),
                    'user'              => $proposal->user ? [
                        'id'            => $proposal->user->id,
                        'name'          => $proposal->user->name,
                        'email'         => $proposal->user->email,
                    ] : null,
                    'created_days_ago'  => $proposal->created_at->diffForHumans(),
                    'created_at'        => $proposal->created_at->format('d M Y'),
                    'updated_at'        => $proposal->updated_at->format('d M Y'),
                ];
            });

        return response()->json([
            'status' => true,
            'shortlistedProposals' => $shortlistedProposals,
        ]);
    }
}
