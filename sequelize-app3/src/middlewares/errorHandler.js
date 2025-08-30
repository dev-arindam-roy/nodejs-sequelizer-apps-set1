// src/middlewares/errorHandler.js
module.exports = (err, req, res, next) => {
  console.error(err);

  if (err.statusCode === 400) {
    return res.status(400).json({
      status: 'error',
      message: err.message || 'Bad Request',
      errors: err.details || null
    });
  }

  if (err.statusCode === 404) {
    return res.status(404).json({
      status: 'error',
      message: err.message || 'Not Found'
    });
  }

  // fallback
  res.status(500).json({
    status: 'error',
    message: err.message || 'Internal Server Error'
  });
};
