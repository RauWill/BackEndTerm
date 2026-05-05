const prisma = require('../config/database');

const create = (data) =>
  prisma.notification.create({ data });

const findByUser = (userId, { skip, limit }) =>
  prisma.notification.findMany({
    where: { userId },
    orderBy: { createdAt: 'desc' },
    skip,
    take: limit,
  });

const countByUser = (userId) =>
  prisma.notification.count({ where: { userId } });

const countUnread = (userId) =>
  prisma.notification.count({ where: { userId, isRead: false } });

const markRead = (id, userId) =>
  prisma.notification.updateMany({
    where: { id, userId },
    data: { isRead: true },
  });

const markAllRead = (userId) =>
  prisma.notification.updateMany({
    where: { userId, isRead: false },
    data: { isRead: true },
  });

module.exports = { create, findByUser, countByUser, countUnread, markRead, markAllRead };
