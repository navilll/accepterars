<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use App\Models\ContactUs;
use Illuminate\Http\Request;

class ContactUsController extends Controller
{
    public function index(Request $request)
    {
        $search = $request->input('search');

        $contactUs = ContactUs::with('user')->filter(['search' => $search])->orderBy('id', 'desc')->paginate(10)->withQueryString()->through(function ($contactUs) {
            return [
                'id' => $contactUs->id,
                'name' => $contactUs->name,
                'username' => $contactUs->user->name,
                'email' => $contactUs->email,
                'message' => $contactUs->message,
                'created_date' => $contactUs->created_at->format('Y-m-d'),
            ];
        });

        return Inertia::render('ContactUs/Index', [
            'contactUs' => $contactUs,
            'searchTerm' => $search ?? '',
        ]);
        
    }

    public function destroy(ContactUs $contactUs)
    {
        $contactUs->delete();

        return redirect()->route('support.index')->with('success', 'Enquiry Deleted Successfully.');

    }
}
