const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/child.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { requireParent } = require('../middleware/rbac.middleware');
const { validate } = require('../middleware/validate.middleware');
const v = require('../validators/child.validator');

/**
 * @openapi
 * /children:
 *   post:
 *     tags: [Children]
 *     summary: Create a child profile
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, age]
 *             properties:
 *               name: { type: string }
 *               age: { type: integer, minimum: 3, maximum: 8 }
 *               avatar: { type: string }
 *     responses:
 *       201: { description: Child created }
 */
router.post('/', authenticate, requireParent, validate(v.create), ctrl.create);

/**
 * @openapi
 * /children/{id}:
 *   get:
 *     tags: [Children]
 *     summary: Get a child by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Child profile }
 *       404: { description: Not found }
 */
router.get('/:id', authenticate, requireParent, ctrl.getById);

/**
 * @openapi
 * /children/{id}:
 *   put:
 *     tags: [Children]
 *     summary: Update a child profile
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Updated }
 */
router.put('/:id', authenticate, requireParent, validate(v.update), ctrl.update);

/**
 * @openapi
 * /children/{id}:
 *   delete:
 *     tags: [Children]
 *     summary: Delete a child profile
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       204: { description: Deleted }
 */
router.delete('/:id', authenticate, requireParent, ctrl.remove);

/**
 * @openapi
 * /children/{id}/progress:
 *   get:
 *     tags: [Children]
 *     summary: Get full learning history for a child
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Progress data }
 */
router.get('/:id/progress', authenticate, requireParent, ctrl.getProgress);

/**
 * @openapi
 * /children/{id}/badges:
 *   get:
 *     tags: [Children]
 *     summary: Get earned and locked badges for a child
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Badges data }
 */
router.get('/:id/badges', authenticate, requireParent, ctrl.getBadges);

module.exports = router;
