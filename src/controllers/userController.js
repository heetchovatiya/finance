const userService = require("../services/userService");
const { success, paginated } = require("../utils/responseHelper");

const getUsers = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, status } = req.query;
    const result = await userService.getUsers({
      page: Number(page),
      limit: Number(limit),
      status,
    });
    paginated(res, result.users, result.pagination);
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const user = await userService.getUserById(req.params.id);
    success(res, user);
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const user = await userService.createUser(req.body);
    success(res, user, "User created successfully", 201);
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const user = await userService.updateUser(req.params.id, req.body);
    success(res, user, "User updated successfully");
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    await userService.deleteUser(req.params.id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = { getUsers, getUserById, createUser, updateUser, deleteUser };
