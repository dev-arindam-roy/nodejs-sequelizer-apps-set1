const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, {
      abortEarly: false, // collect all errors
      allowUnknown: true, // allow extra fields
      stripUnknown: true // remove unknown fields
    });

    if (error) {
      const formattedErrors = {};

      error.details.forEach((err) => {
        // Join nested paths like address.city or items[0].name
        const field = err.path.join(".");

        formattedErrors[field] = err.message.replace(/['"]+/g, "");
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
