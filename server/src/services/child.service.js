const childRepo = require('../repositories/child.repository');
const progressRepo = require('../repositories/progress.repository');
const badgeRepo = require('../repositories/badge.repository');
const lessonRepo = require('../repositories/lesson.repository');
const unitRepo = require('../repositories/unit.repository');

const _assertOwnership = async (id, parentId) => {
  const child = await childRepo.findByIdAndParent(id, parentId);
  if (!child) {
    const err = new Error('Child not found or access denied');
    err.statusCode = 404;
    throw err;
  }
  return child;
};

const create = async (parentId, data) => {
  const children = await childRepo.findByParent(parentId);
  if (children.length >= 5) {
    const err = new Error('Maximum of 5 child profiles allowed');
    err.statusCode = 400;
    throw err;
  }
  return childRepo.create({ ...data, parentId });
};

const getById = async (id, parentId) => {
  await _assertOwnership(id, parentId);
  return childRepo.findById(id);
};

const update = async (id, parentId, data) => {
  await _assertOwnership(id, parentId);
  return childRepo.update(id, data);
};

const remove = async (id, parentId) => {
  await _assertOwnership(id, parentId);
  return childRepo.remove(id);
};

const getProgress = async (childId, parentId, pagination) => {
  await _assertOwnership(childId, parentId);
  const child = await childRepo.findById(childId);
  const [history, total, weeklyXp] = await Promise.all([
    progressRepo.findByChild(childId, pagination),
    progressRepo.countByChild(childId),
    progressRepo.findWeeklyXp(childId),
  ]);

  const units = await unitRepo.findAll({ isPublished: true });
  const completedIds = new Set((await progressRepo.getCompletedLessonIds(childId)).map(p => p.lessonId));
  const totalLessons = await lessonRepo.count({ status: 'published' });

  return {
    child: {
      id: child.id,
      name: child.name,
      avatar: child.avatar,
      age: child.age,
      xpPoints: child.xpPoints,
      dailyStreak: child.dailyStreak,
      currentLevel: child.currentLevel,
    },
    overallProgress: totalLessons > 0 ? Math.round((completedIds.size / totalLessons) * 100) : 0,
    weeklyXp,
    history,
    pagination: { total, page: pagination.page, limit: pagination.limit, totalPages: Math.ceil(total / pagination.limit) },
  };
};

const getBadges = async (childId, parentId) => {
  await _assertOwnership(childId, parentId);
  const [earned, all] = await Promise.all([
    badgeRepo.findChildBadges(childId),
    badgeRepo.findAll(),
  ]);
  const earnedIds = new Set(earned.map(cb => cb.badgeId));
  return {
    earned: earned.map(cb => ({ ...cb.badge, earnedAt: cb.earnedAt })),
    locked: all.filter(b => !earnedIds.has(b.id)),
  };
};

module.exports = { create, getById, update, remove, getProgress, getBadges };
