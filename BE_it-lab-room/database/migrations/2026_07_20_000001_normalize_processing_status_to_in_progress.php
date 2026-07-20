<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    public function up(): void
    {
        DB::table('bao_cao_su_co')
            ->where('trang_thai', 'processing')
            ->update(['trang_thai' => 'in_progress']);

        DB::table('thong_bao')
            ->where('loai_thong_bao', 'processing')
            ->update(['loai_thong_bao' => 'in_progress']);
    }

    public function down(): void
    {
        DB::table('bao_cao_su_co')
            ->where('trang_thai', 'in_progress')
            ->update(['trang_thai' => 'processing']);

        DB::table('thong_bao')
            ->where('loai_thong_bao', 'in_progress')
            ->update(['loai_thong_bao' => 'processing']);
    }
};
