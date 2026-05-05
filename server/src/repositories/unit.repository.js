const prisma = require('../config/database');

const findAll = ({ skip, limit, isPublished }) =>
  prisma.unit.findMany({
    where: { ...(isPublished !== undefined && { isPublished }) },
    include: {
      lessons: {
        where: { isPublished: true },
        orderBy: { order: 'asc' },
        include: { _count: { select: { exercises: true } } },
      },
      _count: { select: { lessons: true } },
    },
    orderBy: { order: 'asc' },
    skip,
    take: limit,
  });

const count = (isPublished) =>
  prisma.unit.count({
    where: { ...(isPublished !== undefined && { isPublished }) },
  });

const findById = (id) =>
  prisma.unit.findUnique({
    where: { id },
    include: {
      lessons: {
        where: { isPublished: true },
        orderBy: { order: 'asc' },
        include: { _count: { select: { exercises: true } } },
      },
    },
  });

const findByIdAdmin = (id) =>
  prisma.unit.findUnique({
    where: { id },
    include: {
      lessons: {
        orderBy: { order: 'asc' },
        include: { exercises: { orderBy: { order: 'asc' } } },
      },
    },
  });

const create = (data) => prisma.unit.create({ data });
const update = (id, data) => prisma.unit.update({ where: { id }, data });
const remove = (id) => prisma.unit.delete({ where: { id } });

module.exports = { findAll, count, findById, findByIdAdmin, create, update, remove };
