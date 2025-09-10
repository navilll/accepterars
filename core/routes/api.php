<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\LoginController;
use App\Http\Controllers\Api\RatingAndReview;
use App\Http\Controllers\ApplyJobsController;
use App\Http\Controllers\Api\BannerController;
use App\Http\Controllers\Api\AppUserController;
use App\Http\Controllers\Api\JobPostController;
use App\Http\Controllers\Api\PaymentController;
use App\Http\Controllers\PaymentListController;
use App\Http\Controllers\Api\ApplyJobController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ProposalController;
use App\Http\Controllers\Api\RegisterController;
use App\Http\Controllers\Api\ContactUsController;
use App\Http\Controllers\Api\AppSettingController;
use App\Http\Controllers\Api\NotificationController;
use App\Http\Controllers\Api\SubscriptionController;
use App\Http\Controllers\Api\PasswordResetLinkController;
use App\Http\Controllers\Api\WebviewPages\WebViewController;

Route::prefix('auth')->group(function() {
    Route::post('/register', [RegisterController::class, 'store']);
    Route::post('/login', [LoginController::class, 'login']);
    Route::post('/logout', [LoginController::class, 'logout'])->middleware('auth:sanctum');
    Route::post('/forgot-password', [PasswordResetLinkController::class, 'store']);
});

// Webview Pages
Route::get('privacy-policy', [WebViewController::class, 'privacy_policy']);
Route::get('about-us', [WebViewController::class, 'about_us']);
Route::get('terms-and-conditions', [WebViewController::class, 'terms_and_conditions']);

Route::get('/app-details',[AppSettingController::class,'app_details']);
Route::get('/faqs',[AppSettingController::class,'faqs']);

Route::middleware('auth:sanctum')->group(function () {
    
    //categories
    Route::get('/categories',[CategoryController::class,'category_list']);

    //jobs
    Route::get('/jobs/my-jobs', [JobPostController::class, 'index']);
    Route::post('/jobs/create', [JobPostController::class, 'store']);
    Route::get('/jobs/all-jobs', [JobPostController::class, 'all_jobs']);

    //job applications
    Route::post('/jobs/apply/store', [ApplyJobController::class, 'store']);
    Route::get('jobs/{id}/applies', [ApplyJobController::class, 'index']);
    Route::get('jobs/my-applies', [ApplyJobController::class, 'my_applys']);

    //proposals
    Route::get('proposal/{id}', [ProposalController::class, 'index']);
    Route::post('proposal/{id}/shortlist', [ProposalController::class, 'shortlist']);
    Route::get('proposal/{id}/shortlisted-list', [ProposalController::class, 'shortlisted_list']);

    //rating and review
    Route::get('rating-and-review/{id}', [RatingAndReview::class, 'index']);
    Route::get('rating-and-review/{id}/user', [RatingAndReview::class, 'indexRatingAndReview']);
    Route::post('rating-and-review/store', [RatingAndReview::class, 'store']);

    //user profile
    Route::get('/user/{id}/profile', [AppUserController::class, 'index']);
    Route::post('/user/profile/update', [AppUserController::class, 'update']);
    Route::post('/user/attchment/{id}/destroy', [AppUserController::class, 'attachment_delete']);

    //contact us
    Route::post('/contact-us/store', [ContactUsController::class, 'store']);

    //subscription
    Route::get('/subscription/index', [SubscriptionController::class, 'index']);
    
    //notification
    Route::get('/notification/index', [NotificationController::class, 'index']);
    Route::post('/notification/{id}/read', [NotificationController::class, 'markAsRead']);
    
    //banner
    Route::get('/banner/index', [BannerController::class, 'index']);

	Route::get('/my-subscriptions', [SubscriptionController::class, 'mySubscriptions']);
	Route::get('/active-subscriptions', [SubscriptionController::class, 'activeSubscription']);
});

Route::post('/payment/create', [PaymentController::class, 'createPayment'])->name('payment.create');
Route::post('/payment/webhook', [PaymentController::class, 'webhook'])->name('payment.webhook');
Route::get('/payment/return', [PaymentController::class, 'paymentReturn'])->name('payment.return');
Route::get('/payment/cancel', [PaymentController::class, 'paymentCancel'])->name('payment.cancel');
Route::post('/payment/{paymentId}/charge', [PaymentController::class, 'chargePayment'])
    ->name('payment.charge');