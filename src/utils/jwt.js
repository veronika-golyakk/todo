const jwt = require("jsonwebtoken");
const config = require("../config");

function sign(payload) {
  // Подписываем приватным ключом, алгоритм RS256
  return jwt.sign(payload, config.privateKey, {
    algorithm: "RS256",
    expiresIn: config.tokenExpiresIn,
  });
}

function verify(token) {
  // Проверяем публичным ключом
  return jwt.verify(token, config.publicKey, {
    algorithms: ["RS256"],
  });
}

module.exports = { sign, verify };
