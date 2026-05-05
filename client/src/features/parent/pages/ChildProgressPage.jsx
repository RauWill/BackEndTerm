import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { getChildProgress, getChildBadges } from '../../../services/children.api';
import { SkeletonCard } from '../../../components/ui/SkeletonLoader';
import ProgressBar from '../../../components/shared/ProgressBar';
import BadgeCard from '../../../components/shared/BadgeCard';
import EmptyState from '../../../components/ui/EmptyState';
import { AVATARS, formatDate, formatRelativeTime, getLevelProgress } from '../../../utils/formatters';

function StatCard({ icon, label, value, sub }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
      <div className="text-3xl mb-2">{icon}</div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      <p className="text-sm font-medium text-gray-600">{label}</p>
      {sub && <p className="text-xs text-gray-400 mt-0.5">{sub}</p>}
    </div>
  );
}

export default function ChildProgressPage() {
  const { id } = useParams();
  const [data, setData] = useState(null);
  const [badges, setBadges] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [progressRes, badgeRes] = await Promise.all([
          getChildProgress(id),
          getChildBadges(id),
        ]);
        setData(progressRes.data.data);
        setBadges(badgeRes.data.data);
      } catch {
        setError('Failed to load progress data. Please try again.');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={i} />)}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6 text-red-700">{error}</div>
    );
  }

  const { child, overallProgress, weeklyXp, history } = data;
  const { level, progress: levelProgress, next } = getLevelProgress(child.xpPoints);

  const weeklyChartData = (() => {
    const days = {};
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(d.getDate() - i);
      const key = d.toLocaleDateString('en-GB', { weekday: 'short' });
      days[key] = { day: key, xp: 0 };
    }
    weeklyXp.forEach(({ xpEarned, completedAt }) => {
      const key = new Date(completedAt).toLocaleDateString('en-GB', { weekday: 'short' });
      if (days[key]) days[key].xp += xpEarned;
    });
    return Object.values(days);
  })();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="text-5xl">{AVATARS[child.avatar] || '🦉'}</div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{child.name}'s Progress</h1>
            <p className="text-gray-500">Age {child.age} · Level {level}</p>
          </div>
        </div>
        <Link to="/dashboard" className="btn-parent-secondary">← Dashboard</Link>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
        <div className="flex justify-between text-sm font-medium text-gray-600 mb-2">
          <span>Level {level}</span>
          <span>Level {level + 1}</span>
        </div>
        <ProgressBar value={levelProgress} max={100} color="blue" height="h-4" />
        <p className="text-xs text-gray-400 mt-1">{child.xpPoints} / {next} XP to next level</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard icon="⚡" label="Total XP" value={child.xpPoints} />
        <StatCard icon="🔥" label="Day Streak" value={`${child.dailyStreak} days`} />
        <StatCard icon="✅" label="Overall Progress" value={`${overallProgress}%`} />
        <StatCard icon="🏅" label="Badges Earned" value={badges?.earned?.length || 0} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Weekly XP</h2>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={weeklyChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="xp" fill="#3B82F6" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Overall Progress</h2>
          <div className="flex flex-col justify-center h-48 gap-4">
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Curriculum completion</span>
                <span className="font-bold">{overallProgress}%</span>
              </div>
              <ProgressBar value={overallProgress} max={100} color="green" height="h-5" />
            </div>
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Level progress</span>
                <span className="font-bold">{levelProgress}%</span>
              </div>
              <ProgressBar value={levelProgress} max={100} color="blue" height="h-5" />
            </div>
          </div>
        </div>
      </div>

      {badges && (
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h2 className="text-lg font-bold text-gray-900 mb-4">
            Badges ({badges.earned.length} earned)
          </h2>
          {badges.earned.length === 0 ? (
            <EmptyState emoji="🏅" title="No badges yet" message="Complete lessons to start earning badges!" />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              {badges.earned.map((b) => (
                <BadgeCard key={b.id} badge={b} earned earnedAt={b.earnedAt} />
              ))}
              {badges.locked.slice(0, 5).map((b) => (
                <BadgeCard key={b.id} badge={b} earned={false} />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="text-lg font-bold text-gray-900">Lesson History</h2>
        </div>
        {history.length === 0 ? (
          <div className="p-6">
            <EmptyState emoji="📖" title="No lessons completed yet" message="Lessons completed will appear here." />
          </div>
        ) : (
          <div className="divide-y divide-gray-50">
            {history.map((h) => (
              <div key={h.id} className="flex items-center justify-between px-6 py-4">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{h.lesson.title}</p>
                  <p className="text-xs text-gray-500">{h.lesson.unit?.title} · {formatRelativeTime(h.completedAt)}</p>
                </div>
                <div className="flex items-center gap-4 text-sm">
                  <span className="text-yellow-500">{'⭐'.repeat(h.stars)}{'☆'.repeat(3 - h.stars)}</span>
                  <span className="text-blue-600 font-medium">+{h.xpEarned} XP</span>
                  <span className="text-gray-500">{Math.round(h.accuracy * 100)}%</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
