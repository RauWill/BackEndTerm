const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/lesson.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { requireAdmin, requireParent } = require('../middleware/rbac.middleware');
const { validate } = require('../middleware/validate.middleware');
const { logAdminAction } = require('../middleware/activityLog.middleware');
const v = require('../validators/lesson.validator');
const Joi = require('joi');

const completeSchema = Joi.object({
  childId: Joi.string().uuid().required(),
  accuracy: Joi.number().min(0).max(1).required(),
  timeSpent: Joi.number().integer().min(0).required(),
});

/**
 * @openapi
 * /lessons:
 *   get:
 *     tags: [Lessons]
 *     summary: Get lessons with filtering and pagination
 *     parameters:
 *       - in: query
 *         name: unitId
 *         schema: { type: string }
 *       - in: query
 *         name: type
 *         schema: { type: string, enum: [PHONICS, HANDWRITING, SIGHT_WORDS, VOCABULARY] }
 *       - in: query
 *         name: difficulty
 *         schema: { type: string, enum: [EASY, MEDIUM, HARD] }
 *       - in: query
 *         name: status
 *         schema: { type: string, enum: [published, draft] }
 *       - in: query
 *         name: search
 *         schema: { type: string }
 *     responses:
 *       200: { description: Paginated lesson list }
 */
router.get('/', authenticate, ctrl.getAll);

/**
 * @openapi
 * /lessons/{id}:
 *   get:
 *     tags: [Lessons]
 *     summary: Get lesson detail with exercises
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Lesson detail }
 */
router.get('/:id', authenticate, ctrl.getById);

/**
 * @openapi
 * /lessons:
 *   post:
 *     tags: [Lessons]
 *     summary: Create a lesson (Admin only)
 *     responses:
 *       201: { description: Created }
 */
router.post('/', authenticate, requireAdmin, validate(v.create), logAdminAction('CREATE', 'Lesson'), ctrl.create);

/**
 * @openapi
 * /lessons/{id}:
 *   put:
 *     tags: [Lessons]
 *     summary: Update a lesson (Admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Updated }
 */
router.put('/:id', authenticate, requireAdmin, validate(v.update), logAdminAction('UPDATE', 'Lesson'), ctrl.update);

/**
 * @openapi
 * /lessons/{id}:
 *   delete:
 *     tags: [Lessons]
 *     summary: Delete a lesson (Admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       204: { description: Deleted }
 */
router.delete('/:id', authenticate, requireAdmin, logAdminAction('DELETE', 'Lesson'), ctrl.remove);

/**
 * @openapi
 * /lessons/{id}/complete:
 *   post:
 *     tags: [Lessons]
 *     summary: Record lesson completion; calculates XP and badges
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
 *             required: [childId, accuracy, timeSpent]
 *             properties:
 *               childId: { type: string }
 *               accuracy: { type: number, minimum: 0, maximum: 1 }
 *               timeSpent: { type: integer }
 *     responses:
 *       200: { description: Completion result with XP and badges }
 */
router.post('/:id/complete', authenticate, requireParent, validate(completeSchema), ctrl.complete);

module.exports = router;
