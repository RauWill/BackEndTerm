const { error } = require('../utils/response.utils');

const validate = (schema, source = 'body') => (req, res, next) => {
  const { error: validationError, value } = schema.validate(req[source], {
    abortEarly: false,
    stripUnknown: true,
  });
  if (validationError) {
    const details = validationError.details.reduce((acc, d) => {
      acc[d.path.join('.')] = d.message.replace(/"/g, '');
      return acc;
    }, {});
    return error(res, 'Validation failed', 422, details);
  }
  req[source] = value;
  next();
};

module.exports = { validate };
