// src/middlewares/validateUtil.js
module.exports = (schema, data) => {
  const { error, value } = schema.validate(data, {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: true
  });

  if (error) {
    const formatted = {};
    error.details.forEach(d => {
      const field = d.path.join('.');
      formatted[field] = d.message.replace(/['"]+/g, '');
    });

    const validationError = new Error('Validation failed');
    validationError.statusCode = 400;
    validationError.details = formatted;
    throw validationError;
  }

  return value;
};
