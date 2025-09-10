<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\UserProfileDocuments;
use Illuminate\Validation\Rules\Password;

class AppUserController extends Controller
{
    public function index(Request $request, $id)
    {
        $user = User::with(['documents', 'category'])->findOrFail($id);
        
        $data = [
            'id'                    => $user->id,
            'name'                  => $user->name,
            'email'                 => $user->email,
            'phone_number'          => $user->phone,
            'address'               => $user->address,
            'serving_since'         => $user->serving_since,
            'working_as'            => $user->working_as,
            'company_name'          => $user->company_name,
            'company_description'   => $user->company_description,
            'profile_image'         => $user->profile ? asset('assets/img/profile/' . $user->profile) : null,
            'attachments'             => $user->documents->map(function ($document) {
                    return [
                        'id'        => $document->id,
                        'file_name' => $document->file_name,
                        'url'       => asset('assets/img/documents/' . $document->file_name),
                    ];
                }),
            'category'              => $user->category ? [
                'id'                => $user->category->id,
                'name'              => $user->category->name,
            ]                       :  null,
            'service_offered'       => $user->service_offered,
            'education'             => $user->education,
            'portfolio_link'        => $user->portfolio_link,
            'created_at'            => $user->created_at->format('Y-m-d H:i:s'),
            'updated_at'            => $user->updated_at->format('Y-m-d H:i:s'),
        ];

        return response()->json([
            'status' => true,
            'data' => $data,
        ]);
    }

    public function update(Request $request)
    {
        $user = $request->user();
    
        $validated = $request->validate([
            'profile_image'          => 'nullable|image|mimes:jpeg,png,jpg,gif|max: 2048',
            'name'                   => 'required',
            'email'                  => 'required|email|unique:users,email,'.$user->id,
            'category'               => 'nullable|exists:categories,id',
            'phone_number'           => 'nullable|digits:10',
            'address'                => 'nullable',
            'serving_since'          => 'nullable',
            'attachments'            => 'nullable|array',
            'attachments.*'          => 'mimes:jpeg,png,jpg,pdf|max: 2048',
            'working_as'             => 'nullable',
            'company_name'           => 'nullable',
            'company_description'    => 'nullable',
            'service_offered'        => 'nullable',
            'education'              => 'nullable',
            'portfolio_link'         => 'nullable',
        ]);
    
        $update_array = [
            "name"            => $validated["name"],
            "email"           => $validated["email"],
            "category_id"     => $validated["category"],
            "phone"           => $validated["phone_number"],
            "address"         => $validated["address"],
            "serving_since"   => $validated["serving_since"],
            "working_as"      => $validated["working_as"],
            "service_offered" => $validated["service_offered"],
            "education"       => $validated["education"],
            "portfolio_link"  => $validated["portfolio_link"],
            "company_name"  => $validated["company_name"],
            "company_description"  => $validated["company_description"],
        ];
        
        if ($request->hasFile('profile_image')) {
            // Delete old profile image if exists
            if ($user->profile && file_exists(public_path('assets/img/profile/' . $user->profile))) {
                unlink(public_path('assets/img/profile/' . $user->profile));
            }
    
            $profile_image = time() . '_' . uniqid() . '.' . $request->profile_image->extension();
            $request->profile_image->move(public_path('assets/img/profile'), $profile_image);
            $update_array['profile'] = $profile_image;
        }
    
        // Add new documents
        $files = [];
        if ($request->hasFile('attachments')) {
            foreach ($request->file('attachments') as $file) {
                $fileName = time() . '_' . uniqid() . '.' . $file->getClientOriginalExtension();
                $file->move(public_path('assets/img/documents'), $fileName);
                $files[] = ['file_name' => $fileName];
            }
        }
    
        // Update user first
        $user->update($update_array);
    
        // Then add documents if any
        if (!empty($files)) {
            $user->documents()->createMany($files);
        }
    
        return response()->json([
            'status' => true,
            'message' => 'Updated User Successfully',
        ]);
    }

    public function attachment_delete($id)
    {
        $userAttachmentDelete =  UserProfileDocuments::find($id);
        $userAttachmentDelete->delete();

        return response()->json([
            'status' => true,
            'message' => 'Attachment Deleted Successfully',
        ]);
    }
}
