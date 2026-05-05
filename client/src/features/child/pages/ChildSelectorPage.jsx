import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../../../context/AuthContext';
import { getChildren } from '../../../services/children.api';
import Spinner from '../../../components/ui/Spinner';
import { AVATARS, getLevelProgress } from '../../../utils/formatters';
import ProgressBar from '../../../components/shared/ProgressBar';
import Mascot from '../../../components/shared/Mascot';

export default function ChildSelectorPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getChildren(user.id)
      .then((res) => setChildren(res.data.data))
      .finally(() => setLoading(false));
  }, [user.id]);

  const select = (child) => {
    sessionStorage.setItem('activeChild', JSON.stringify(child));
    navigate(`/learn/${child.id}`);
  };

  if (loading) {
    return (
      <div className="child-ui min-h-screen flex items-center justify-center">
        <Spinner size="xl" color="yellow" />
      </div>
    );
  }

  return (
    <div className="child-ui min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <Mascot mood="happy" size={100} className="mb-4" />
          <h1 className="text-5xl font-extrabold text-gray-900 mb-3" style={{ fontFamily: 'Fredoka One' }}>
            Who's learning today?
          </h1>
          <p className="text-xl text-gray-600">Tap your picture to start!</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
          {children.map((child, i) => {
            const { level, progress } = getLevelProgress(child.xpPoints);
            return (
              <motion.button
                key={child.id}
                onClick={() => select(child)}
                className="card-child-hover w-full max-w-xs text-center py-8 px-6 flex flex-col items-center gap-4 min-h-[280px]"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, type: 'spring' }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                aria-label={`Select ${child.name}`}
              >
                <div className="text-7xl leading-none">{AVATARS[child.avatar] || '🦉'}</div>
                <div className="w-full">
                  <h2 className="text-2xl font-extrabold text-gray-900">{child.name}</h2>
                  <p className="text-gray-500 text-sm mb-3">Level {level} · {child.xpPoints} XP</p>
                  <ProgressBar value={progress} max={100} color="yellow" height="h-3" />
                  <div className="flex justify-center gap-4 mt-3 text-sm">
                    <span>🔥 {child.dailyStreak} streak</span>
                    <span>🏅 {child.badges?.length || 0} badges</span>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>

        <div className="text-center mt-10">
          <button
            onClick={() => navigate('/dashboard')}
            className="text-gray-500 hover:text-gray-800 font-semibold text-sm transition"
          >
            ← Back to parent dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
