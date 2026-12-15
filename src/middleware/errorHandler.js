function errorHandler(err, req, res) {
  console.error("[error]", err);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
}

module.exports = errorHandler;
