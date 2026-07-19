import {
  AlertTriangle,
  Bell,
  CalendarClock,
  CheckCircle2,
  LogOut,
  Wrench,
  UserRound,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { getAuthSession } from "../../services/auth.service.jsx";
import {
  getNotificationsFromApi,
  markNotificationAsReadFromApi,
} from "../../services/notification.service.jsx";

const notificationTypes = {
  incident: {
    icon: AlertTriangle,
    className: "bg-rose-100 text-rose-600",
  },
  booking: {
    icon: CalendarClock,
    className: "bg-blue-100 text-blue-600",
  },
  maintenance: {
    icon: Wrench,
    className: "bg-amber-100 text-amber-600",
  },
  success: {
    icon: CheckCircle2,
    className: "bg-emerald-100 text-emerald-600",
  },
};

function NotificationItem({ notification, onClick }) {
  const config = notificationTypes[notification.type] || notificationTypes.success;
  const Icon = config.icon;

  return (
    <button
      type="button"
      onClick={() => onClick(notification)}
      className="grid w-full grid-cols-[44px_minmax(0,1fr)_12px] gap-3 rounded-lg px-3 py-3 text-left transition hover:bg-slate-100"
    >
      <span className={`flex h-11 w-11 items-center justify-center rounded-full ${config.className}`}>
        <Icon size={20} />
      </span>

      <span className="min-w-0">
        <span className="block text-sm font-bold text-slate-900">
          {notification.title}
        </span>
        <span className="mt-1 line-clamp-2 block text-sm leading-5 text-slate-600">
          {notification.description}
        </span>
        <span className="mt-1 block text-xs font-bold text-[#193D87]">
          {notification.time}
        </span>
      </span>

      <span className="flex items-center justify-center">
        {notification.unread ? (
          <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
        ) : null}
      </span>
    </button>
  );
}

export default function Header({
  onMenuToggle,
  onLogout,
  currentUser,
  roleLabel,
  showMenuButton = true,
  showLogout = false,
}) {
  const [accountOpen, setAccountOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);
  const [notificationTab, setNotificationTab] = useState("all");
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [notificationError, setNotificationError] = useState("");
  const accountRef = useRef(null);
  const notificationRef = useRef(null);

  const visibleNotifications = notificationTab === "unread"
    ? notifications.filter((item) => item.unread)
    : notifications;
  const hasSession = Boolean(getAuthSession()?.accessToken);

  const loadNotifications = useCallback(async () => {
    if (!hasSession) {
      setNotifications([]);
      setUnreadCount(0);
      return;
    }

    try {
      const response = await getNotificationsFromApi();

      setNotifications(response.data?.items || []);
      setUnreadCount(response.data?.unread_count || 0);
      setNotificationError("");
    } catch (error) {
      setNotificationError(
        error?.payload?.message ||
          error?.message ||
          "Không thể tải thông báo."
      );
    }
  }, [hasSession]);

  const handleNotificationClick = async (notification) => {
    if (!notification.unread) {
      return;
    }

    setNotifications((currentNotifications) =>
      currentNotifications.map((item) =>
        item.id === notification.id ? { ...item, unread: false } : item
      )
    );
    setUnreadCount((currentCount) => Math.max(0, currentCount - 1));

    try {
      await markNotificationAsReadFromApi(notification.id);
    } catch (error) {
      setNotifications((currentNotifications) =>
        currentNotifications.map((item) =>
          item.id === notification.id ? { ...item, unread: true } : item
        )
      );
      setUnreadCount((currentCount) => currentCount + 1);
      setNotificationError(
        error?.payload?.message ||
          error?.message ||
          "Không thể đánh dấu thông báo đã đọc."
      );
    }
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (accountRef.current && !accountRef.current.contains(event.target)) {
        setAccountOpen(false);
      }

      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setNotificationOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    loadNotifications();
  }, [loadNotifications]);

  const handleLogout = () => {
    setAccountOpen(false);
    onLogout?.();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#193D87] bg-[#193D87] text-white shadow-sm">
      {showMenuButton && (
        <button
          onClick={onMenuToggle}
          className="absolute right-3 top-4 z-10 rounded-lg border border-white/30 bg-white/10 p-2 text-white shadow-sm hover:bg-white/20 md:hidden"
          type="button"
          aria-label="Mở tài khoản"
          title="Tài khoản"
        >
          <UserRound size={20} />
        </button>
      )}

      <div
        className={`flex min-h-[72px] items-center gap-4 px-4 sm:px-6 md:pl-6 ${
          showMenuButton ? "pr-14 md:pr-0" : ""
        }`}
      >
        <Link to="/" className="flex min-w-0 items-center gap-3">
          <img
            src="/img/logo.png"
            alt="Logo Cao Thắng"
            className="h-12 w-12 shrink-0 object-contain"
          />
          <div className="min-w-0 leading-tight">
            <h1 className="truncate text-sm font-bold uppercase text-white sm:text-base">
              Trường CĐ Kỹ thuật Cao Thắng
            </h1>
            <p className="truncate text-xs font-semibold text-blue-100 sm:text-sm">
              IT Lab Room Management
            </p>
          </div>
        </Link>

        {showLogout && (
          <div className="ml-auto hidden min-w-0 items-center gap-2 md:flex">
            <div ref={notificationRef} className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotificationOpen((open) => !open);
                  loadNotifications();
                }}
                className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                aria-label="Mở thông báo"
                aria-expanded={notificationOpen}
                aria-haspopup="dialog"
              >
                <Bell size={20} />
                {unreadCount > 0 ? (
                  <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-xs font-bold text-white ring-2 ring-[#193D87]">
                    {unreadCount}
                  </span>
                ) : null}
              </button>

              {notificationOpen && (
                <div className="absolute right-0 top-full mt-3 w-[min(92vw,420px)] overflow-hidden rounded-lg border border-slate-200 bg-white text-slate-900 shadow-2xl">
                  <div className="border-b border-slate-100 px-5 pb-3 pt-4">
                    <div className="flex items-center justify-between gap-4">
                      <h2 className="text-2xl font-bold text-slate-950">
                        Thông báo
                      </h2>
                      <button
                        type="button"
                        className="rounded-full px-2 py-1 text-lg font-bold text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                        aria-label="Tùy chọn thông báo"
                      >
                        ...
                      </button>
                    </div>

                    <div className="mt-4 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setNotificationTab("all")}
                        className={`rounded-full px-4 py-2 text-sm font-bold ${
                          notificationTab === "all"
                            ? "bg-blue-100 text-[#193D87]"
                            : "text-slate-600 hover:bg-slate-100"
                        }`}
                      >
                        Tất cả
                      </button>
                
                    </div>
                  </div>

                  <div className="max-h-[min(70vh,520px)] overflow-y-auto p-2">
                    <div className="flex items-center justify-between px-3 py-2">
                      <h3 className="text-base font-bold text-slate-800">Mới</h3>
                      <button
                        type="button"
                        className="text-sm font-bold text-[#193D87] hover:underline"
                      >
                        Xem tất cả
                      </button>
                    </div>

                    {visibleNotifications.length > 0 ? (
                      visibleNotifications.map((notification) => (
                        <NotificationItem
                          key={notification.id}
                          notification={notification}
                          onClick={handleNotificationClick}
                        />
                      ))
                    ) : notificationError ? (
                      <div className="px-4 py-10 text-center text-sm font-semibold text-rose-500">
                        {notificationError}
                      </div>
                    ) : (
                      <div className="px-4 py-10 text-center text-sm font-semibold text-slate-500">
                        Chưa có thông báo.
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>

          <div ref={accountRef} className="relative min-w-0">
            <button
              type="button"
              onClick={() => setAccountOpen((open) => !open)}
              className="flex min-w-0 cursor-pointer items-center gap-3 px-2 py-1.5 text-white"
              aria-expanded={accountOpen}
              aria-haspopup="menu"
            >
              <div className="min-w-0 text-right leading-tight">
                <p className="truncate text-sm font-bold text-white">
                  {currentUser?.full_name || currentUser?.name || "Tài khoản"}
                </p>
                <p className="mt-1 truncate text-xs font-medium text-blue-100">
                  {currentUser?.email || roleLabel || "Đang đăng nhập"}
                </p>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center">
                <UserRound size={20} />
              </span>
            </button>

            {accountOpen && (
              <div
                className="absolute right-0 top-full mt-2 w-56 rounded-lg border border-slate-200 bg-white p-2 text-slate-900 shadow-lg"
                role="menu"
              >
                <button
                  className="flex w-full items-center gap-2 rounded-md px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 hover:text-slate-950"
                  onClick={handleLogout}
                  type="button"
                  role="menuitem"
                >
                  <LogOut size={16} />
                  <span>Đăng xuất</span>
                </button>
              </div>
            )}
          </div>
          </div>
        )}

      </div>
    </header>
  );
}
