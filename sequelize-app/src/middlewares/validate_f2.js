const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });

    if (error) {
      // Convert Joi errors into { field: "message" } format
      const formattedErrors = {};
      error.details.forEach((err) => {
        const field = err.path.join("."); // extract field name
        formattedErrors[field] = err.message.replace(/['"]+/g, ""); // clean quotes
      });

      return res.status(400).json({
        status: "error",
        message: "Validation failed",
        errors: formattedErrors
      });
    }

    next();
  };
};

module.exports = validate;
