const lessonRepo = require('../repositories/lesson.repository');
const exerciseRepo = require('../repositories/exercise.repository');
const progressRepo = require('../repositories/progress.repository');
const gamificationService = require('./gamification.service');
const childRepo = require('../repositories/child.repository');
const { parsePagination, buildPaginationMeta } = require('../utils/pagination.utils');

const getAll = async (query) => {
  const pagination = parsePagination(query);
  const filters = {
    unitId: query.unitId,
    type: query.type,
    difficulty: query.difficulty,
    status: query.status,
    search: query.search,
  };
  const [lessons, total] = await Promise.all([
    lessonRepo.findAll({ ...pagination, ...filters }),
    lessonRepo.count(filters),
  ]);
  return { lessons, pagination: buildPaginationMeta(total, pagination.page, pagination.limit) };
};

const getById = (id) => lessonRepo.findById(id);

const create = (data) => lessonRepo.create(data);

const update = async (id, data) => {
  const lesson = await lessonRepo.findById(id);
  if (!lesson) {
    const err = new Error('Lesson not found');
    err.statusCode = 404;
    throw err;
  }
  return lessonRepo.update(id, data);
};

const remove = async (id) => {
  const lesson = await lessonRepo.findById(id);
  if (!lesson) {
    const err = new Error('Lesson not found');
    err.statusCode = 404;
    throw err;
  }
  return lessonRepo.remove(id);
};

const complete = async (lessonId, childId, parentId, body, emit) => {
  const child = await childRepo.findByIdAndParent(childId, parentId);
  if (!child) {
    const err = new Error('Child not found or access denied');
    err.statusCode = 403;
    throw err;
  }
  const lesson = await lessonRepo.findById(lessonId);
  if (!lesson || !lesson.isPublished) {
    const err = new Error('Lesson not found');
    err.statusCode = 404;
    throw err;
  }
  const { accuracy, timeSpent } = body;
  const exerciseCount = lesson.exercises.length || 1;
  return gamificationService.processLessonCompletion(childId, lessonId, { accuracy, timeSpent, exerciseCount }, emit);
};

module.exports = { getAll, getById, create, update, remove, complete };
