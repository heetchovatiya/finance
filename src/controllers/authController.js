const authService = require("../services/authService");
const { success } = require("../utils/responseHelper");

const register = async (req, res, next) => {
  try {
    const result = await authService.register(req.body);
    success(res, result, "User registered successfully", 201);
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const result = await authService.login(req.body);
    success(res, result, "Login successful");
  } catch (error) {
    next(error);
  }
};

const getMe = async (req, res, next) => {
  try {
    const user = await authService.getMe(req.user._id);
    success(res, user);
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getMe };
