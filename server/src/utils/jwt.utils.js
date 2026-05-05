const jwt = require('jsonwebtoken');

const signAccessToken = (payload) =>
  jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '15m',
  });

const signRefreshToken = (payload) =>
  jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
    expiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  });

const verifyAccessToken = (token) =>
  jwt.verify(token, process.env.JWT_SECRET);

const verifyRefreshToken = (token) =>
  jwt.verify(token, process.env.JWT_REFRESH_SECRET);

const getRefreshExpiryDate = () => {
  const days = parseInt(process.env.JWT_REFRESH_EXPIRES_IN || '7', 10);
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

module.exports = { signAccessToken, signRefreshToken, verifyAccessToken, verifyRefreshToken, getRefreshExpiryDate };
