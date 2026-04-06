const recordService = require("../services/recordService");
const { success, paginated } = require("../utils/responseHelper");

const getRecords = async (req, res, next) => {
  try {
    const {
      page = 1,
      limit = 20,
      type,
      category,
      startDate,
      endDate,
      sortBy = "date",
      order = "desc",
    } = req.query;

    const result = await recordService.getRecords({
      page: Number(page),
      limit: Number(limit),
      type,
      category,
      startDate,
      endDate,
      sortBy,
      order,
    });

    paginated(res, result.records, result.pagination);
  } catch (error) {
    next(error);
  }
};

const getRecordById = async (req, res, next) => {
  try {
    const record = await recordService.getRecordById(req.params.id);
    success(res, record);
  } catch (error) {
    next(error);
  }
};

const createRecord = async (req, res, next) => {
  try {
    const record = await recordService.createRecord({
      ...req.body,
      createdBy: req.user._id,
    });
    success(res, record, "Record created successfully", 201);
  } catch (error) {
    next(error);
  }
};

const updateRecord = async (req, res, next) => {
  try {
    const record = await recordService.updateRecord(req.params.id, req.body);
    success(res, record, "Record updated successfully");
  } catch (error) {
    next(error);
  }
};

const deleteRecord = async (req, res, next) => {
  try {
    await recordService.deleteRecord(req.params.id);
    success(res, null, "Record deleted");
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getRecords,
  getRecordById,
  createRecord,
  updateRecord,
  deleteRecord,
};
