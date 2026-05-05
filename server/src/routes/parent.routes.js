const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/parent.controller');
const { authenticate } = require('../middleware/auth.middleware');
const { requireParent } = require('../middleware/rbac.middleware');

/**
 * @openapi
 * /parents/{id}:
 *   get:
 *     tags: [Parents]
 *     summary: Get parent profile
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: Parent profile }
 *       404: { description: Not found }
 */
router.get('/:id', authenticate, requireParent, ctrl.getProfile);

/**
 * @openapi
 * /parents/{id}:
 *   put:
 *     tags: [Parents]
 *     summary: Update parent profile
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     requestBody:
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string }
 *               audioEnabled: { type: boolean }
 *               currentPassword: { type: string }
 *               password: { type: string }
 *               isOnboarded: { type: boolean }
 *     responses:
 *       200: { description: Updated }
 */
router.put('/:id', authenticate, requireParent, ctrl.updateProfile);

/**
 * @openapi
 * /parents/{id}/children:
 *   get:
 *     tags: [Parents]
 *     summary: Get all child profiles for a parent
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       200: { description: List of children }
 */
router.get('/:id/children', authenticate, requireParent, ctrl.getChildren);

module.exports = router;
