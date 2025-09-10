<?php

namespace App\Http\Controllers\Api;

use App\Models\Faqs;
use App\Models\AppSetting;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class AppSettingController extends Controller
{
    public function app_details(Request $request)
    {
        $appSetting = AppSetting::first() ? AppSetting::first() : new AppSetting();
        $appSetting->logo = $appSetting->logo ? asset('assets/img/applogo/' . $appSetting->logo) : null;

        return response()->json([
            'status' => true,
            'data' => $appSetting,
        ]);
    }

    public function faqs(Request $request)
    {
        $faqs = Faqs::orderBy('id', 'desc')->get()->map(function ($faq) {
            return [
                'id' => $faq->id,
                'question' => $faq->question,
                'answer' => $faq->answer,
            ];
        });

        return response()->json([
            'status' => true,
            'faqs' => $faqs,
        ]);
    }
}
