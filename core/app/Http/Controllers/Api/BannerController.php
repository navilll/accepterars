<?php

namespace App\Http\Controllers\Api;

use App\Models\BannerSlider;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class BannerController extends Controller
{
    public function index()
    {
        $banners = BannerSlider::orderBy('id', 'desc')->paginate(10)->withQueryString()->through(function ($banner) {
            return [
                'id' => $banner->id,
                'title' => $banner->title,
                'image_path' => asset('assets/img/banners/' . $banner->image),
                'created_at' => $banner->created_at->format('d M Y'),
            ];
        });

        return response()->json([
            'status' => true,
            'data' => $banners,
        ]);
    }
}
