import { useState, useEffect } from 'react';
import { getStats } from '../../../services/admin.api';
import { SkeletonCard } from '../../../components/ui/SkeletonLoader';

function StatCard({ icon, label, value, color }) {
  const colors = {
    blue: 'bg-blue-50 text-blue-700',
    green: 'bg-green-50 text-green-700',
    yellow: 'bg-yellow-50 text-yellow-700',
    purple: 'bg-purple-50 text-purple-700',
  };
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl text-2xl mb-4 ${colors[color]}`}>
        {icon}
      </div>
      <p className="text-3xl font-bold text-gray-900">{value ?? '—'}</p>
      <p className="text-sm font-medium text-gray-500 mt-1">{label}</p>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getStats()
      .then((res) => setStats(res.data.data))
      .catch(() => setError('Failed to load statistics'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h1>
      <p className="text-gray-500 mb-8">Platform overview and statistics</p>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-700 text-sm mb-6">{error}</div>
      )}

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard icon="👨‍👩‍👧" label="Total Parents" value={stats?.totalParents} color="blue" />
            <StatCard icon="👶" label="Total Children" value={stats?.totalChildren} color="green" />
            <StatCard icon="✅" label="Active Today" value={stats?.activeToday} color="yellow" />
            <StatCard icon="📚" label="Lessons This Week" value={stats?.lessonsCompletedThisWeek} color="purple" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <StatCard icon="📖" label="Published Lessons" value={stats?.totalLessons} color="blue" />
            <StatCard icon="🗂️" label="Published Units" value={stats?.totalUnits} color="green" />
            <StatCard icon="📊" label="Avg Completion Rate" value={`${stats?.avgCompletionRate ?? 0}%`} color="yellow" />
          </div>
        </>
      )}
    </div>
  );
}
