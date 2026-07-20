import {
  AlertTriangle,
  Bell,
  XCircle,
  CheckCircle2,
  Wrench,
  CalendarPlus,
  CalendarCheck,
  CalendarX,
  Zap,
} from "lucide-react";

export const notificationTypes = {
  new: {
    icon: AlertTriangle,
    className: "bg-rose-100 text-rose-600",
  },
  in_progress: {
    icon: Wrench,
    className: "bg-amber-100 text-amber-600",
  },
  resolved: {
    icon: CheckCircle2,
    className: "bg-emerald-100 text-emerald-600",
  },
  rejected: {
    icon: XCircle,
    className: "bg-red-100 text-red-600",
  },
  room_booking_new: {
    icon: CalendarPlus,
    className: "bg-indigo-100 text-indigo-600",
  },
  room_booking_approved: {
    icon: CalendarCheck,
    className: "bg-cyan-100 text-cyan-600",
  },
  room_booking_rejected: {
    icon: CalendarX,
    className: "bg-red-100 text-red-700",
  },
  room_booking_quick: {
    icon: Zap,
    className: "bg-teal-100 text-teal-600",
  },
};

export const defaultConfig = {
  icon: Bell,
  className: "bg-blue-100 text-blue-600",
};

export default function NotificationItem({ notification, onMarkAsRead }) {
  const config = notificationTypes[notification.loai_thong_bao] || defaultConfig;
  const Icon = config.icon;

  return (
    <button
      type="button"
      onClick={() => {
        if (!notification.da_doc && onMarkAsRead) {
          onMarkAsRead(notification.id);
        }
      }}
      className="grid w-full grid-cols-[44px_minmax(0,1fr)_12px] gap-3 rounded-lg px-3 py-3 text-left transition hover:bg-slate-100"
    >
      <span className={`flex h-11 w-11 items-center justify-center rounded-full ${config.className}`}>
        <Icon size={20} />
      </span>

      <span className="min-w-0">
        <span className="block text-sm font-bold text-slate-900">
          {notification.tieu_de}
        </span>
        <span className="mt-1 line-clamp-2 block text-sm leading-5 text-slate-600">
          {notification.noi_dung}
        </span>
        <span className="mt-1 block text-xs font-bold text-[#193D87]">
          {notification.created_at}
        </span>
      </span>

      <span className="flex items-center justify-center">
        {!notification.da_doc ? (
          <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
        ) : null}
      </span>
    </button>
  );
}
