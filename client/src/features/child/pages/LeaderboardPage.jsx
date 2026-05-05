import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getLeaderboard } from '../../../services/children.api';
import Spinner from '../../../components/ui/Spinner';
import { AVATARS } from '../../../utils/formatters';

const AGE_GROUPS = ['3-5', '6-8'];
const RANK_STYLES = ['bg-brand-yellow border-yellow-500', 'bg-gray-200 border-gray-400', 'bg-orange-200 border-orange-400'];
const RANK_EMOJIS = ['🥇', '🥈', '🥉'];

export default function LeaderboardPage() {
  const { childId } = useParams();
  const navigate = useNavigate();
  const [ageGroup, setAgeGroup] = useState('3-5');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  const activeChild = JSON.parse(sessionStorage.getItem('activeChild') || '{}');

  useEffect(() => {
    setLoading(true);
    getLeaderboard(ageGroup)
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  }, [ageGroup]);

  return (
    <div className="child-ui min-h-screen py-8 px-4">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(`/learn/${childId}`)}
            className="text-gray-500 hover:text-gray-800 font-bold text-xl min-w-[44px] min-h-[44px] flex items-center"
          >
            ←
          </button>
          <h1 className="text-4xl font-extrabold text-gray-900" style={{ fontFamily: 'Fredoka One' }}>
            Leaderboard 🏆
          </h1>
        </div>

        <div className="flex gap-3 mb-8">
          {AGE_GROUPS.map((g) => (
            <button
              key={g}
              onClick={() => setAgeGroup(g)}
              className={`flex-1 py-3 rounded-2xl font-bold text-lg border-4 transition-all ${
                ageGroup === g
                  ? 'bg-brand-blue border-blue-600 text-white'
                  : 'bg-white border-gray-200 text-gray-700 hover:border-brand-blue'
              }`}
            >
              Ages {g}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="flex justify-center py-16">
            <Spinner size="lg" color="yellow" />
          </div>
        ) : (
          <div className="space-y-3">
            {data?.leaderboard?.map((entry, i) => (
              <motion.div
                key={i}
                className={`flex items-center gap-4 p-4 rounded-3xl border-4 ${
                  i < 3 ? RANK_STYLES[i] : 'bg-white border-gray-100'
                }`}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <span className="text-3xl w-10 text-center shrink-0">
                  {i < 3 ? RANK_EMOJIS[i] : `#${i + 1}`}
                </span>
                <span className="text-3xl shrink-0">{AVATARS[entry.avatar] || '🦉'}</span>
                <div className="flex-1 min-w-0">
                  <p className="font-extrabold text-gray-900 text-lg truncate">{entry.name}</p>
                </div>
                <div className="text-right shrink-0">
                  <p className="font-extrabold text-2xl text-brand-orange">{entry.xpPoints}</p>
                  <p className="text-xs text-gray-500 font-semibold">XP</p>
                </div>
              </motion.div>
            ))}

            {(!data?.leaderboard || data.leaderboard.length === 0) && (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🎯</div>
                <p className="text-2xl font-bold text-gray-700">No players yet!</p>
                <p className="text-gray-500 mt-2">Complete lessons to appear here!</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
