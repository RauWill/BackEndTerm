const prisma = require('../config/database');

const findById = (id) =>
  prisma.child.findUnique({
    where: { id },
    include: { badges: { include: { badge: true } } },
  });

const findByIdAndParent = (id, parentId) =>
  prisma.child.findFirst({ where: { id, parentId } });

const findByParent = (parentId) =>
  prisma.child.findMany({
    where: { parentId },
    include: { badges: { include: { badge: true } } },
    orderBy: { createdAt: 'asc' },
  });

const create = (data) =>
  prisma.child.create({ data });

const update = (id, data) =>
  prisma.child.update({ where: { id }, data });

const remove = (id) =>
  prisma.child.delete({ where: { id } });

const addXp = (id, xp) =>
  prisma.child.update({
    where: { id },
    data: { xpPoints: { increment: xp } },
  });

const findActiveChildrenForStreakCheck = () =>
  prisma.child.findMany({
    where: { dailyStreak: { gt: 0 } },
    select: { id: true, dailyStreak: true, lastActiveDate: true, parentId: true, name: true },
  });

const findByAgeGroup = (minAge, maxAge) =>
  prisma.child.findMany({
    where: { age: { gte: minAge, lte: maxAge } },
    select: { id: true, name: true, xpPoints: true, avatar: true, age: true },
    orderBy: { xpPoints: 'desc' },
    take: 20,
  });

module.exports = {
  findById, findByIdAndParent, findByParent, create, update, remove,
  addXp, findActiveChildrenForStreakCheck, findByAgeGroup,
};
