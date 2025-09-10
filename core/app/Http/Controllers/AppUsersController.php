<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use App\Models\Category;
use App\Models\Payments;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\SubscriptionManagement;
use Illuminate\Validation\Rules\Password;

class AppUsersController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request) 
    {
        $search = $request->input('search');
        $categories = Category::get('name');
        
        $appUsers = User::filter(['search' => $search])
            ->where('is_admin', 0)
            ->with('documents','ratings')
            ->orderBy('id', 'desc')
            ->paginate(10)
            ->withQueryString();

        $appUsers = $appUsers->through(function ($user) {
            return [
                'id'            => $user->id,
                'name'          => $user->name,
                'email'         => $user->email,
                'phone'         => $user->phone,
                'address'       => $user->address,
                'total_rating'  => round($user->ratings->avg('rating'), 1),
                'serving_since' => $user->serving_since,
                'working_as'    => $user->working_as,
                'company_name'  => $user->company_name,
                'profile_image' => $user->profile ? asset('assets/img/profile/' . $user->profile) : null,
                'documents'     => $user->documents->map(function ($document) {
                    return [
                        'id'        => $document->id,
                        'file_name' => $document->file_name,
                        'url'       => asset('assets/img/documents/' . $document->file_name),
                    ];
                })->toArray(),
                'service_offered' => $user->service_offered,
                'education' => $user->education,
                'portfolio_link' => $user->portfolio_link,
                'category'      => $user->category ? [
                    'id'   => $user->category->id,
                    'name' => $user->category->name,
                ] : null,
                'created_at' => $user->created_at->format('d M Y'),
                'subscription_plan' => Payments::with('subscription:id,name')
                    ->where('user_id', $user->id)
                    ->latest()
                    ->first()
                    ->subscription->name ?? "N/A",
            ];
        });
        
        return Inertia::render('AppUsers/Index', [
            'appUsers' => $appUsers,
            'categories' => $categories,
            'searchTerm' => $search ?? '',
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = Category::select('id', 'name')->get();
        return Inertia::render('AppUsers/Create',[
            'categories' => $categories,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request, User $user)
    {
        $validated = $request->validate([
            'profile_image'   => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'name'            => 'required',
            'email'           => 'required|email|unique:users,email',
            'password'        => ['required', Password::defaults()],
            'phone_number'    => 'nullable|digits:10',
            'address'         => 'nullable',
            'serving_since'   => 'nullable',
            'documents'       => 'nullable|array',
            'documents.*'     => 'mimes:jpeg,png,jpg,pdf|max: 2048',
            'working_as'      => 'nullable',
            'company_name'    => 'nullable:working_as,company|nullable',
            'education'       => 'nullable',
            'portfolio_link'  => 'nullable',
            'service_offered' => 'nullable',
            'category'        => 'nullable',
            'other_category'  => 'required_if:category,3|nullable',
        ], [
            'other_category.required_if' => 'Please specify a category if you selected "Other".',
        ]);

        $create_array = [
            "name"            => $validated["name"],
            "email"           => $validated["email"],
            'password'        => Hash::make($request->password),
            "category_id"     => $validated["category"],
            "phone"           => $validated["phone_number"],
            "address"         => $validated["address"],
            "serving_since"   => $validated["serving_since"],
            "working_as"      => $validated["working_as"],
            "company_name"    => $validated["company_name"],
            "service_offered" => $validated["service_offered"],
            "education"       => $validated["education"],
            "portfolio_link"  => $validated["portfolio_link"],
        ];

        if ($request->hasFile('profile_image')) {
            $profile_image = time() . '.' . $validated["profile_image"]->extension();
            $request->profile_image->move(public_path('assets/img/profile'), $profile_image);
            $create_array['profile'] = $profile_image;
        }

        // Add new documents
        $files = [];
        if ($request->hasFile('documents')) {
            foreach ($request->file('documents') as $file) {
                $fileName = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
                $file->move(public_path('assets/img/documents'), $fileName);
                $files[] = ['file_name' => $fileName];
            }
        }
        $newUser = User::create($create_array);

        // Then add documents if any
        if (!empty($files)) {
            $newUser->documents()->createMany($files);
        }

        
        return redirect()->route('user.index')->with('success', 'User Created Successfully!');
    }

    /**
     * Display the specified resource.
     */
    public function show(User $user)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(User $user)
    {
        $categories = Category::select('id', 'name')->get();
        return Inertia::render('AppUsers/Edit', [
            'user'       => $user,
            'categories' => $categories,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, User $user)
    {
        $validated = $request->validate([
            'profile_image'   => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048',
            'name'            => 'required',
            'email'           => 'required|email|unique:users,email,' . $user->id,
            'password'        => ['nullable', Password::defaults()],
            'phone_number'    => 'nullable|digits:10',
            'address'         => 'nullable',
            'serving_since'   => 'nullable',
            'documents'       => 'nullable|array',
            'documents.*'     => 'mimes:jpeg,png,jpg,pdf|max: 2048',
            'working_as'      => 'nullable',
            'company_name'    => 'nullable:working_as,company|nullable',
            'education'       => 'nullable',
            'portfolio_link'  => 'nullable',
            'service_offered' => 'nullable',
            'category'        => 'nullable',
            'other_category'  => 'required_if:category,3|nullable',
        ], [
            'other_category.required_if' => 'Please specify a category if you selected "Other".',
        ]);

        $update_array = [
            "name"          => $validated["name"],
            "email"         => $validated["email"],
            "password"      => $request->has('password') && $request->password != null ? Hash::make($request->password) : $user->password,
            "category_id"   => $validated["category"],
            "phone"         => $validated["phone_number"],
            "address"       => $validated["address"],
            "serving_since" => $validated["serving_since"],
            "working_as"    => $validated["working_as"],
            "company_name"  => $validated["company_name"],
            "service_offered" => $validated["service_offered"],
            "education"       => $validated["education"],
            "portfolio_link"  => $validated["portfolio_link"],
        ];

        if($request->has('company_name') && $validated['working_as'] !== 'company') {
            $update_array['company_name'] = null;
        }

        if ($request->hasFile('profile_image')) {
            if ($user->profile && file_exists(public_path('assets/img/profile/' . $user->profile))) {
                unlink(public_path('assets/img/profile/' . $user->profile));
            }

            $profile_image = time() . '.' . $validated["profile_image"]->extension();
            $request->profile_image->move(public_path('assets/img/profile'), $profile_image);
            $update_array['profile'] = $profile_image;
        }

        $user->update($update_array);

        // Add new documents
        $files = [];
        if ($request->hasFile('documents')) {
            foreach ($request->file('documents') as $file) {
                $fileName = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
                $file->move(public_path('assets/img/documents'), $fileName);
                $files[] = ['file_name' => $fileName];
            }
        }

        // Then add documents if any
        if (!empty($files)) {
            $user->documents()->createMany($files);
        }

        return redirect()->route('user.index')->with('success', 'User Updated Successfully!');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(User $user)
    {
        $user->delete();

        if ($user->profile && file_exists(public_path('assets/img/profile/' . $user->profile))) {
            unlink(public_path('assets/img/profile/' . $user->profile));
        }

        foreach ($user->documents as $document) {
            $filePath = public_path('assets/img/documents/' . $document->file_name);
            if (file_exists($filePath)) {
                unlink($filePath);
            }
        }
        $user->documents()->delete();
        
        return redirect()->route('user.index')->with('success', 'User Deleted Successfully.');
    }
}
