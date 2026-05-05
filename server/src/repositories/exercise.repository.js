const prisma = require('../config/database');

const findByLesson = (lessonId) =>
  prisma.exercise.findMany({
    where: { lessonId },
    orderBy: { order: 'asc' },
  });

const findById = (id) =>
  prisma.exercise.findUnique({ where: { id } });

const create = (data) => prisma.exercise.create({ data });
const update = (id, data) => prisma.exercise.update({ where: { id }, data });
const remove = (id) => prisma.exercise.delete({ where: { id } });

const saveResult = (data) =>
  prisma.exerciseResult.create({ data });

module.exports = { findByLesson, findById, create, update, remove, saveResult };
