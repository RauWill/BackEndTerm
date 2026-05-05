const prisma = require('../config/database');

const findLogs = ({ skip, limit }) =>
  prisma.adminLog.findMany({
    orderBy: { createdAt: 'desc' },
    skip,
    take: limit,
  });

const countLogs = () => prisma.adminLog.count();

const getPlatformStats = async () => {
  const now = new Date();
  const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const startOfWeek = new Date(now);
  startOfWeek.setDate(now.getDate() - 7);

  const [
    totalParents,
    totalChildren,
    totalLessons,
    totalUnits,
    activeToday,
    lessonsThisWeek,
    completedLessons,
  ] = await Promise.all([
    prisma.user.count({ where: { role: 'PARENT' } }),
    prisma.child.count(),
    prisma.lesson.count({ where: { isPublished: true } }),
    prisma.unit.count({ where: { isPublished: true } }),
    prisma.child.count({ where: { lastActiveDate: { gte: startOfToday } } }),
    prisma.lessonProgress.count({ where: { completedAt: { gte: startOfWeek } } }),
    prisma.lessonProgress.count({ where: { completedAt: { not: null } } }),
  ]);

  const totalProgressEntries = await prisma.lessonProgress.count();
  const avgCompletionRate = totalProgressEntries > 0
    ? Math.round((completedLessons / totalProgressEntries) * 100)
    : 0;

  return {
    totalParents,
    totalChildren,
    totalLessons,
    totalUnits,
    activeToday,
    lessonsCompletedThisWeek: lessonsThisWeek,
    avgCompletionRate,
  };
};

module.exports = { findLogs, countLogs, getPlatformStats };
