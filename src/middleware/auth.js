const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");

const auth = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new AppError("Access denied. No token provided.", 401);
    }

    const token = authHeader.split(" ")[1];

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id);

    if (!user) {
      throw new AppError("User not found. Token is invalid.", 401);
    }

    if (user.status !== "active") {
      throw new AppError("Account is inactive. Contact an administrator.", 403);
    }

    req.user = user;
    next();
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }
    if (error.name === "JsonWebTokenError") {
      return next(new AppError("Invalid token.", 401));
    }
    if (error.name === "TokenExpiredError") {
      return next(new AppError("Token has expired.", 401));
    }
    next(error);
  }
};

module.exports = auth;
