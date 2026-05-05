const prisma = require('../config/database');

const findByChildAndLesson = (childId, lessonId) =>
  prisma.lessonProgress.findUnique({ where: { childId_lessonId: { childId, lessonId } } });

const upsert = (childId, lessonId, data) =>
  prisma.lessonProgress.upsert({
    where: { childId_lessonId: { childId, lessonId } },
    update: data,
    create: { childId, lessonId, ...data },
  });

const findByChild = (childId, { skip, limit } = {}) =>
  prisma.lessonProgress.findMany({
    where: { childId, completedAt: { not: null } },
    include: {
      lesson: {
        include: { unit: { select: { id: true, title: true } } },
      },
    },
    orderBy: { completedAt: 'desc' },
    ...(skip !== undefined && { skip }),
    ...(limit !== undefined && { take: limit }),
  });

const countByChild = (childId) =>
  prisma.lessonProgress.count({ where: { childId, completedAt: { not: null } } });

const findWeeklyXp = (childId) => {
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
  return prisma.lessonProgress.findMany({
    where: { childId, completedAt: { gte: sevenDaysAgo } },
    select: { xpEarned: true, completedAt: true },
    orderBy: { completedAt: 'asc' },
  });
};

const getCompletedLessonIds = (childId) =>
  prisma.lessonProgress.findMany({
    where: { childId, completedAt: { not: null } },
    select: { lessonId: true },
  });

module.exports = {
  findByChildAndLesson, upsert, findByChild, countByChild, findWeeklyXp, getCompletedLessonIds,
};
