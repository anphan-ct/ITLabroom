<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Http\Resources\NotificationResource;
use App\Models\Notification;
use Illuminate\Http\Request;
use Throwable;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        try {
            $notifications = Notification::query()
                ->where('ma_nguoi_dung', $request->user()->id)
                ->latest()
                ->limit(20)
                ->get();

            return response()->json([
                'status' => true,
                'message' => 'Lấy danh sách thông báo thành công',
                'error_code' => 200,
                'data' => [
                    'items' => NotificationResource::collection($notifications),
                    'unread_count' => $notifications->where('da_doc', false)->count(),
                ],
            ], 200);
        } catch (Throwable $e) {
            return response()->json([
                'status' => false,
                'message' => 'Không thể lấy danh sách thông báo',
                'error_code' => 500,
                'data' => '',
            ], 500);
        }
    }

    public function markAsRead(Request $request, Notification $notification)
    {
        try {
            if ((int) $notification->ma_nguoi_dung !== (int) $request->user()->id) {
                return response()->json([
                    'status' => false,
                    'message' => 'Bạn không có quyền cập nhật thông báo này',
                    'error_code' => 403,
                    'data' => '',
                ], 403);
            }

            if (! $notification->da_doc) {
                $notification->update([
                    'da_doc' => true,
                ]);
            }

            return response()->json([
                'status' => true,
                'message' => 'Đánh dấu thông báo đã đọc thành công',
                'error_code' => 200,
                'data' => new NotificationResource($notification->refresh()),
            ], 200);
        } catch (Throwable $e) {
            return response()->json([
                'status' => false,
                'message' => 'Không thể cập nhật trạng thái thông báo',
                'error_code' => 500,
                'data' => '',
            ], 500);
        }
    }
}
