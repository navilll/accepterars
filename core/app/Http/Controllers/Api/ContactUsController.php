<?php

namespace App\Http\Controllers\Api;

use App\Models\ContactUs;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class ContactUsController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'message' => 'nullable|string',
        ]);

        $userId = $request->user() ? $request->user()->id : null;


        ContactUs::create([
            'user_id' => $userId,
            'name' => $request->input('name'),
            'email' => $request->input('email'),
            'message' => $request->input('message'),
        ]);

        return response()->json([
            'status' => true,
            'data' => 'Thank you for contacting us. We will get back to you soon.',
        ]);
    }
}
