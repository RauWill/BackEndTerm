export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
};

export const formatRelativeTime = (dateStr) => {
  if (!dateStr) return '';
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days}d ago`;
  return formatDate(dateStr);
};

export const AVATARS = {
  owl: '🦉', fox: '🦊', bear: '🐻', rabbit: '🐰',
  cat: '🐱', dog: '🐶', lion: '🦁', elephant: '🐘',
};

export const EXERCISE_ICONS = {
  PHONICS: '🔤',
  HANDWRITING: '✏️',
  SIGHT_WORDS: '👁️',
  VOCABULARY: '🖼️',
};

export const EXERCISE_LABELS = {
  PHONICS: 'Phonics',
  HANDWRITING: 'Handwriting',
  SIGHT_WORDS: 'Sight Words',
  VOCABULARY: 'Vocabulary',
};

export const DIFFICULTY_COLORS = {
  EASY: 'bg-green-100 text-green-700',
  MEDIUM: 'bg-yellow-100 text-yellow-700',
  HARD: 'bg-red-100 text-red-700',
};

export const XP_FOR_LEVEL = [0, 50, 150, 300, 500, 750, 1050, 1400, 1800, 2250];

export const getLevelProgress = (xp) => {
  for (let i = XP_FOR_LEVEL.length - 1; i >= 0; i--) {
    if (xp >= XP_FOR_LEVEL[i]) {
      const level = i + 1;
      const nextThreshold = XP_FOR_LEVEL[i + 1];
      if (!nextThreshold) return { level, progress: 100, current: xp, next: xp };
      const progress = Math.round(((xp - XP_FOR_LEVEL[i]) / (nextThreshold - XP_FOR_LEVEL[i])) * 100);
      return { level, progress, current: xp, next: nextThreshold };
    }
  }
  return { level: 1, progress: 0, current: xp, next: XP_FOR_LEVEL[1] };
};
