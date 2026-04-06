const FinancialRecord = require("../models/FinancialRecord");
const AppError = require("../utils/AppError");

/**
 * Get paginated and filtered records
 */
const getRecords = async ({
  page = 1,
  limit = 20,
  type,
  category,
  startDate,
  endDate,
  sortBy = "date",
  order = "desc",
}) => {
  const query = { isDeleted: false };

  if (type) query.type = type;
  if (category) query.category = category;

  if (startDate || endDate) {
    query.date = {};
    if (startDate) query.date.$gte = new Date(startDate);
    if (endDate) query.date.$lte = new Date(endDate);
  }

  const sortOrder = order === "asc" ? 1 : -1;
  const sortOptions = { [sortBy]: sortOrder };

  const skip = (page - 1) * limit;
  const total = await FinancialRecord.countDocuments(query);
  const records = await FinancialRecord.find(query)
    .populate("createdBy", "name email")
    .sort(sortOptions)
    .skip(skip)
    .limit(limit);

  return {
    records,
    pagination: {
      page: Number(page),
      limit: Number(limit),
      total,
      pages: Math.ceil(total / limit),
    },
  };
};

/**
 * Get single record by ID
 */
const getRecordById = async (id) => {
  const record = await FinancialRecord.findOne({
    _id: id,
    isDeleted: false,
  }).populate("createdBy", "name email");

  if (!record) {
    throw new AppError("Record not found", 404);
  }

  return record;
};

/**
 * Create a new record
 */
const createRecord = async ({ amount, type, category, date, notes, createdBy }) => {
  const record = await FinancialRecord.create({
    amount,
    type,
    category,
    date: date || Date.now(),
    notes,
    createdBy,
  });

  return record.populate("createdBy", "name email");
};

/**
 * Update record by ID
 */
const updateRecord = async (id, updateData) => {
  const record = await FinancialRecord.findOneAndUpdate(
    { _id: id, isDeleted: false },
    updateData,
    { new: true, runValidators: true }
  ).populate("createdBy", "name email");

  if (!record) {
    throw new AppError("Record not found", 404);
  }

  return record;
};

/**
 * Soft delete record by ID
 */
const deleteRecord = async (id) => {
  const record = await FinancialRecord.findOneAndUpdate(
    { _id: id, isDeleted: false },
    { isDeleted: true },
    { new: true }
  );

  if (!record) {
    throw new AppError("Record not found", 404);
  }

  return record;
};

module.exports = {
  getRecords,
  getRecordById,
  createRecord,
  updateRecord,
  deleteRecord,
};
