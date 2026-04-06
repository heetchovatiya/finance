const AppError = require("../utils/AppError");

/**
 * Role-based access control middleware
 * @param  {...string} roles - Allowed roles
 */
const requireRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new AppError("Authentication required.", 401));
    }

    if (req.user.status !== "active") {
      return next(
        new AppError("Account is inactive. Contact an administrator.", 403)
      );
    }

    if (!roles.includes(req.user.role)) {
      return next(
        new AppError("Forbidden. You do not have permission to access this resource.", 403)
      );
    }

    next();
  };
};

module.exports = { requireRole };
