import { useEffect, useState } from "react";
import AppShell from "../../common/AppShell";
import SectionCard from "../../common/SectionCard";
import Pagination from "../../common/Pagination";
import NotificationItem from "../../common/NotificationItem";
import { getNotificationsFromApi, markNotificationAsReadFromApi } from "../../../services/notification.service";

export default function NotificationsPage({ role }) {
  const [notifications, setNotifications] = useState([]);
  const [pagination, setPagination] = useState({ current_page: 1, last_page: 1, total: 0 });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchNotifications = async (page = pagination.current_page) => {
    try {
      setIsLoading(true);
      setError("");
      const res = await getNotificationsFromApi({ page });
      if (res.status) {
        setNotifications(res.data || []);
        setPagination(res.pagination || { current_page: 1, last_page: 1, total: 0 });
      } else {
        setError(res.message || "Không thể tải danh sách thông báo.");
      }
    } catch (err) {
      setError(err.message || "Đã xảy ra lỗi khi tải danh sách thông báo.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchNotifications(1);
  }, [role]);

  const handleMarkAsRead = async (id) => {
    try {
      await markNotificationAsReadFromApi(id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, da_doc: 1 } : n))
      );
    } catch (error) {
      // Ignore error for mark as read in this simple view
    }
  };

  return (
    <AppShell role={role} title="Thông báo" subtitle="Xem toàn bộ thông báo của bạn">
      <SectionCard title="Tất cả thông báo">
        {error && (
          <div className="mb-4 rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-2">
          {isLoading ? (
            <div className="py-10 text-center text-sm font-medium text-slate-500">
              Đang tải danh sách thông báo...
            </div>
          ) : notifications.length > 0 ? (
            notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onMarkAsRead={handleMarkAsRead}
              />
            ))
          ) : (
            <div className="py-10 text-center text-sm font-medium text-slate-500">
              Bạn không có thông báo nào.
            </div>
          )}
        </div>

        {!isLoading && pagination.last_page > 1 && (
          <div className="mt-6 border-t border-slate-100 pt-6">
            <Pagination
              currentPage={pagination.current_page}
              lastPage={pagination.last_page}
              onPageChange={(page) => fetchNotifications(page)}
            />
          </div>
        )}
      </SectionCard>
    </AppShell>
  );
}
