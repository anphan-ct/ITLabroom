const enumLabels = {
  active: "Đang hoạt động",
  borrowed: "Đang mượn",
  returned: "Đã trả",
  maintenance: "Bảo trì",
  pending: "Chờ duyệt",
  approved: "Đã duyệt",
  rejected: "Từ chối",
  open: "Đang mở",
  closed: "Đã khắc phục",
  in_progress: "Đang sửa chữa",
  completed: "Hoàn thành",
  inactive: "Đã kết thúc",
  confirmed: "Đã xác nhận",
  high: "Cao",
  normal: "Bình thường",
  low: "Thấp",
  "đang mượn": "Đang mượn",
  "đã trả": "Đã trả",
  "đã duyệt": "Đã duyệt",
  "từ chối": "Từ chối",
  "chờ duyệt": "Chờ duyệt",
  "đang mở": "Đang mở",
  "đã khắc phục": "Đã khắc phục",
  "đang sửa chữa": "Đang sửa chữa",
  "hoàn thành": "Hoàn thành",
  "đã kết thúc": "Đã kết thúc",
  "đang hoạt động": "Đang hoạt động",
  "bảo trì": "Bảo trì",
  resolved: "Đã khắc phục",
  "hoạt động": "Đang hoạt động",
  "trung bình": "Bình thường",
  "đã hoàn tất": "Hoàn thành",
  "chưa trả máy": "Đang mượn",
  "đã cấp máy": "Đang mượn",
  "đã trả máy": "Đã trả",
};

function normalizeStatus(value) {
  if (value === null || value === undefined) {
    return "";
  }

  return String(value).trim().toLowerCase();
}

function translateStatus(value) {
  if (value === null || value === undefined) {
    return "Chưa rõ";
  }

  const rawValue = String(value).trim();
  const statusKey = rawValue.toLowerCase();

  if (!statusKey) {
    return "Chưa rõ";
  }

  return enumLabels[statusKey] || String(value);
}

const styles = {
  // Trạng thái chung (tiếng Việt legacy)
  "Sẵn sàng": "bg-blue-100 text-blue-700",
  "Đang sử dụng": "bg-blue-100 text-blue-700",
  "Bảo trì": "bg-amber-100 text-amber-700",
  "Hỏng": "bg-rose-100 text-rose-700",
  "Chờ xử lý": "bg-amber-100 text-amber-700",
  "Chờ duyệt": "bg-amber-100 text-amber-700",
  "Đã duyệt": "bg-emerald-100 text-emerald-700",
  "Chờ xác nhận": "bg-amber-100 text-amber-700",
  "Đã xác nhận": "bg-emerald-100 text-emerald-700",
  "Chờ tiếp nhận": "bg-amber-100 text-amber-700",
  "Chờ duyệt": "bg-amber-100 text-amber-700",
  "Đã tiếp nhận": "bg-blue-100 text-blue-700",
  "Đang xử lý": "bg-blue-100 text-blue-700",
  "Đã lên lịch": "bg-blue-100 text-blue-700",
  "Đã xử lý": "bg-emerald-100 text-emerald-700",
  "Đang sửa": "bg-blue-100 text-blue-700",
  "Hoàn thành": "bg-emerald-100 text-emerald-700",
  "Đã hủy": "bg-slate-200 text-slate-700",
  "Từ chối": "bg-rose-100 text-rose-700",
  "Thấp": "bg-slate-100 text-slate-700",
  "Cao": "bg-rose-100 text-rose-700",
  "Tạm khóa": "bg-gray-200 text-gray-700",
  "Có mặt": "bg-emerald-100 text-emerald-700",
  "Đã điểm danh": "bg-emerald-100 text-emerald-700",
  "Đi trễ": "bg-amber-100 text-amber-700",
  "Chưa điểm danh": "bg-amber-100 text-amber-700",
  "Chưa mở": "bg-slate-100 text-slate-700",
  "Đang mở": "bg-emerald-100 text-emerald-700",
  "Đang diễn ra": "bg-emerald-100 text-emerald-700",
  "Đã đóng": "bg-slate-200 text-slate-700",
  "Có dữ liệu": "bg-emerald-100 text-emerald-700",
  "Chưa có dữ liệu": "bg-slate-100 text-slate-700",
  "Vắng": "bg-rose-100 text-rose-700",
  "Đang mượn": "bg-blue-100 text-blue-700",
  "Đã trả": "bg-emerald-100 text-emerald-700",
  "Không thể khắc phục": "bg-rose-100 text-rose-700",
  "Tạm dừng": "bg-amber-100 text-amber-700",
  "Đang dùng": "bg-emerald-100 text-emerald-700",
  "Ngừng dùng": "bg-slate-200 text-slate-700",
  "Đang hoạt động": "bg-emerald-100 text-emerald-700",
  "Đã kết thúc": "bg-slate-200 text-slate-700",
  "Đã khắc phục": "bg-emerald-100 text-emerald-700",
  "Đang sửa chữa": "bg-blue-100 text-blue-700",
  "Bình thường": "bg-amber-100 text-amber-700",

  // Trạng thái enum tiếng Anh (module sự cố & bảo trì)
  open: "bg-amber-100 text-amber-700",
  confirmed: "bg-blue-100 text-blue-700",
  resolved: "bg-emerald-100 text-emerald-700",
  rejected: "bg-rose-100 text-rose-700",
  pending: "bg-amber-100 text-amber-700",
  in_progress: "bg-blue-100 text-blue-700",
  completed: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-slate-200 text-slate-700",
  dang_xu_ly: "bg-blue-100 text-blue-700",
  da_xu_ly: "bg-emerald-100 text-emerald-700",
  khong_sua_duoc: "bg-rose-100 text-rose-700",
  can_thay_the: "bg-amber-100 text-amber-700",
  thap: "bg-slate-100 text-slate-700",
  trung_binh: "bg-amber-100 text-amber-700",
  cao: "bg-rose-100 text-rose-700",
  unresolved: "bg-rose-100 text-rose-700",
};

export default function StatusBadge({ value }) {
  // Hiển thị label tiếng Việt nếu value là key tiếng Anh
  const statusKey = normalizeStatus(value);
  const displayLabel = translateStatus(value);
  const styleKey = styles[statusKey] ? statusKey : displayLabel;

  return (
    <span className={`inline-flex min-w-[86px] justify-center whitespace-nowrap rounded-full border border-current/10 px-3 py-1 text-xs font-semibold ${styles[styleKey] || "bg-slate-100 text-slate-700"}`}>
      {displayLabel}
    </span>
  );
}
