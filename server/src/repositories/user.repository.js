const prisma = require('../config/database');

const findByEmail = (email) =>
  prisma.user.findUnique({ where: { email } });

const findById = (id) =>
  prisma.user.findUnique({
    where: { id },
    select: { id: true, email: true, name: true, role: true, isOnboarded: true, audioEnabled: true, createdAt: true },
  });

const create = (data) =>
  prisma.user.create({ data });

const update = (id, data) =>
  prisma.user.update({ where: { id }, data });

const findAll = ({ skip, limit, search }) =>
  prisma.user.findMany({
    where: {
      role: 'PARENT',
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
        ],
      }),
    },
    select: { id: true, email: true, name: true, isOnboarded: true, createdAt: true, _count: { select: { children: true } } },
    skip,
    take: limit,
    orderBy: { createdAt: 'desc' },
  });

const countAll = (search) =>
  prisma.user.count({
    where: {
      role: 'PARENT',
      ...(search && {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
        ],
      }),
    },
  });

const saveRefreshToken = (userId, token, expiresAt) =>
  prisma.refreshToken.create({ data: { userId, token, expiresAt } });

const findRefreshToken = (token) =>
  prisma.refreshToken.findUnique({ where: { token }, include: { user: true } });

const deleteRefreshToken = (token) =>
  prisma.refreshToken.deleteMany({ where: { token } });

const deleteAllRefreshTokens = (userId) =>
  prisma.refreshToken.deleteMany({ where: { userId } });

module.exports = {
  findByEmail, findById, create, update, findAll, countAll,
  saveRefreshToken, findRefreshToken, deleteRefreshToken, deleteAllRefreshTokens,
};
