const parentService = require('../services/parent.service');
const { success } = require('../utils/response.utils');

const getProfile = async (req, res, next) => {
  try {
    const data = await parentService.getProfile(req.params.id);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

const updateProfile = async (req, res, next) => {
  try {
    if (req.params.id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }
    const data = await parentService.updateProfile(req.params.id, req.body);
    return success(res, { id: data.id, name: data.name, email: data.email, isOnboarded: data.isOnboarded, audioEnabled: data.audioEnabled });
  } catch (err) {
    next(err);
  }
};

const getChildren = async (req, res, next) => {
  try {
    if (req.params.id !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Forbidden' });
    }
    const data = await parentService.getChildren(req.params.id);
    return success(res, data);
  } catch (err) {
    next(err);
  }
};

module.exports = { getProfile, updateProfile, getChildren };
