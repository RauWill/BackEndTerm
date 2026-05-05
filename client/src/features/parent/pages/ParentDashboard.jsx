import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../../context/AuthContext';
import { getChildren } from '../../../services/children.api';
import { SkeletonGrid } from '../../../components/ui/SkeletonLoader';
import EmptyState from '../../../components/ui/EmptyState';
import { AVATARS, getLevelProgress } from '../../../utils/formatters';
import ProgressBar from '../../../components/shared/ProgressBar';
import Modal from '../../../components/ui/Modal';
import CreateChildForm from '../components/CreateChildForm';

function ChildCard({ child, onSelect }) {
  const { level, progress } = getLevelProgress(child.xpPoints);
  return (
    <motion.div
      className="bg-white rounded-3xl shadow-md border-2 border-transparent hover:border-brand-yellow hover:shadow-lg p-6 cursor-pointer transition-all"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(child)}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="text-5xl">{AVATARS[child.avatar] || '🦉'}</div>
        <div className="text-right">
          <span className="text-xs font-semibold bg-blue-100 text-blue-700 px-2 py-1 rounded-full">
            Level {level}
          </span>
        </div>
      </div>

      <h3 className="text-xl font-bold text-gray-900 mb-1">{child.name}</h3>
      <p className="text-sm text-gray-500 mb-4">Age {child.age}</p>

      <div className="space-y-3">
        <div className="flex justify-between text-sm text-gray-600 font-medium">
          <span>⚡ {child.xpPoints} XP</span>
          <span>🔥 {child.dailyStreak} day streak</span>
        </div>
        <ProgressBar value={progress} max={100} color="blue" height="h-2" />
        <p className="text-xs text-gray-400">
          {child.badges?.length || 0} badges earned
        </p>
      </div>

      <div className="mt-4 flex gap-2">
        <Link
          to={`/child-progress/${child.id}`}
          onClick={(e) => e.stopPropagation()}
          className="flex-1 text-center text-xs font-semibold py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-700 transition"
        >
          📊 Progress
        </Link>
        <button
          onClick={(e) => { e.stopPropagation(); onSelect(child); }}
          className="flex-1 text-xs font-semibold py-2 rounded-xl bg-brand-green/10 hover:bg-brand-green/20 text-green-700 transition"
        >
          ▶️ Learn
        </button>
      </div>
    </motion.div>
  );
}

export default function ParentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  const loadChildren = async () => {
    try {
      setLoading(true);
      const res = await getChildren(user.id);
      setChildren(res.data.data);
    } catch {
      setError('Failed to load child profiles. Please refresh.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadChildren(); }, []);

  const handleSelectChild = (child) => {
    sessionStorage.setItem('activeChild', JSON.stringify(child));
    navigate(`/learn/${child.id}`);
  };

  const handleChildCreated = (child) => {
    setShowCreate(false);
    setChildren((prev) => [...prev, child]);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Hello, {user?.name?.split(' ')[0]}! 👋
          </h1>
          <p className="text-gray-500 mt-1">Manage your children's learning journey</p>
        </div>
        {children.length < 5 && (
          <button onClick={() => setShowCreate(true)} className="btn-parent-primary flex items-center gap-2">
            <span className="text-lg">+</span> Add Child
          </button>
        )}
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-6 text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <SkeletonGrid count={3} />
      ) : children.length === 0 ? (
        <EmptyState
          emoji="👶"
          title="No child profiles yet"
          message="Create your first child profile to start their reading adventure!"
          action={
            <button onClick={() => setShowCreate(true)} className="btn-parent-primary">
              Create first profile
            </button>
          }
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {children.map((child) => (
            <ChildCard key={child.id} child={child} onSelect={handleSelectChild} />
          ))}
          {children.length < 5 && (
            <button
              onClick={() => setShowCreate(true)}
              className="rounded-3xl border-4 border-dashed border-gray-300 p-6 hover:border-blue-400 hover:bg-blue-50 transition-all flex flex-col items-center justify-center gap-3 text-gray-500 hover:text-blue-600 min-h-[200px]"
            >
              <span className="text-4xl">+</span>
              <span className="font-semibold">Add another child</span>
            </button>
          )}
        </div>
      )}

      <Modal isOpen={showCreate} onClose={() => setShowCreate(false)} title="Create Child Profile">
        <CreateChildForm onSuccess={handleChildCreated} onCancel={() => setShowCreate(false)} />
      </Modal>
    </div>
  );
}
