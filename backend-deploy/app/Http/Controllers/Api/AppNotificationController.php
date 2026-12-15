<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\AppNotification;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AppNotificationController extends Controller
{
    //
    /**
     * Consulter toutes les notifications de l'utilisateur connecté.
     */
    public function index(Request $request): JsonResponse
    {
        $notifications = $request->user()
            ->appNotifications()
            ->latest()
            ->paginate(15);

        return response()->json($notifications);
    }

    /**
     * Consulter uniquement les notifications non lues.
     */
    public function unread(Request $request): JsonResponse
    {
        $notifications = $request->user()
            ->appNotifications()
            ->whereNull('lu_le')
            ->latest()
            ->paginate(15);

        return response()->json($notifications);
    }

    /**
     * Consulter le nombre de notifications non lues.
     */
    public function unreadCount(Request $request): JsonResponse
    {
        $count = $request->user()
            ->appNotifications()
            ->whereNull('lu_le')
            ->count();

        return response()->json([
            'non_lues' => $count,
        ]);
    }

    /**
     * Marquer une notification comme lue.
     */
    public function markAsRead(
        Request $request,
        int $notification
    ): JsonResponse {
        $appNotification = $request->user()
            ->appNotifications()
            ->findOrFail($notification);

        if ($appNotification->lu_le === null) {
            $appNotification->update([
                'lu_le' => now(),
            ]);
        }

        return response()->json([
            'message' => 'Notification marquée comme lue.',
            'data' => $appNotification->fresh(),
        ]);
    }

    /**
     * Marquer toutes les notifications comme lues.
     */
    public function markAllAsRead(Request $request): JsonResponse
    {
        $nombre = $request->user()
            ->appNotifications()
            ->whereNull('lu_le')
            ->update([
                'lu_le' => now(),
            ]);

        return response()->json([
            'message' => 'Toutes les notifications ont été marquées comme lues.',
            'nombre_marquees' => $nombre,
        ]);
    }
}
