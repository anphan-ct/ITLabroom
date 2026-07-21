import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Loader2, Save, UploadCloud } from "lucide-react";
import AppShell from "../../common/AppShell";
import SectionCard from "../../common/SectionCard";
import { parseScheduleFile } from "../../../helpers/schedule-import.helper";
import { importComputerLabSchedulesFromApi } from "../../../services/schedules.service";

function getImportErrorMessage(error) {
  const validationErrors = error.payload?.data;

  if (validationErrors && typeof validationErrors === "object") {
    const firstMessages = Object.values(validationErrors)[0];

    if (Array.isArray(firstMessages) && firstMessages[0]) {
      return firstMessages[0];
    }
  }

  return error.message || "Không thể nhập lịch phòng máy từ CSV/Excel.";
}

export default function ScheduleImportPage() {
  const navigate = useNavigate();
  const [rows, setRows] = useState([]);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";

    if (!file) return;

    setError("");
    setSuccessMessage("");

    try {
      const parsedRows = await parseScheduleFile(file);
      setRows(parsedRows);
    } catch (apiError) {
      setRows([]);
      setError(apiError.message || "Không thể đọc file CSV/Excel.");
    }
  };

  const handleSubmit = async () => {
    if (!rows.length) return;

    setError("");
    setSuccessMessage("");
    setIsSubmitting(true);

    try {
      const response = await importComputerLabSchedulesFromApi({
        schedules: rows,
      });
      const result = response.data;
      const errors = result?.errors || [];

      if (errors.length > 0) {
        setError(
          `Đã nhập ${result?.success_count || 0}/${result?.total || 0} lịch.\nCó ${errors.length} dòng lỗi:\n\n${errors.join("\n")}`
        );
        return;
      }

      setSuccessMessage(`Nhập thành công ${result?.success_count || 0}/${result?.total || rows.length} lịch.`);
      setRows([]);
      setTimeout(() => navigate("/admin/schedules"), 1200);
    } catch (apiError) {
      setError(getImportErrorMessage(apiError));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AppShell role="admin" title="Nhập lịch CSV/Excel" subtitle="Nhập danh sách lịch phòng máy từ file">
      <SectionCard
        title="Nhập lịch phòng máy"
        rightAction={
          <Link
            to="/admin/schedules"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <ArrowLeft size={16} />
            Quay lại
          </Link>
        }
      >
        <div className="space-y-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-600">
            File CSV/Excel cần có dòng đầu (header) gồm các cột:{" "}
            <code className="rounded bg-slate-200 px-1.5 py-0.5 text-xs">
              ngay_hoc_cu_the,ma_phong,ma_lop_hoc_phan,thu_trong_tuan,so_tiet_bat_dau,so_tiet_ket_thuc,loai_lich,trang_thai,ghi_chu
            </code>
            <ul className="mt-2 list-disc pl-5">
              <li><strong>ngay_hoc_cu_the</strong>: ngày học, định dạng YYYY-MM-DD.</li>
              <li><strong>ma_phong</strong>: mã phòng máy, ví dụ PM01.</li>
              <li><strong>ma_lop_hoc_phan</strong>: mã lớp học phần đã có trong hệ thống.</li> 
              <li><strong>loai_lich</strong>: mặc định ThucHanh nếu bỏ trống.</li>
              <li><strong>trang_thai</strong>: mặc định scheduled nếu bỏ trống.</li>
            </ul>
          </div>

          <label className="flex h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white text-sm text-slate-500 transition hover:border-blue-400 hover:bg-blue-50">
            <UploadCloud size={26} className="text-slate-400" />
            <span className="font-semibold text-slate-700">Chọn file CSV/Excel để nhập</span>
            <span className="text-xs text-slate-500">Hỗ trợ .csv, .xlsx, .xls</span>
            <input
              type="file"
              accept=".csv,.xlsx,.xls,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel"
              onChange={handleFileChange}
              className="hidden"
            />
          </label>

          {successMessage && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
              {successMessage}
            </div>
          )}

          {error && (
            <div className="whitespace-pre-wrap rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
              {error}
            </div>
          )}

          {rows.length > 0 && (
            <div className="overflow-x-auto rounded-xl border border-slate-200">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50 text-slate-600">
                  <tr>
                    <th className="px-3 py-2">Ngày học</th>
                    <th className="px-3 py-2">Phòng</th>
                    <th className="px-3 py-2">Lớp học phần</th>
                    <th className="px-3 py-2">Tiết</th>
                    <th className="px-3 py-2">Loại lịch</th>
                    <th className="px-3 py-2">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {rows.map((row, index) => (
                    <tr key={`${row.ngay_hoc_cu_the || row.ngay_hoc || row.study_date}-${row.ma_phong || row.phong || row.room_code}-${index}`}>
                      <td className="px-3 py-2">{row.ngay_hoc_cu_the || row.ngay_hoc || row.study_date || "-"}</td>
                      <td className="px-3 py-2">{row.ma_phong || row.phong || row.room_code || "-"}</td>
                      <td className="px-3 py-2">{row.ma_lop_hoc_phan || row.lop_hoc_phan || row.course_section_code || "-"}</td>
                      <td className="px-3 py-2">
                        {row.so_tiet_bat_dau || row.tiet_bat_dau || row.lesson_start || "-"}-
                        {row.so_tiet_ket_thuc || row.tiet_ket_thuc || row.lesson_end || "-"}
                      </td>
                      <td className="px-3 py-2">{row.loai_lich || row.schedule_type || "ThucHanh"}</td>
                      <td className="px-3 py-2">{row.trang_thai || row.status || "scheduled"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
            <Link
              to="/admin/schedules"
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Hủy
            </Link>
            <button
              type="button"
              disabled={!rows.length || isSubmitting}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              {isSubmitting ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {isSubmitting ? "Đang nhập..." : `Nhập ${rows.length || ""} lịch`}
            </button>
          </div>
        </div>
      </SectionCard>
    </AppShell>
  );
}
