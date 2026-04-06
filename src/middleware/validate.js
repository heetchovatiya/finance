/**
 * Zod validation middleware factory
 * @param {import("zod").ZodSchema} schema - Zod schema to validate against
 */
const validate = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const details = result.error.errors.map((err) => ({
        field: err.path.join("."),
        message: err.message,
      }));

      return res.status(422).json({
        success: false,
        error: "Validation failed",
        details,
      });
    }

    // Replace body with parsed (coerced) data
    req.body = result.data;
    next();
  };
};

module.exports = validate;
