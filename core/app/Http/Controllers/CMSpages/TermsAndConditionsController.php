<?php

namespace App\Http\Controllers\CMSpages;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\TermsAndConditions;
use App\Http\Controllers\Controller;

class TermsAndConditionsController extends Controller
{
        public function index()
    {
        return Inertia::render('CMSpages/TermsAndConditions/Index',[
            'termsAndConditions' => TermsAndConditions::first() ? TermsAndConditions::first() : new TermsAndConditions(),
        ]);
    }

    public function create()
    {
        return Inertia::render('CMSpages/TermsAndConditions/Create',[
            'termsAndConditions' => TermsAndConditions::first() ? TermsAndConditions::first() : new TermsAndConditions(),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'title' => 'required',
            'content' => 'required',
        ]);
        $termsAndConditions = TermsAndConditions::find(1) ?? TermsAndConditions::create($request->all());
        $termsAndConditions->update($request->all());

        return redirect()->route('terms-and-conditions.index')->with('success', 'Terms And Conditions Updated Successfully!');
    }
}
