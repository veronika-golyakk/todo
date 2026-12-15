const jwtUtil = require("../utils/jwt");

function auth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ error: "Token required" });
  try {
    req.user = jwtUtil.verify(token);
    next();
  } catch {
    res.status(401).json({ error: "Invalid token" });
  }
}

module.exports = auth;
