<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class NotificationResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'type' => $this->loai_thong_bao,
            'title' => $this->tieu_de,
            'description' => $this->noi_dung,
            'unread' => ! $this->da_doc,
            'time' => $this->created_at?->format('d/m/Y H:i'),
            'created_at' => $this->created_at?->format('Y-m-d H:i:s'),
        ];
    }
}
