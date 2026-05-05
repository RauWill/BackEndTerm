import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { getChildBadges } from '../../../services/children.api';
import BadgeCard from '../../../components/shared/BadgeCard';
import Spinner from '../../../components/ui/Spinner';
import Mascot from '../../../components/shared/Mascot';

export default function BadgesPage() {
  const { childId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getChildBadges(childId)
      .then((res) => setData(res.data.data))
      .finally(() => setLoading(false));
  }, [childId]);

  if (loading) {
    return (
      <div className="child-ui min-h-screen flex items-center justify-center">
        <Spinner size="xl" color="yellow" />
      </div>
    );
  }

  return (
    <div className="child-ui min-h-screen py-8 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate(`/learn/${childId}`)}
            className="text-gray-500 hover:text-gray-800 font-bold text-xl min-w-[44px] min-h-[44px] flex items-center"
            aria-label="Back"
          >
            ←
          </button>
          <h1 className="text-4xl font-extrabold text-gray-900" style={{ fontFamily: 'Fredoka One' }}>
            My Badges 🏅
          </h1>
        </div>

        {data?.earned?.length > 0 && (
          <div className="mb-10">
            <div className="flex items-center gap-3 mb-4">
              <Mascot mood="excited" size={60} animate={false} />
              <p className="text-2xl font-bold text-gray-900">
                You earned {data.earned.length} badge{data.earned.length !== 1 ? 's' : ''}! 🎉
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {data.earned.map((b, i) => (
                <motion.div
                  key={b.id}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1, type: 'spring' }}
                >
                  <BadgeCard badge={b} earned earnedAt={b.earnedAt} />
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {data?.locked?.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-600 mb-4">Still to unlock 🔒</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              {data.locked.map((b) => (
                <BadgeCard key={b.id} badge={b} earned={false} />
              ))}
            </div>
          </div>
        )}

        {!data?.earned?.length && !data?.locked?.length && (
          <div className="text-center py-16">
            <Mascot mood="thinking" size={100} />
            <p className="text-2xl font-bold text-gray-700 mt-4">No badges yet!</p>
            <p className="text-gray-500 mt-2">Complete lessons to earn your first badge.</p>
          </div>
        )}
      </div>
    </div>
  );
}
