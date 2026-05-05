const success = (res, data, statusCode = 200) =>
  res.status(statusCode).json({ success: true, data });

const created = (res, data) =>
  res.status(201).json({ success: true, data });

const noContent = (res) =>
  res.status(204).send();

const error = (res, message, statusCode = 500, details = null) => {
  const body = { success: false, message };
  if (details) body.details = details;
  return res.status(statusCode).json(body);
};

const paginated = (res, data, pagination) =>
  res.status(200).json({ success: true, data, pagination });

module.exports = { success, created, noContent, error, paginated };
