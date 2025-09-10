<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\RatingAndReviews;

class RatingAndReviewController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');

        $ratingAndReview = RatingAndReviews::with('user')->filter(['search' => $search])->orderBy('id', 'desc')->paginate(10)->withQueryString()->through(function ($rating) {
            return [
                'id' => $rating->id,
                'user' => $rating->user->name,
                'rating' => $rating->rating,
                'review' => $rating->review ? $rating->review : 'NULL',
                'created_date' => $rating->created_at->format('Y-m-d'),
            ];
        });

        return Inertia::render('RatingAndReview/Index',[
            'ratingAndReview' => $ratingAndReview,
            'searchTerm' => $search ?? '',
        ]);
    }

    public function destroy(RatingAndReviews $RatingAndReviews)
    {
        $RatingAndReviews->delete();

        return redirect()->route('rating.index')->with('success', 'Rating And Reviews Deleted Successfully.');

    }
}
