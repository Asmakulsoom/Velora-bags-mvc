// Handle unknown routes (404 Not Found)
function notFound(req, res, next) {
  res.status(404).json({ message: `Route ${req.method} ${req.url} not found` });
}

// Handle server/application errors (500 Internal Server Error)
function errorHandler(err, req, res, next) {
  console.error("Server Error:", err.message);
  res.status(err.status || 500).json({
    message: err.message || "Internal Server Error",
  });
}

module.exports = { notFound, errorHandler };
