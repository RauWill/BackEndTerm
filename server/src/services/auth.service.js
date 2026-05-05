const bcrypt = require('bcryptjs');
const userRepo = require('../repositories/user.repository');
const { signAccessToken, signRefreshToken, verifyRefreshToken, getRefreshExpiryDate } = require('../utils/jwt.utils');

const BCRYPT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS || '12', 10);

const register = async ({ name, email, password }) => {
  const existing = await userRepo.findByEmail(email);
  if (existing) {
    const err = new Error('An account with this email already exists');
    err.statusCode = 409;
    throw err;
  }
  const hashedPassword = await bcrypt.hash(password, BCRYPT_ROUNDS);
  const user = await userRepo.create({ name, email, password: hashedPassword, role: 'PARENT' });
  return _issueTokens(user);
};

const login = async ({ email, password }) => {
  const user = await userRepo.findByEmail(email);
  if (!user) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) {
    const err = new Error('Invalid email or password');
    err.statusCode = 401;
    throw err;
  }
  return _issueTokens(user);
};

const refresh = async (token) => {
  let payload;
  try {
    payload = verifyRefreshToken(token);
  } catch {
    const err = new Error('Invalid or expired refresh token');
    err.statusCode = 401;
    throw err;
  }
  const stored = await userRepo.findRefreshToken(token);
  if (!stored || stored.expiresAt < new Date()) {
    const err = new Error('Refresh token revoked or expired');
    err.statusCode = 401;
    throw err;
  }
  await userRepo.deleteRefreshToken(token);
  return _issueTokens(stored.user);
};

const logout = async (token) => {
  if (token) await userRepo.deleteRefreshToken(token);
};

const _issueTokens = async (user) => {
  const tokenPayload = { id: user.id, email: user.email, role: user.role, name: user.name };
  const accessToken = signAccessToken(tokenPayload);
  const refreshToken = signRefreshToken({ id: user.id });
  await userRepo.saveRefreshToken(user.id, refreshToken, getRefreshExpiryDate());
  return {
    accessToken,
    refreshToken,
    user: {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      isOnboarded: user.isOnboarded,
      audioEnabled: user.audioEnabled,
    },
  };
};

module.exports = { register, login, refresh, logout };
