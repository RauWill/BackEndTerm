const prisma = require('../config/database');

const logAdminAction = (action, resource) => async (req, res, next) => {
  const originalJson = res.json.bind(res);
  const before = req._before || null;

  res.json = function (body) {
    if (req.user?.role === 'ADMIN' && res.statusCode < 400) {
      prisma.adminLog.create({
        data: {
          adminId: req.user.id,
          adminName: req.user.name,
          action,
          resource,
          resourceId: req.params.id || body?.data?.id || null,
          before,
          after: body?.data || null,
        },
      }).catch(() => {});
    }
    return originalJson(body);
  };
  next();
};

module.exports = { logAdminAction };
