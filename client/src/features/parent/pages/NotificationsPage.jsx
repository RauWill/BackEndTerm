import { useState, useEffect } from 'react';
import { getNotifications, markRead, markAllRead } from '../../../services/notifications.api';
import { useNotifications } from '../../../context/NotificationContext';
import { SkeletonRow } from '../../../components/ui/SkeletonLoader';
import EmptyState from '../../../components/ui/EmptyState';
import Pagination from '../../../components/ui/Pagination';
import { formatRelativeTime } from '../../../utils/formatters';

const TYPE_ICONS = {
  ACHIEVEMENT: '🏆',
  STREAK_AT_RISK: '⚠️',
  WEEKLY_SUMMARY: '📊',
  BADGE_EARNED: '🏅',
  LEVEL_UP: '⬆️',
};

export default function NotificationsPage() {
  const { clearUnread } = useNotifications();
  const [notifications, setNotifications] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = async (p = 1) => {
    try {
      setLoading(true);
      const res = await getNotifications({ page: p, limit: 15 });
      setNotifications(res.data.notifications);
      setPagination(res.data.pagination);
    } catch {
      setError('Failed to load notifications');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(page); }, [page]);

  const handleMarkRead = async (id) => {
    await markRead(id);
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleMarkAll = async () => {
    await markAllRead();
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    clearUnread();
  };

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          {unreadCount > 0 && (
            <p className="text-sm text-gray-500 mt-1">{unreadCount} unread</p>
          )}
        </div>
        {unreadCount > 0 && (
          <button onClick={handleMarkAll} className="btn-parent-secondary text-sm">
            Mark all read
          </button>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm mb-4">{error}</div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="divide-y divide-gray-50">
            {Array.from({ length: 5 }).map((_, i) => <SkeletonRow key={i} />)}
          </div>
        ) : notifications.length === 0 ? (
          <EmptyState emoji="🔔" title="No notifications yet" message="You'll see updates here when your children earn achievements." />
        ) : (
          <div className="divide-y divide-gray-50">
            {notifications.map((n) => (
              <div
                key={n.id}
                className={`flex items-start gap-4 px-6 py-4 cursor-pointer hover:bg-gray-50 transition ${!n.isRead ? 'bg-blue-50/50' : ''}`}
                onClick={() => !n.isRead && handleMarkRead(n.id)}
              >
                <div className="text-2xl shrink-0 mt-0.5">{TYPE_ICONS[n.type] || '🔔'}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <p className={`text-sm font-semibold text-gray-900 ${!n.isRead ? 'text-blue-900' : ''}`}>
                      {n.title}
                    </p>
                    {!n.isRead && (
                      <span className="shrink-0 w-2 h-2 rounded-full bg-blue-500" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-0.5">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-1">{formatRelativeTime(n.createdAt)}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <Pagination pagination={pagination} onPageChange={setPage} />
    </div>
  );
}
