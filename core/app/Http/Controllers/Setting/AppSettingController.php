<?php

namespace App\Http\Controllers\Setting;

use App\Models\Faqs;
use Inertia\Inertia;
use App\Models\AppSetting;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class AppSettingController extends Controller
{
    public function index(Request $request)
    {
        $appSetting = AppSetting::first() ? AppSetting::first() : new AppSetting();
        $appSettingLogo = $appSetting->logo ? asset('assets/img/applogo/' . $appSetting->logo) : null;
        $faqs = Faqs::latest()->get();
        return Inertia::render('AppSetting/Index', [
            'appSetting' => $appSetting,
            'appSettingLogo' => $appSettingLogo,
            'faqs' => $faqs,
        ]);
    }

    public function app_logo_update(Request $request)
    {
        $validated = $request->validate(
            [
                'logo' => 'required|image|mimes:jpeg,png,jpg,gif|max:2048',
            ],
            [
                'logo.required'=> 'Please upload a logo',
            ]
        );

        $appSetting = AppSetting::first() ? AppSetting::first() : new AppSetting();
        
        if ($request->hasFile('logo')) {
            if ($appSetting->logo && file_exists(public_path('assets/img/applogo/' . $appSetting->logo))) {
                unlink(public_path('assets/img/applogo/' . $appSetting->logo));
            }

            $logo_name = time() . '.' . $validated["logo"]->extension();
            $request->logo->move(public_path('assets/img/applogo/'), $logo_name);
            $update_arr['logo'] = $logo_name;
        }

        $appSetting->update($update_arr);

        return redirect()->route('app-setting.index')->with('success', 'App Logo Updated Successfully!');
    }

    public function app_management_update(Request $request)
    {
        $validated = $request->validate([
            'company_details' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:20',
            'address' => 'required|string|max:255',
        ]);

        $appSetting = AppSetting::first() ? AppSetting::first() : new AppSetting();
        $appSetting->update($validated);

        return redirect()->route('app-setting.index')->with('success', 'App Settings Updated Successfully!');
    }
    
    public function create_faqs(Request $request)
    {
        $validated = $request->validate([
            'question' => 'required|string|max:255',
            'answer' => 'required|string',
        ]);

        $faqs = new Faqs();
        $faqs->question = $validated['question'];
        $faqs->answer = $validated['answer'];
        $faqs->active = false;
        $faqs->save();

        return redirect()->route('app-setting.index')->with('success', 'FAQ Created Successfully!');
    }

    public function delete_faqs($id)
    {
        $faqs = Faqs::find($id);
        $faqs->delete();
        return redirect()->route('app-setting.index')->with('success', 'FAQ Deleted Successfully!');
    }
}
