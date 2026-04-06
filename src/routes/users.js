const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");
const auth = require("../middleware/auth");
const { requireRole } = require("../middleware/rbac");
const validate = require("../middleware/validate");
const { createUserSchema, updateUserSchema } = require("../schemas");

// All user management routes require admin role
router.use(auth, requireRole("admin"));

router.get("/", userController.getUsers);
router.post("/", validate(createUserSchema), userController.createUser);
router.get("/:id", userController.getUserById);
router.put("/:id", validate(updateUserSchema), userController.updateUser);
router.delete("/:id", userController.deleteUser);

module.exports = router;
