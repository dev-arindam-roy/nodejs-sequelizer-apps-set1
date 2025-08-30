const Joi = require("joi");

const createUserSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(50)
    .required()
    .messages({
      "string.base": "Name must be a text",
      "string.empty": "Name cannot be empty",
      "string.min": "Name must be at least {#limit} characters",
      "string.max": "Name must be at most {#limit} characters",
      "any.required": "Name is required"
    }),

  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "Please enter a valid email",
      "any.required": "Email is required",
      "string.empty": "Email cannot be empty"
    })
});

const updateUserSchema = Joi.object({
  name: Joi.string()
    .min(2)
    .max(50)
    .optional()
    .empty("") // 👈 Treat empty string as undefined
    .allow(null, "") // 👈 allow empty & null
    .default(null)   // 👈 converts empty string to null
    .messages({
      "string.base": "Name must be a text",
      "string.empty": "Name cannot be empty",
      "string.min": "Name must be at least {#limit} characters",
      "string.max": "Name must be at most {#limit} characters"
    }),

  email: Joi.string()
    .email()
    .optional()
    .messages({
      "string.email": "Please enter a valid email",
      "string.empty": "Email cannot be empty"
    })
});

module.exports = { createUserSchema, updateUserSchema };
