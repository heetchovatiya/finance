const express = require("express");
const router = express.Router();
const recordController = require("../controllers/recordController");
const auth = require("../middleware/auth");
const { requireRole } = require("../middleware/rbac");
const validate = require("../middleware/validate");
const { createRecordSchema, updateRecordSchema } = require("../schemas");

// All routes require authentication
router.use(auth);

router.get(
  "/",
  requireRole("admin", "analyst", "viewer"),
  recordController.getRecords
);

router.post(
  "/",
  requireRole("admin"),
  validate(createRecordSchema),
  recordController.createRecord
);

router.get(
  "/:id",
  requireRole("admin", "analyst", "viewer"),
  recordController.getRecordById
);

router.put(
  "/:id",
  requireRole("admin"),
  validate(updateRecordSchema),
  recordController.updateRecord
);

router.delete(
  "/:id",
  requireRole("admin"),
  recordController.deleteRecord
);

module.exports = router;
