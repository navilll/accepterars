<?php

namespace App\Http\Controllers\Api;

use App\Models\Category;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class CategoryController extends Controller
{
    public function category_list()
    {
        $categories = Category::all()->map(function ($category) {
            return [
                'id' => $category->id,
                'name' => $category->name,
                'created_at_human' => $category->created_at->diffForHumans(),
            ];
        });

        return response()->json([
            'status' => true,
            'data' => $categories,
        ]);
    }
}
