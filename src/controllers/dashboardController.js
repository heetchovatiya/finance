const dashboardService = require("../services/dashboardService");
const { success } = require("../utils/responseHelper");

const getSummary = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const summary = await dashboardService.getSummary({ startDate, endDate });
    success(res, summary);
  } catch (error) {
    next(error);
  }
};

const getCategoryBreakdown = async (req, res, next) => {
  try {
    const { startDate, endDate } = req.query;
    const breakdown = await dashboardService.getCategoryBreakdown({
      startDate,
      endDate,
    });
    success(res, breakdown);
  } catch (error) {
    next(error);
  }
};

const getTrends = async (req, res, next) => {
  try {
    const { year } = req.query;
    const trends = await dashboardService.getTrends({ year });
    success(res, trends);
  } catch (error) {
    next(error);
  }
};

const getRecentActivity = async (req, res, next) => {
  try {
    const { limit = 10 } = req.query;
    const records = await dashboardService.getRecentActivity({
      limit: Number(limit),
    });
    success(res, records);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getSummary,
  getCategoryBreakdown,
  getTrends,
  getRecentActivity,
};
