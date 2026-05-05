const prisma = require('../config/database');

const findAll = ({ skip, limit, unitId, type, difficulty, status, search }) => {
  const where = {};
  if (unitId) where.unitId = unitId;
  if (difficulty) where.difficulty = difficulty;
  if (status === 'published') where.isPublished = true;
  if (status === 'draft') where.isPublished = false;
  if (search) where.title = { contains: search, mode: 'insensitive' };
  if (type) where.exercises = { some: { type } };

  return prisma.lesson.findMany({
    where,
    include: {
      unit: { select: { id: true, title: true } },
      _count: { select: { exercises: true } },
    },
    orderBy: [{ unit: { order: 'asc' } }, { order: 'asc' }],
    skip,
    take: limit,
  });
};

const count = ({ unitId, type, difficulty, status, search }) => {
  const where = {};
  if (unitId) where.unitId = unitId;
  if (difficulty) where.difficulty = difficulty;
  if (status === 'published') where.isPublished = true;
  if (status === 'draft') where.isPublished = false;
  if (search) where.title = { contains: search, mode: 'insensitive' };
  if (type) where.exercises = { some: { type } };
  return prisma.lesson.count({ where });
};

const findById = (id) =>
  prisma.lesson.findUnique({
    where: { id },
    include: {
      unit: { select: { id: true, title: true } },
      exercises: { orderBy: { order: 'asc' } },
    },
  });

const findByUnit = (unitId, publishedOnly = true) =>
  prisma.lesson.findMany({
    where: { unitId, ...(publishedOnly && { isPublished: true }) },
    include: { _count: { select: { exercises: true } } },
    orderBy: { order: 'asc' },
  });

const create = (data) => prisma.lesson.create({ data });
const update = (id, data) => prisma.lesson.update({ where: { id }, data });
const remove = (id) => prisma.lesson.delete({ where: { id } });

module.exports = { findAll, count, findById, findByUnit, create, update, remove };
