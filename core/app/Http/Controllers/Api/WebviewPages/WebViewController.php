<?php

namespace App\Http\Controllers\Api\WebviewPages;

use App\Models\AboutUs;
use Illuminate\Http\Request;
use App\Models\PrivacyPolicy;
use App\Models\TermsAndConditions;
use App\Http\Controllers\Controller;

class WebViewController extends Controller
{
    public function about_us()
    {
        $aboutUs = AboutUs::first() ? AboutUs::first() : new AboutUs();
        return view('Pages.about_us', compact('aboutUs'));
    }

    public function terms_and_conditions()
    {
        $termsAndConditions = TermsAndConditions::first() ? TermsAndConditions::first() : new TermsAndConditions();
        return view('Pages.terms_and_conditions', compact('termsAndConditions'));
    }
    
    public function privacy_policy()
    {
        $privacyPolicies = PrivacyPolicy::first() ? PrivacyPolicy::first() : new PrivacyPolicy();
        return view('Pages.privacy_policy', compact('privacyPolicies'));
    }
}
