<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use Illuminate\Foundation\Application;
use App\Http\Controllers\JobPostController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\AppUsersController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ApplyJobsController;
use App\Http\Controllers\ContactUsController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\PaymentListController;
use App\Http\Controllers\BannerSliderController;
use App\Http\Controllers\RatingAndReviewController;
use App\Http\Controllers\CMSpages\AboutUsController;
use App\Http\Controllers\Setting\AppSettingController;
use App\Http\Controllers\CMSpages\PrivacyPolicyController;
use App\Http\Controllers\SubscriptionManagementController;
use App\Http\Controllers\CMSpages\TermsAndConditionsController;

Route::get('/', function () {
    return redirect()->route('dashboard');
});
Route::get('/login', function () {
    return Inertia::render('Auth/Login', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// Route::get('/dashboard', function () {
//     return Inertia::render('Dashboard/Dashboard');
// })->middleware(['auth', 'verified', 'is_admin'])->name('dashboard');

Route::middleware('auth', 'is_admin')->group(function () {
    // Dashboard
    Route::get('/dashboard', [DashboardController::class, 'index'])->name('dashboard');

    //profile  
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // Settings
    Route::prefix('privacy-policy')->group(function() {
        Route::get('/', [PrivacyPolicyController::class, 'index'])->name('privacy-policy.index');
        Route::get('/create', [PrivacyPolicyController::class, 'create'])->name('privacy-policy.create');
        Route::post('/store', [PrivacyPolicyController::class, 'store'])->name('privacy-policy.store');
    });

    Route::prefix('about-us')->group(function() {
        Route::get('/', [AboutUsController::class, 'index'])->name('about-us.index');
        Route::get('/create', [AboutUsController::class, 'create'])->name('about-us.create');
        Route::post('/store', [AboutUsController::class, 'store'])->name('about-us.store');
    });

    Route::prefix('terms-and-conditions')->group(function() {
        Route::get('/', [TermsAndConditionsController::class, 'index'])->name('terms-and-conditions.index');
        Route::get('/create', [TermsAndConditionsController::class, 'create'])->name('terms-and-conditions.create');
        Route::post('/store', [TermsAndConditionsController::class, 'store'])->name('terms-and-conditions.store');
    });

    Route::prefix('app-setting')->group(function() {
        Route::get('/index', [AppSettingController::class, 'index'])->name('app-setting.index');
        Route::post('/app-logo', [AppSettingController::class, 'app_logo_update'])->name('app-setting.app-logo-update');
        Route::post('/app-management', [AppSettingController::class, 'app_management_update'])->name('app-setting.app-management-update');
        Route::post('/faqs/create', [AppSettingController::class, 'create_faqs'])->name('app-setting.faqs-create');
        Route::post('/faqs/{id}/delete', [AppSettingController::class, 'delete_faqs'])->name('app-setting.faqs-delete');
    });

    Route::resource('user', AppUsersController::class)->except(['update','destroy']);
    Route::post('user/{user}/update', [AppUsersController::class, 'update'])->name('user.update');
    Route::get('user/{user}/destroy', [AppUsersController::class, 'destroy'])->name('user.destroy');

    Route::resource('jobs', JobPostController::class)->except(['update','destroy'])->parameters(['jobs' => 'jobPost']);
    Route::post('jobs/{jobPost}/update', [JobPostController::class, 'update'])->name('jobs.update');
    Route::get('jobs/{jobPost}/destroy', [JobPostController::class, 'destroy'])->name('jobs.destroy');

    Route::resource('apply-job', ApplyJobsController::class)->except(['update','destroy'])->parameters(['apply-job' => 'ApplyJobs']);
    Route::get('jobs/{id}/applies', [ApplyJobsController::class, 'index'])->name('apply-job.index');
    Route::get('jobs/applied/{applyJobs}/destroy', [ApplyJobsController::class, 'destroy'])->name('apply-job.destroy');
    Route::get('jobs/applied/{id}/shortlist', [ApplyJobsController::class, 'shortlist'])->name('apply-job.shortlist');
    Route::get('/shortlisted-jobs', [ApplyJobsController::class, 'shortlisted_jobs'])->name('apply-job.shortlisted-jobs');
    
    Route::resource('subscription-management', SubscriptionManagementController::class)->except(['destroy']);
    Route::get('subscription-management/{subscriptionManagement}/destroy', [SubscriptionManagementController::class, 'destroy'])->name('subscription-management.destroy');
    Route::put('subscription-management/{subscriptionManagement}/change-status', [SubscriptionManagementController::class, 'change_status'])->name('subscription-management.change-status');

    Route::resource('categories', CategoryController::class)->except(['destroy']);
    Route::get('categories/{category}/destroy', [CategoryController::class, 'destroy'])->name('categories.destroy');

    Route::resource('support', ContactUsController::class)->except(['destroy']);
    Route::get('support/{contactUs}/destroy', [ContactUsController::class, 'destroy'])->name('support.destroy');
    
    Route::resource('rating', RatingAndReviewController::class)->except(['destroy']);
    Route::get('rating/{RatingAndReviews}/destroy', [RatingAndReviewController::class, 'destroy'])->name('rating.destroy');

    Route::resource('banner', BannerSliderController::class)->except(['update','destroy']);
    Route::get('banner/{bannerSlider}/destroy', [BannerSliderController::class, 'destroy'])->name('banner.destroy');

    //payment list
    Route::get('user/payment/{id}/list', [PaymentListController::class, 'index'])->name('payment.list');
});

require __DIR__.'/auth.php';
