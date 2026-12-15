const db = require("../db/connection");
const { hashPassword, verifyPassword } = require("../utils/hash");
const jwtUtil = require("../utils/jwt");

function register(username, password) {
  if (!username || !password)
    throw Object.assign(new Error("Username and password required"), {
      status: 400,
    });
  const existing = db
    .prepare("SELECT id FROM users WHERE username = ?")
    .get(username);
  if (existing)
    throw Object.assign(new Error("User already exists"), { status: 409 });

  const { salt, hash } = hashPassword(password);
  const info = db
    .prepare(
      "INSERT INTO users (username, password_hash, salt) VALUES (?, ?, ?)",
    )
    .run(username, hash, salt);

  const userId = info.lastInsertRowid;
  // Генерируем токен сразу после регистрации, чтобы пользователь вошёл автоматически
  const token = jwtUtil.sign({ id: userId, username });

  return {
    token,
    user: { id: userId, username },
  };
}

function login(username, password) {
  const user = db
    .prepare("SELECT * FROM users WHERE username = ?")
    .get(username);
  if (!user)
    throw Object.assign(new Error("Invalid credentials"), { status: 401 });
  if (!verifyPassword(password, user.salt, user.password_hash))
    throw Object.assign(new Error("Invalid credentials"), { status: 401 });

  const token = jwtUtil.sign({ id: user.id, username: user.username });
  return { token, user: { id: user.id, username: user.username } };
}

module.exports = { register, login };
