const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/notification.controller');
const { authenticate } = require('../middleware/auth.middleware');

/**
 * @openapi
 * /notifications:
 *   get:
 *     tags: [Notifications]
 *     summary: Get notifications for the authenticated parent
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer }
 *       - in: query
 *         name: limit
 *         schema: { type: integer }
 *     responses:
 *       200: { description: Notification list with unread count }
 */
router.get('/', authenticate, ctrl.getAll);

/**
 * @openapi
 * /notifications/{id}:
 *   patch:
 *     tags: [Notifications]
 *     summary: Mark notification as read (use "all" to mark all)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: string }
 *     responses:
 *       204: { description: Marked as read }
 */
router.patch('/:id', authenticate, ctrl.markRead);

module.exports = router;
