<?php

namespace App\Enums;

/**
 * Mức độ sự cố — dùng cho báo cáo sự cố.
 */
class Severity
{
    const THAP = 'low';
    const TRUNG_BINH = 'normal';
    const CAO = 'high';

    /**
     * Danh sách tất cả mức độ hợp lệ.
     */
    public static function all(): array
    {
        return [
            self::THAP,
            self::TRUNG_BINH,
            self::CAO,
        ];
    }
}
