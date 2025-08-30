// src/validations/productValidation.js
const Joi = require('joi');

const createProductSchema = Joi.object({
  name: Joi.string().min(2).max(150).required().messages({
    'string.base': 'Name must be a text',
    'string.empty': 'Name cannot be empty',
    'string.min': 'Name must be at least {#limit} characters',
    'string.max': 'Name must be at most {#limit} characters',
    'any.required': 'Name is required'
  }),
  description: Joi.string().allow('', null).optional(),
  price: Joi.number().precision(2).min(0).required().messages({
    'number.base': 'Price must be a number',
    'number.min': 'Price must be at least {#limit}',
    'any.required': 'Price is required'
  }),
  stock: Joi.number().integer().min(0).optional().messages({
    'number.base': 'Stock must be a number',
    'number.integer': 'Stock must be an integer',
    'number.min': 'Stock cannot be negative'
  })
});

const updateProductSchema = Joi.object({
  name: Joi.string().min(2).max(150).optional().empty('').messages({
    'string.base': 'Name must be a text',
    'string.min': 'Name must be at least {#limit} characters',
    'string.max': 'Name must be at most {#limit} characters'
  }),
  description: Joi.string().allow('', null).optional(),
  price: Joi.number().precision(2).min(0).optional().messages({
    'number.base': 'Price must be a number',
    'number.min': 'Price must be at least {#limit}'
  }),
  stock: Joi.number().integer().min(0).optional().messages({
    'number.base': 'Stock must be a number',
    'number.integer': 'Stock must be an integer',
    'number.min': 'Stock cannot be negative'
  })
}).min(1); // require at least one field for update

module.exports = { createProductSchema, updateProductSchema };
