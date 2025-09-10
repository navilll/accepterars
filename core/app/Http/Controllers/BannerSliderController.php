<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\BannerSlider;
use Illuminate\Http\Request;

class BannerSliderController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $banners = BannerSlider::orderBy('id', 'desc')->paginate(10)->withQueryString()->through(function ($banner) {
            return [
                'id' => $banner->id,
                'title' => $banner->title,
                'image' => $banner->image,
                'image_path' => asset('assets/img/banners/' . $banner->image),
                'created_at' => $banner->created_at->format('d M Y'),
            ];
        });

        return Inertia::render('Banner/Index', [
            'banners' => $banners,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required|string|max:255',
            'banner_image' => 'required|image|mimes:jpeg,png,jpg,webp|max:2048',
        ]);

        if ($request->hasFile('banner_image')) {
            $image = $request->file('banner_image');
            $imageName = time() . '_' . uniqid() . '.' . $image->getClientOriginalExtension();
            
            $image->move(public_path('assets/img/banners/'), $imageName);

            // Save to DB
            $banner = BannerSlider::create([
                'title' => $request->title,
                'image' => $imageName,
            ]);

            return back()->with('success', 'Banner uploaded successfully!')->with('banner', $banner);
        }

        return back()->with('error', 'Image upload failed.');
    }

    /**
     * Display the specified resource.
     */
    public function show(BannerSlider $bannerSlider)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(BannerSlider $bannerSlider)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, BannerSlider $bannerSlider)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(BannerSlider $bannerSlider)
    {
        $bannerSlider->delete();

        if ($bannerSlider->image && file_exists(public_path('assets/img/banners/' . $bannerSlider->image))) {
            unlink(public_path('assets/img/banners/' . $bannerSlider->image));
        }
        return back()->with('success', 'Banner deleted successfully!');
    }
}
