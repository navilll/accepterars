<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\SubscriptionManagement;

class SubscriptionManagementController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $search = $request->input('search');
        $subscriptionManagement = SubscriptionManagement::filter(['search' => $search])->orderBy('id', 'desc')->paginate(10)->withQueryString();
        return Inertia::render('SubscriptionManagement/Index', [
            'subscriptions' => $subscriptionManagement,
            'searchTerm' => $search ?? '',
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'price' => 'required|numeric',
            'numberOfJobApplications' => 'required|numeric',
            'duration' => 'required|string|max:255',
            'description' => 'nullable|string',
        ]);

        SubscriptionManagement::create([
            'name' => $request->input('name'),
            'price' => $request->input('price'),
            'number_of_job_applications' => $request->input('numberOfJobApplications'),
            'duration' => $request->input('duration'),
            'description' => $request->input('description'),
            'status' => 'Active',
        ]);

        return redirect()->route('subscription-management.index')->with('success', 'Subscription created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(SubscriptionManagement $subscriptionManagement)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(SubscriptionManagement $subscriptionManagement)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, SubscriptionManagement $subscriptionManagement)
    {
        $request->validate([
            'editname' => 'required|string|max:255',
            'editprice' => 'required|numeric',
            'editNumberOfJobApplications' => 'required|numeric',
            'editduration' => 'required|string|max:255',
            'editdescription' => 'nullable|string',
        ]);

        $subscriptionManagement->update([
            'name' => $request->input('editname'),
            'price' => $request->input('editprice'),
            'number_of_job_applications' => $request->input('editNumberOfJobApplications'),
            'duration' => $request->input('editduration'),
            'description' => $request->input('editdescription'),
        ]);

        return redirect()->route('subscription-management.index')->with('success', 'Subscription updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(SubscriptionManagement $subscriptionManagement)
    {
        $subscriptionManagement->delete();

        return redirect()->route('subscription-management.index')->with('success', 'Subscription deleted successfully.');
    }

    public function change_status(Request $request, SubscriptionManagement $subscriptionManagement)
    {
        $status = $subscriptionManagement->status;
        if ($status == 'Active') {
            $subscriptionManagement->status = 'Inactive';
        } else {
            $subscriptionManagement->status = 'Active';
        }
        $subscriptionManagement->save();

        return redirect()->route('subscription-management.index')->with('success', 'Subscription status updated successfully.');
    }
}
