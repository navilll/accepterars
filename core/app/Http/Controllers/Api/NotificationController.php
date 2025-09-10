<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $user = $request->user();

        $notifications = $user->notifications()->latest()->get()->map(function ($notification) {
            return [
                'id'        => $notification->id,
                'data'    => $notification->data ?? '',
                'created_at' => $notification->created_at->format('d M Y h:i A'),
                'read_at'    => $notification->read_at ? $notification->read_at->format('d M Y h:i A') : null,
            ];
        });

        return response()->json([
            'status' => true,
            'count' => auth()->user()->unreadNotifications()->count(),
            'notifications' => $notifications,
        ]);
    }

    public function markAsRead($id)
    {
        $notification = auth()->user()->notifications()->find($id);

        if ($notification) {
            $notification->markAsRead();
        }

        return response()->json([
            'status' => true,
            'message' => 'Notifications marked as read.',
        ]);
    }
}
