<?php

namespace App\Http\Controllers;

use Carbon\Carbon;
use App\Models\User;
use Inertia\Inertia;
use App\Models\JobPost;
use App\Models\Category;
use App\Models\ApplyJobs;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index()
    {
        $usercount = User::count();
        $jobpostcount = JobPost::count();
        $categorycount = Category::count();
        $applyjobcount = ApplyJobs::count();
        $shortlistedApplications = ApplyJobs::where('shortlisted',1)->count();
        $completedApplications = ApplyJobs::where('shortlisted',3)->count();

        $jobPostCountThisMonth = JobPost::whereMonth('created_at', Carbon::now()->month)
        ->whereYear('created_at', Carbon::now()->year)->count();
        
        return Inertia::render('Dashboard/Dashboard',[
            'usercount' => $usercount,
            'jobpostcount' => $jobpostcount,
            'categorycount' => $categorycount,
            'applyjobcount' => $applyjobcount,
            'jobPostCountThisMonth' => $jobPostCountThisMonth,
            'shortlistedApplications' => $shortlistedApplications,
            'completedApplications' => $completedApplications,
        ]);
    }
}
