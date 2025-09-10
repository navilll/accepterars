<?php

namespace App\Http\Controllers\CMSpages;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\PrivacyPolicy;
use App\Http\Controllers\Controller;

class PrivacyPolicyController extends Controller
{
    public function index()
    {
        return Inertia::render('CMSpages/PrivacyPolicy/Index',[
            'privacyPolicies' => PrivacyPolicy::first() ? PrivacyPolicy::first() : new PrivacyPolicy(),
        ]);
    }

    public function create()
    {
        return Inertia::render('CMSpages/PrivacyPolicy/Create',[
            'privacyPolicies' => PrivacyPolicy::first() ? PrivacyPolicy::first() : new PrivacyPolicy(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'content' => 'required',
        ]);
        $privacyPolicy = PrivacyPolicy::find(1) ?? PrivacyPolicy::create($request->all());
        $privacyPolicy->update($request->all());

        return redirect()->route('privacy-policy.index')->with('success', 'Privacy Policy Updated Successfully!');
    }
}
