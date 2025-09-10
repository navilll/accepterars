<?php

namespace App\Http\Controllers\CMSpages;

use Inertia\Inertia;
use App\Models\AboutUs;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class AboutUsController extends Controller
{
    public function index()
    {
        return Inertia::render('CMSpages/AboutUs/Index',[
            'aboutUs' => AboutUs::first() ? AboutUs::first() : new AboutUs(),
        ]);
    }

    public function create()
    {
        return Inertia::render('CMSpages/AboutUs/Create',[
            'aboutUs' => AboutUs::first() ? AboutUs::first() : new AboutUs(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'content' => 'required',
        ]);
        $aboutUs = AboutUs::find(1) ?? AboutUs::create($request->all());
        $aboutUs->update($request->all());

        return redirect()->route('about-us.index')->with('success', 'About Us Updated Successfully!');
    }
}
