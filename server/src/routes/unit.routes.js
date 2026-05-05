const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/unit.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { requireAdmin } = require('../middleware/rbac.middleware');
const { validate } = require('../middleware/validate.middleware');
const { logAdminAction } = require('../middleware/activityLog.middleware');
const v = require('../validators/unit.validator');

/**
 * @openapi
 * /units:
 *   get:
 *     tags: [Curriculum]
 *     summary: Get all units (published only for parents; all for admins)
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *     responses:
 *       200: { description: List of units }
 */
router.get('/', authenticate, ctrl.getAll);

/**
 * @openapi
 * /units/{id}:
 *   get:
 *     tags: [Curriculum]
 *     summary: Get a unit with its lessons
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Unit detail }
 */
router.get('/:id', authenticate, ctrl.getById);

/**
 * @openapi
 * /units:
 *   post:
 *     tags: [Curriculum]
 *     summary: Create a unit (Admin only)
 *     responses:
 *       201: { description: Created }
 */
router.post('/', authenticate, requireAdmin, validate(v.create), logAdminAction('CREATE', 'Unit'), ctrl.create);

/**
 * @openapi
 * /units/{id}:
 *   put:
 *     tags: [Curriculum]
 *     summary: Update a unit (Admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Updated }
 */
router.put('/:id', authenticate, requireAdmin, validate(v.update), logAdminAction('UPDATE', 'Unit'), ctrl.update);

/**
 * @openapi
 * /units/{id}:
 *   delete:
 *     tags: [Curriculum]
 *     summary: Delete a unit (Admin only)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       204: { description: Deleted }
 */
router.delete('/:id', authenticate, requireAdmin, logAdminAction('DELETE', 'Unit'), ctrl.remove);

module.exports = router;
