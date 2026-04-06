const express = require("express");
const router = express.Router();
const dashboardController = require("../controllers/dashboardController");
const auth = require("../middleware/auth");
const { requireRole } = require("../middleware/rbac");

// All dashboard routes require authentication and any role
router.use(auth, requireRole("admin", "analyst", "viewer"));

router.get("/summary", dashboardController.getSummary);
router.get("/category-breakdown", dashboardController.getCategoryBreakdown);
router.get("/trends", dashboardController.getTrends);
router.get("/recent-activity", dashboardController.getRecentActivity);

module.exports = router;
