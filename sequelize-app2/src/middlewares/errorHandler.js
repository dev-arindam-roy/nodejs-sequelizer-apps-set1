// middlewares/errorHandler.js
module.exports = (err, req, res, next) => {
  console.error(err); // useful for debugging

  if (err.statusCode === 400) {
    return res.status(400).json({
      status: "error",
      message: err.message || "Validation failed",
      errors: err.details || null,
    });
  }

  // Not Found
  if (err.statusCode === 404) {
    return res.status(404).json({
      status: "error",
      message: err.message || "Resource not found",
    });
  }

  // Default: Internal Server Error
  res.status(500).json({
    status: "error",
    message: err.message || "Internal server error",
  });
};
