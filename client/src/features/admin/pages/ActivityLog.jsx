import { useState, useEffect } from 'react';
import { getLogs } from '../../../services/admin.api';
import { SkeletonRow } from '../../../components/ui/SkeletonLoader';
import EmptyState from '../../../components/ui/EmptyState';
import Pagination from '../../../components/ui/Pagination';
import { formatRelativeTime, formatDate } from '../../../utils/formatters';

const ACTION_COLORS = {
  CREATE: 'bg-green-100 text-green-700',
  UPDATE: 'bg-blue-100 text-blue-700',
  DELETE: 'bg-red-100 text-red-700',
};

export default function ActivityLog() {
  const [logs, setLogs] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    getLogs({ page, limit: 20 })
      .then((res) => { setLogs(res.data.logs); setPagination(res.data.pagination); })
      .catch(() => setError('Failed to load activity log'))
      .finally(() => setLoading(false));
  }, [page]);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Activity Log</h1>
      <p className="text-gray-500 text-sm mb-6">All admin write operations are recorded here.</p>

      {error && <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm mb-4">{error}</div>}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              {['Admin', 'Action', 'Resource', 'When'].map((h) => (
                <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {loading
              ? Array.from({ length: 8 }).map((_, i) => (
                  <tr key={i}><td colSpan={4}><SkeletonRow /></td></tr>
                ))
              : logs.map((log) => (
                  <tr key={log.id} className="hover:bg-gray-50 transition">
                    <td className="px-6 py-4 text-sm font-semibold text-gray-900">{log.adminName}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${ACTION_COLORS[log.action] || 'bg-gray-100 text-gray-700'}`}>
                        {log.action}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {log.resource}
                      {log.resourceId && <span className="text-gray-400 text-xs ml-1">#{log.resourceId.slice(0, 8)}</span>}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500" title={formatDate(log.createdAt)}>
                      {formatRelativeTime(log.createdAt)}
                    </td>
                  </tr>
                ))
            }
          </tbody>
        </table>

        {!loading && logs.length === 0 && (
          <EmptyState emoji="📋" title="No activity yet" message="Admin actions will appear here." />
        )}
      </div>

      <Pagination pagination={pagination} onPageChange={setPage} />
    </div>
  );
}
