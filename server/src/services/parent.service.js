const bcrypt = require('bcryptjs');
const userRepo = require('../repositories/user.repository');
const childRepo = require('../repositories/child.repository');

const BCRYPT_ROUNDS = parseInt(process.env.BCRYPT_ROUNDS || '12', 10);

const getProfile = async (id) => {
  const user = await userRepo.findById(id);
  if (!user) {
    const err = new Error('User not found');
    err.statusCode = 404;
    throw err;
  }
  return user;
};

const updateProfile = async (id, data) => {
  const updates = {};
  if (data.name) updates.name = data.name;
  if (data.audioEnabled !== undefined) updates.audioEnabled = data.audioEnabled;
  if (data.password && data.currentPassword) {
    const user = await userRepo.findByEmail((await userRepo.findById(id)).email);
    const fullUser = await userRepo.findByEmail(user.email);
    const valid = await bcrypt.compare(data.currentPassword, fullUser.password);
    if (!valid) {
      const err = new Error('Current password is incorrect');
      err.statusCode = 400;
      throw err;
    }
    updates.password = await bcrypt.hash(data.password, BCRYPT_ROUNDS);
  }
  if (data.isOnboarded !== undefined) updates.isOnboarded = data.isOnboarded;
  return userRepo.update(id, updates);
};

const getChildren = (parentId) => childRepo.findByParent(parentId);

module.exports = { getProfile, updateProfile, getChildren };
