<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\JobPost;
use App\Models\Category;
use Illuminate\Support\Str;
use Illuminate\Http\Request;
use App\Models\JobAttachment;
use Illuminate\Support\Facades\File;

class JobPostController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $search = $request->input('search');
        $jobPost = JobPost::with('category','user','attachments')->filter(['search' => $search])->orderBy('id', 'desc')->paginate(10)->withQueryString()->through(function ($job) {
            return [
                'id' => $job->id,
                'title' => $job->title,
                'budget' => $job->budget,
                'location' => $job->location,
                'deadline' => $job->deadline,
                'category' => $job->category ? $job->category->name : 'Uncategorized',
                'other_category' => $job->other_category ? $job->other_category : "NULL",
                'created_date' => $job->created_at->format('Y-m-d'),
                'user' => $job->user->name,
                'description' => $job->description,
                'status' => $job->status,
                'attachments' => $job->attachments->map(function ($attachment) {
                    return [
                        'id' => $attachment->id,
                        'file_name' => $attachment->file_name,
                        'url' => asset('assets/img/jobs-attachments/' . $attachment->file_name),
                    ];
                })->toArray(),
            ];
        });

        return Inertia::render('JobPost/Index', [
            'jobPosts' => $jobPost,
            'searchTerm' => $search ?? '',
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = Category::select('id', 'name')->get();

        return Inertia::render('JobPost/Create',[
            'categories' => $categories,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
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
            'category'    => 'required',
            'other_category'  => 'required_if:category,3|nullable',
        ], [
            'other_category.required_if' => 'Please specify a category if you selected "Other".',
        ]);

        $jobPost = JobPost::create([
            'user_id' => auth()->id(),
            'title' => $request->input('title'),
            'description' => $request->input('description'),
            'category_id' => $request->input('category'),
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

        return redirect()->route('jobs.index')->with('success', 'Job post created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(JobPost $jobPost)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(JobPost $jobPost)
    {
        $categories = Category::select('id', 'name')->get();
        return Inertia::render('JobPost/Edit', [
            'jobPost' => $jobPost,
            'categories' => $categories,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, JobPost $jobPost)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'description' => 'required|string',
            'location' => 'required|string|max:255',
            'budget' => 'required|numeric|min:0',
            'deadline' => 'required|date',
            'attachments' => 'nullable|array',
            'attachments.*' => 'file|mimes:pdf,jpg,jpeg,png,doc,docx|max:5120',
            'attachments_to_remove' => 'nullable|array',
            'attachments_to_remove.*' => 'integer|exists:job_post_attachments,id',
            'category_id' => 'required',
            'other_category' => 'required_if:category,3|nullable',
        ], [
            'other_category.required_if' => 'Please specify a category if you selected "Other".',
        ]);
    
        // Update job post
        $jobPost->update([
            'title' => $request->input('title'),
            'description' => $request->input('description'),
            'category_id' => $request->input('category_id'),
            'location' => $request->input('location'),
            'budget' => $request->input('budget'),
            'deadline' => $request->input('deadline'),
            'other_category' => $request->input('other_category'),
        ]);
    
        // Add new attachments
        $files = [];
        if ($request->hasFile('attachments')) {
            foreach ($request->file('attachments') as $file) {
                $fileName = uniqid() . '.' . $file->getClientOriginalExtension();
                $file->move(public_path('assets/img/jobs-attachments'), $fileName);
                $files[] = ['file_name' => $fileName];
            }
    
            if (!empty($files)) {
                $jobPost->attachments()->createMany($files);
            }
        }
    
        return redirect()->route('jobs.index')->with('success', 'Job post updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(JobPost $jobPost)
    {
        $jobPost->load('attachments');
        // Delete each file from storage
        foreach ($jobPost->attachments as $attachment) {
            $filePath = public_path('assets/img/jobs-attachments/' . $attachment->file_name);
            if (File::exists($filePath)) {
                File::delete($filePath);
            }
        }

        // Delete attachments from the database
        $jobPost->attachments()->delete();
        $jobPost->applied_jobs()->delete();

        // Delete the job post
        $jobPost->delete();

        return redirect()->route('jobs.index')->with('success', 'Job post and attachments deleted successfully.');
    }
}
