const prisma = require('../config/database');

const findAll = () =>
  prisma.badge.findMany({ orderBy: { name: 'asc' } });

const findByCondition = (condition) =>
  prisma.badge.findFirst({ where: { condition } });

const findChildBadges = (childId) =>
  prisma.childBadge.findMany({
    where: { childId },
    include: { badge: true },
    orderBy: { earnedAt: 'desc' },
  });

const hasChildBadge = (childId, badgeId) =>
  prisma.childBadge.findUnique({
    where: { childId_badgeId: { childId, badgeId } },
  });

const awardBadge = (childId, badgeId) =>
  prisma.childBadge.create({ data: { childId, badgeId } });

module.exports = { findAll, findByCondition, findChildBadges, hasChildBadge, awardBadge };
