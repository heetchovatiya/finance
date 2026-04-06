const FinancialRecord = require("../models/FinancialRecord");

/**
 * Get financial summary with aggregation
 */
const getSummary = async ({ startDate, endDate }) => {
  const matchStage = { isDeleted: false };

  if (startDate || endDate) {
    matchStage.date = {};
    if (startDate) matchStage.date.$gte = new Date(startDate);
    if (endDate) matchStage.date.$lte = new Date(endDate);
  }

  const result = await FinancialRecord.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: "$type",
        total: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
  ]);

  let totalIncome = 0;
  let totalExpenses = 0;
  let recordCount = 0;

  result.forEach((item) => {
    if (item._id === "income") {
      totalIncome = item.total;
    } else if (item._id === "expense") {
      totalExpenses = item.total;
    }
    recordCount += item.count;
  });

  return {
    totalIncome,
    totalExpenses,
    netBalance: totalIncome - totalExpenses,
    recordCount,
    period: {
      from: startDate || null,
      to: endDate || null,
    },
  };
};

/**
 * Get breakdown by category
 */
const getCategoryBreakdown = async ({ startDate, endDate }) => {
  const matchStage = { isDeleted: false };

  if (startDate || endDate) {
    matchStage.date = {};
    if (startDate) matchStage.date.$gte = new Date(startDate);
    if (endDate) matchStage.date.$lte = new Date(endDate);
  }

  const result = await FinancialRecord.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: { type: "$type", category: "$category" },
        total: { $sum: "$amount" },
        count: { $sum: 1 },
      },
    },
    { $sort: { total: -1 } },
  ]);

  const income = [];
  const expense = [];

  result.forEach((item) => {
    const entry = {
      category: item._id.category,
      total: item.total,
      count: item.count,
    };

    if (item._id.type === "income") {
      income.push(entry);
    } else {
      expense.push(entry);
    }
  });

  return { income, expense };
};

/**
 * Get monthly trends
 */
const getTrends = async ({ year }) => {
  const matchStage = { isDeleted: false };

  if (year) {
    matchStage.date = {
      $gte: new Date(`${year}-01-01`),
      $lte: new Date(`${year}-12-31T23:59:59.999Z`),
    };
  }

  const result = await FinancialRecord.aggregate([
    { $match: matchStage },
    {
      $group: {
        _id: {
          year: { $year: "$date" },
          month: { $month: "$date" },
          type: "$type",
        },
        total: { $sum: "$amount" },
      },
    },
    {
      $group: {
        _id: { year: "$_id.year", month: "$_id.month" },
        items: {
          $push: { type: "$_id.type", total: "$total" },
        },
      },
    },
    { $sort: { "_id.year": 1, "_id.month": 1 } },
  ]);

  const monthly = result.map((item) => {
    let income = 0;
    let expenses = 0;

    item.items.forEach((i) => {
      if (i.type === "income") income = i.total;
      if (i.type === "expense") expenses = i.total;
    });

    return {
      year: item._id.year,
      month: item._id.month,
      income,
      expenses,
      net: income - expenses,
    };
  });

  return { monthly };
};

/**
 * Get recent activity
 */
const getRecentActivity = async ({ limit = 10 }) => {
  const maxLimit = Math.min(Number(limit), 50);

  const records = await FinancialRecord.find({ isDeleted: false })
    .populate("createdBy", "name email")
    .sort({ createdAt: -1 })
    .limit(maxLimit);

  return records;
};

module.exports = {
  getSummary,
  getCategoryBreakdown,
  getTrends,
  getRecentActivity,
};
