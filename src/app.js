const express = require("express");
const cors = require("cors");
const path = require("path");

const authRoutes = require("./routes/auth.routes");
const todoRoutes = require("./routes/todo.routes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.use("/api/auth", authRoutes);
app.use("/api/todos", todoRoutes);

// SPA-fallback: отдаём index.html для всех GET-запросов, которые не начинаются с /api/
app.use((req, res, next) => {
  if (req.method === "GET" && !req.path.startsWith("/api/")) {
    res.sendFile(path.join(__dirname, "../public/index.html"));
  } else {
    next(); // передаём управление дальше (в errorHandler, который вернёт 404)
  }
});

app.use(errorHandler);

module.exports = app;
