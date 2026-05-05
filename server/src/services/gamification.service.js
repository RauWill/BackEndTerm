const prisma = require('../config/database');
const childRepo = require('../repositories/child.repository');
const progressRepo = require('../repositories/progress.repository');
const badgeRepo = require('../repositories/badge.repository');
const notificationRepo = require('../repositories/notification.repository');

const XP_THRESHOLDS = [0, 50, 150, 300, 500, 750, 1050, 1400, 1800, 2250];

const calculateStars = (accuracy, timeSpentSeconds, exerciseCount) => {
  if (accuracy >= 0.9 && timeSpentSeconds <= exerciseCount * 30) return 3;
  if (accuracy >= 0.7) return 2;
  return 1;
};

const calculateLevel = (xp) => {
  for (let i = XP_THRESHOLDS.length - 1; i >= 0; i--) {
    if (xp >= XP_THRESHOLDS[i]) return i + 1;
  }
  return 1;
};

const updateStreak = async (child) => {
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  if (!child.lastActiveDate) {
    return { dailyStreak: 1, lastActiveDate: now };
  }

  const lastActive = new Date(child.lastActiveDate);
  const lastDay = new Date(lastActive.getFullYear(), lastActive.getMonth(), lastActive.getDate());
  const diffDays = Math.round((today - lastDay) / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return null;
  if (diffDays === 1) return { dailyStreak: child.dailyStreak + 1, lastActiveDate: now };
  return { dailyStreak: 1, lastActiveDate: now };
};

const checkAndAwardBadges = async (childId, child, previousXp, emit) => {
  const awardedBadges = [];

  const conditions = [
    { condition: 'FIRST_LESSON', check: () => true },
    { condition: 'XP_100', check: () => previousXp < 100 && child.xpPoints >= 100 },
    { condition: 'XP_500', check: () => previousXp < 500 && child.xpPoints >= 500 },
    { condition: 'STREAK_7', check: () => child.dailyStreak >= 7 },
    { condition: 'STREAK_30', check: () => child.dailyStreak >= 30 },
  ];

  for (const { condition, check } of conditions) {
    if (!check()) continue;
    const badge = await badgeRepo.findByCondition(condition);
    if (!badge) continue;
    const existing = await badgeRepo.hasChildBadge(childId, badge.id);
    if (existing) continue;

    await badgeRepo.awardBadge(childId, badge.id);
    awardedBadges.push(badge);

    const notification = await notificationRepo.create({
      userId: child.parentId,
      type: 'BADGE_EARNED',
      title: `${child.name} earned a badge!`,
      message: `${child.name} just unlocked "${badge.name}": ${badge.description}`,
      metadata: { childId, badgeId: badge.id, badgeName: badge.name },
    });

    if (emit) emit(child.parentId, notification);
  }
  return awardedBadges;
};

const checkPerfectLesson = async (childId, child, stars, emit) => {
  if (stars !== 3) return null;
  const badge = await badgeRepo.findByCondition('PERFECT_LESSON');
  if (!badge) return null;
  const existing = await badgeRepo.hasChildBadge(childId, badge.id);
  if (existing) return null;
  await badgeRepo.awardBadge(childId, badge.id);
  const notification = await notificationRepo.create({
    userId: child.parentId,
    type: 'BADGE_EARNED',
    title: `${child.name} earned a badge!`,
    message: `${child.name} got a perfect score and unlocked "${badge.name}"!`,
    metadata: { childId, badgeId: badge.id, badgeName: badge.name },
  });
  if (emit) emit(child.parentId, notification);
  return badge;
};

const processLessonCompletion = async (childId, lessonId, { accuracy, timeSpent, exerciseCount }, emit) => {
  const existingProgress = await progressRepo.findByChildAndLesson(childId, lessonId);
  const child = await childRepo.findById(childId);
  const lesson = await prisma.lesson.findUnique({ where: { id: lessonId }, select: { xpReward: true } });

  const stars = calculateStars(accuracy, timeSpent, exerciseCount);
  const previousXp = child.xpPoints;

  const streakUpdate = await updateStreak(child);
  const newStreak = streakUpdate ? streakUpdate.dailyStreak : child.dailyStreak;

  let xpEarned = 0;
  if (!existingProgress?.completedAt) {
    xpEarned = lesson.xpReward;
    if (stars === 3) xpEarned = Math.round(xpEarned * 1.5);
  } else if (stars > (existingProgress.stars || 0)) {
    xpEarned = Math.round(lesson.xpReward * 0.25);
  }

  const newXp = child.xpPoints + xpEarned;
  const newLevel = calculateLevel(newXp);
  const leveledUp = newLevel > child.currentLevel;

  const updateData = {
    xpPoints: newXp,
    currentLevel: newLevel,
    ...(streakUpdate || {}),
  };

  await prisma.child.update({ where: { id: childId }, data: updateData });

  await progressRepo.upsert(childId, lessonId, {
    stars: Math.max(stars, existingProgress?.stars || 0),
    xpEarned: (existingProgress?.xpEarned || 0) + xpEarned,
    completedAt: existingProgress?.completedAt || new Date(),
    attempts: (existingProgress?.attempts || 0) + 1,
    accuracy,
    timeSpent,
  });

  const updatedChild = { ...child, xpPoints: newXp, dailyStreak: newStreak, currentLevel: newLevel };
  const awardedBadges = await checkAndAwardBadges(childId, updatedChild, previousXp, emit);
  const perfectBadge = await checkPerfectLesson(childId, updatedChild, stars, emit);
  if (perfectBadge) awardedBadges.push(perfectBadge);

  if (leveledUp) {
    const notification = await notificationRepo.create({
      userId: child.parentId,
      type: 'LEVEL_UP',
      title: `${child.name} leveled up!`,
      message: `${child.name} reached Level ${newLevel}! Keep up the great work!`,
      metadata: { childId, newLevel },
    });
    if (emit) emit(child.parentId, notification);
  }

  const notification = await notificationRepo.create({
    userId: child.parentId,
    type: 'ACHIEVEMENT',
    title: `${child.name} completed a lesson!`,
    message: `${child.name} just completed a lesson and earned ${xpEarned} XP (${stars} star${stars !== 1 ? 's' : ''})!`,
    metadata: { childId, lessonId, xpEarned, stars },
  });
  if (emit) emit(child.parentId, notification);

  return { stars, xpEarned, newXp, newLevel, leveledUp, newStreak, awardedBadges };
};

const evaluateDailyStreaks = async (emit) => {
  const children = await childRepo.findActiveChildrenForStreakCheck();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const startOfYesterday = new Date(yesterday.getFullYear(), yesterday.getMonth(), yesterday.getDate());

  for (const child of children) {
    if (!child.lastActiveDate) continue;
    const lastActive = new Date(child.lastActiveDate);
    const lastDay = new Date(lastActive.getFullYear(), lastActive.getMonth(), lastActive.getDate());

    if (lastDay < startOfYesterday) {
      await prisma.child.update({
        where: { id: child.id },
        data: { dailyStreak: 0 },
      });
    } else if (child.dailyStreak >= 3 && lastDay.getTime() === startOfYesterday.getTime()) {
      const notification = await notificationRepo.create({
        userId: child.parentId,
        type: 'STREAK_AT_RISK',
        title: `${child.name}'s streak is at risk!`,
        message: `${child.name} has a ${child.dailyStreak}-day streak — remind them to complete a lesson today!`,
        metadata: { childId: child.id, currentStreak: child.dailyStreak },
      });
      if (emit) emit(child.parentId, notification);
    }
  }
};

module.exports = { calculateStars, calculateLevel, updateStreak, processLessonCompletion, evaluateDailyStreaks };
