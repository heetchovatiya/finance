/**
 * Send a success response
 */
const success = (res, data, message = null, statusCode = 200) => {
  const response = { success: true, data };
  if (message) response.message = message;
  return res.status(statusCode).json(response);
};

/**
 * Send a paginated success response
 */
const paginated = (res, data, pagination) => {
  return res.status(200).json({
    success: true,
    data,
    pagination,
  });
};

/**
 * Send an error response
 */
const error = (res, message, statusCode = 500, details = null) => {
  const response = { success: false, error: message };
  if (details) response.details = details;
  return res.status(statusCode).json(response);
};

module.exports = { success, paginated, error };
