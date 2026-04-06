const { z } = require("zod");

// --- Auth Schemas ---

const registerSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .min(2, "Name must be at least 2 characters"),
  email: z
    .string({ required_error: "Email is required" })
    .email("Invalid email format"),
  password: z
    .string({ required_error: "Password is required" })
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[a-zA-Z])(?=.*\d)/,
      "Password must contain at least one letter and one number"
    ),
  role: z.enum(["admin", "analyst", "viewer"]).optional(),
});

const loginSchema = z.object({
  email: z
    .string({ required_error: "Email is required" })
    .email("Invalid email format"),
  password: z.string({ required_error: "Password is required" }),
});

// --- Record Schemas ---

const createRecordSchema = z.object({
  amount: z
    .number({ required_error: "Amount is required", invalid_type_error: "Amount must be a number" })
    .positive("Amount must be a positive number"),
  type: z.enum(["income", "expense"], {
    required_error: "Type is required",
    invalid_type_error: "Type must be 'income' or 'expense'",
  }),
  category: z
    .string({ required_error: "Category is required" })
    .min(2, "Category must be at least 2 characters"),
  date: z.coerce.date().optional(),
  notes: z
    .string()
    .max(500, "Notes cannot exceed 500 characters")
    .optional(),
});

const updateRecordSchema = z.object({
  amount: z
    .number({ invalid_type_error: "Amount must be a number" })
    .positive("Amount must be a positive number")
    .optional(),
  type: z.enum(["income", "expense"]).optional(),
  category: z
    .string()
    .min(2, "Category must be at least 2 characters")
    .optional(),
  date: z.coerce.date().optional(),
  notes: z
    .string()
    .max(500, "Notes cannot exceed 500 characters")
    .optional(),
});

// --- User Schemas ---

const createUserSchema = z.object({
  name: z
    .string({ required_error: "Name is required" })
    .min(2, "Name must be at least 2 characters"),
  email: z
    .string({ required_error: "Email is required" })
    .email("Invalid email format"),
  password: z
    .string({ required_error: "Password is required" })
    .min(8, "Password must be at least 8 characters")
    .regex(
      /^(?=.*[a-zA-Z])(?=.*\d)/,
      "Password must contain at least one letter and one number"
    ),
  role: z.enum(["admin", "analyst", "viewer"], {
    required_error: "Role is required",
  }),
  status: z.enum(["active", "inactive"]).optional(),
});

const updateUserSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .optional(),
  role: z.enum(["admin", "analyst", "viewer"]).optional(),
  status: z.enum(["active", "inactive"]).optional(),
});

module.exports = {
  registerSchema,
  loginSchema,
  createRecordSchema,
  updateRecordSchema,
  createUserSchema,
  updateUserSchema,
};
