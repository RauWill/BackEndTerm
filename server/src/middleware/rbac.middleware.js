const { error } = require('../utils/response.utils');

const requireRole = (...roles) => (req, res, next) => {
  if (!req.user) return error(res, 'Authentication required', 401);
  if (!roles.includes(req.user.role)) {
    return error(res, 'Insufficient permissions', 403);
  }
  next();
};

const requireAdmin = requireRole('ADMIN');
const requireParent = requireRole('PARENT');

module.exports = { requireRole, requireAdmin, requireParent };
