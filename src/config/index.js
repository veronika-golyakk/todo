require("dotenv").config();
const path = require("path");
const fs = require("fs");

const privateKeyPath =
  process.env.PRIVATE_KEY_PATH ||
  path.join(__dirname, "../../keys/private.key");
const publicKeyPath =
  process.env.PUBLIC_KEY_PATH || path.join(__dirname, "../../keys/public.key");

const privateKey = fs.readFileSync(privateKeyPath, "utf8");
const publicKey = fs.readFileSync(publicKeyPath, "utf8");

module.exports = {
  port: process.env.PORT || 3000,
  privateKey,
  publicKey,
  dbPath: process.env.DB_PATH || path.join(__dirname, "../../data/todo.db"),
  tokenExpiresIn: process.env.JWT_EXPIRES_IN || "24h",
};
