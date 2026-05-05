const exerciseRepo = require('../repositories/exercise.repository');
const childRepo = require('../repositories/child.repository');

const getByLesson = (lessonId) => exerciseRepo.findByLesson(lessonId);

const create = (lessonId, data) => exerciseRepo.create({ ...data, lessonId, options: data.options || null });

const update = async (id, data) => {
  const exercise = await exerciseRepo.findById(id);
  if (!exercise) {
    const err = new Error('Exercise not found');
    err.statusCode = 404;
    throw err;
  }
  return exerciseRepo.update(id, { ...data, options: data.options || exercise.options });
};

const remove = async (id) => {
  const exercise = await exerciseRepo.findById(id);
  if (!exercise) {
    const err = new Error('Exercise not found');
    err.statusCode = 404;
    throw err;
  }
  return exerciseRepo.remove(id);
};

const submit = async (exerciseId, childId, parentId, { answer, timeTaken }) => {
  const child = await childRepo.findByIdAndParent(childId, parentId);
  if (!child) {
    const err = new Error('Child not found or access denied');
    err.statusCode = 403;
    throw err;
  }
  const exercise = await exerciseRepo.findById(exerciseId);
  if (!exercise) {
    const err = new Error('Exercise not found');
    err.statusCode = 404;
    throw err;
  }
  const isCorrect = exercise.answer.toLowerCase().trim() === answer.toLowerCase().trim();
  await exerciseRepo.saveResult({ childId, exerciseId, isCorrect, timeTaken });
  return { isCorrect, correctAnswer: isCorrect ? null : exercise.answer };
};

module.exports = { getByLesson, create, update, remove, submit };
