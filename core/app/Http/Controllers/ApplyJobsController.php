<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\ApplyJobs;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\File;

class ApplyJobsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request, $id)
    {
        $search = $request->input('search');
        $appliedJobs = ApplyJobs::with(['job', 'attachments','user'])->filter(['search' => $search])->where('job_id',$id)->orderBy('id', 'desc');

        $appliedJobs = $appliedJobs->paginate(10)->withQueryString()->through(function ($applies) {
            return [
                'id'                => $applies->id,
                'description'       => $applies->description,
                'budget'            => $applies->budget,
                'status'            => $applies->status,
                'shortlisted'       => $applies->shortlisted,
                'attachments'       => $applies->attachments->map(function ($attachment) {
                    return [
                        'id'        => $attachment->id,
                        'file_name' => $attachment->file_name,
                        'url'       => asset('assets/img/apply-jobs-attachments/' . $attachment->file_name),
                    ];
                }),
                'category'         => $applies->job ? $applies->job->category->name : 'Not Found',
                'job_title'         => $applies->job ? $applies->job->title : 'Not Found',
                'job_budget'        => $applies->job ? $applies->job->budget : 'Not Found',
                'job_location'      => $applies->job ? $applies->job->location : 'Not Found',
                'job_deadline'      => $applies->job ? $applies->job->deadline : 'Not Found',
                'user_name'         => $applies->user ? $applies->user->name : 'Not Found',
                'created_days_ago'  => $applies->created_at->diffForHumans(),
                'created_at'        => $applies->created_at->format('d M Y'),
                'updated_at'        => $applies->updated_at->format('d M Y'),
            ];
        });

        return Inertia::render('AppliedJobs/Index', [
            'appliedJobs' => $appliedJobs,
            'jobId'       => $id,
            'searchTerm'  => $search ?? '',
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function shortlist(Request $request, $id)
    {
        $shortlist = ApplyJobs::findOrFail($id);
        $shortlist->shortlisted = $shortlist->shortlisted ? false : true;
        $shortlist->save();

        return redirect()->back()->with('success', 'Application Shortlisted');
    }

    public function shortlisted_jobs(Request $request)
    {
        $search = $request->input('search');
        $appliedJobs = ApplyJobs::with(['job', 'attachments','user'])->filter(['search' => $search])->where('shortlisted', true)->orderBy('id', 'desc');

        $appliedJobs = $appliedJobs->paginate(10)->withQueryString()->through(function ($applies) {
            return [
                'id'                => $applies->id,
                'description'       => $applies->description,
                'budget'            => $applies->budget,
                'status'            => $applies->status,
                'shortlisted'       => $applies->shortlisted,
                'attachments'       => $applies->attachments->map(function ($attachment) {
                    return [
                        'id'        => $attachment->id,
                        'file_name' => $attachment->file_name,
                        'url'       => asset('assets/img/apply-jobs-attachments/' . $attachment->file_name),
                    ];
                }),
                'category'         => $applies->job ? $applies->job->category->name : 'Not Found',
                'job_title'         => $applies->job ? $applies->job->title : 'Not Found',
                'job_budget'        => $applies->job ? $applies->job->budget : 'Not Found',
                'job_location'      => $applies->job ? $applies->job->location : 'Not Found',
                'job_deadline'      => $applies->job ? $applies->job->deadline : 'Not Found',
                'user_name'         => $applies->user ? $applies->user->name : 'Not Found',
                'created_days_ago'  => $applies->created_at->diffForHumans(),
                'created_at'        => $applies->created_at->format('d M Y'),
                'updated_at'        => $applies->updated_at->format('d M Y'),
            ];
        });

        return Inertia::render('AppliedJobs/Shortlisted', [
            'appliedJobs' => $appliedJobs,
            'searchTerm'  => $search ?? '',
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'job_id' => 'required|exists:job_posts,id',
            'description' => 'required|string',
            'budget' => 'required|numeric|min:0',
            'attachments' => 'nullable|array',
            'attachments.*' => 'file|mimes:pdf,jpg,jpeg,png,doc,docx|max:5120',
        ]);

        $applyJobs = ApplyJobs::create([
            'user_id' => auth()->id(),
            'job_id' => $request->input('job_id'),
            'description' => $request->input('description'),
            'budget' => $request->input('budget'),
        ]);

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

        return redirect()->route('jobs.index')->with('success', 'Job post created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(ApplyJobs $applyJobs)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(ApplyJobs $applyJobs)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, ApplyJobs $applyJobs)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(ApplyJobs $applyJobs)
    {
        $applyJobs->load('attachments');

        // Delete each file from storage
        foreach ($applyJobs->attachments as $attachment) {
            $filePath = public_path('assets/img/apply-jobs-attachments/' . $attachment->file_name);
            if (File::exists($filePath)) {
                File::delete($filePath);
            }
        }

        // Delete attachments from the database
        $applyJobs->attachments()->delete();

        // Delete the job post
        $applyJobs->delete();

        return redirect()->back()->with('success', 'Application data deleted successfully.');
    }
}
