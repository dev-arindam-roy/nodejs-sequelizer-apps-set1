const validate = (schema, data) => {
  const { error, value } = schema.validate(data, {
    abortEarly: false,
    allowUnknown: true,
    stripUnknown: true
  });

  if (error) {
    const formattedErrors = {};
    error.details.forEach((err) => {
      const field = err.path.join(".");
      formattedErrors[field] = err.message.replace(/['"]+/g, "");
    });

    const validationError = new Error("Validation failed");
    validationError.statusCode = 400;
    validationError.details = formattedErrors;
    throw validationError;
  }

  return value; // return cleaned data
};

module.exports = validate;
