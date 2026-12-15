const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const keysDir = path.join(__dirname, "../keys");

// Создаём папку keys/, если её нет
if (!fs.existsSync(keysDir)) {
  fs.mkdirSync(keysDir, { recursive: true });
}

// Генерируем пару RSA ключей (2048 бит)
const { privateKey, publicKey } = crypto.generateKeyPairSync("rsa", {
  modulusLength: 2048,
  publicKeyEncoding: {
    type: "spki",
    format: "pem",
  },
  privateKeyEncoding: {
    type: "pkcs8",
    format: "pem",
  },
});

// Сохраняем ключи
fs.writeFileSync(path.join(keysDir, "private.key"), privateKey);
fs.writeFileSync(path.join(keysDir, "public.key"), publicKey);

console.log("✅ RSA ключи успешно сгенерированы в папке keys/");
console.log("🔒 private.key — для подписи JWT (НЕ коммитить в git!)");
console.log("🔓 public.key — для проверки подписи");
