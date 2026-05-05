const express = require('express');
const router = express.Router({ mergeParams: true });
const ctrl = require('../controllers/exercise.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { requireAdmin, requireParent } = require('../middleware/rbac.middleware');
const { validate } = require('../middleware/validate.middleware');
const { logAdminAction } = require('../middleware/activityLog.middleware');
const v = require('../validators/exercise.validator');
const Joi = require('joi');

const submitSchema = Joi.object({
  childId: Joi.string().uuid().required(),
  answer: Joi.string().required(),
  timeTaken: Joi.number().integer().min(0).required(),
});

/**
 * @openapi
 * /lessons/{lessonId}/exercises:
 *   get:
 *     tags: [Exercises]
 *     summary: Get all exercises for a lesson
 *     parameters:
 *       - in: path
 *         name: lessonId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Exercise list }
 */
router.get('/', authenticate, ctrl.getByLesson);

/**
 * @openapi
 * /lessons/{lessonId}/exercises:
 *   post:
 *     tags: [Exercises]
 *     summary: Create an exercise in a lesson (Admin only)
 *     parameters:
 *       - in: path
 *         name: lessonId
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       201: { description: Created }
 */
router.post('/', authenticate, requireAdmin, validate(v.create), logAdminAction('CREATE', 'Exercise'), ctrl.create);

/**
 * @openapi
 * /exercises/{id}:
 *   put:
 *     tags: [Exercises]
 *     summary: Update an exercise (Admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Updated }
 */
router.put('/:id', authenticate, requireAdmin, validate(v.update), logAdminAction('UPDATE', 'Exercise'), ctrl.update);

/**
 * @openapi
 * /exercises/{id}:
 *   delete:
 *     tags: [Exercises]
 *     summary: Delete an exercise (Admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       204: { description: Deleted }
 */
router.delete('/:id', authenticate, requireAdmin, logAdminAction('DELETE', 'Exercise'), ctrl.remove);

/**
 * @openapi
 * /exercises/{id}/submit:
 *   post:
 *     tags: [Exercises]
 *     summary: Submit an exercise answer; records result and timing
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [childId, answer, timeTaken]
 *             properties:
 *               childId: { type: string }
 *               answer: { type: string }
 *               timeTaken: { type: integer }
 *     responses:
 *       200: { description: Result }
 */
router.post('/:id/submit', authenticate, requireParent, validate(submitSchema), ctrl.submit);

module.exports = router;
