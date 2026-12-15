const assert = require("assert");

console.log("🧪 Запуск smoke-тестов...\n");

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    console.log(`✅ ${name}`);
    passed++;
  } catch (err) {
    console.log(`❌ ${name}`);
    console.log(`   ${err.message}`);
    failed++;
  }
}

// Тест 1: утилиты хеширования работают
test("Hash: создаёт хеш с солью", () => {
  const { hashPassword, verifyPassword } = require("../src/utils/hash");
  const { salt, hash } = hashPassword("mypassword");
  assert(salt, "Соль должна быть");
  assert(hash, "Хеш должен быть");
  assert(
    verifyPassword("mypassword", salt, hash),
    "Пароль должен верифицироваться",
  );
});

// Тест 2: JWT подписывает и проверяет (использует RS256)
test("JWT: подписывает и проверяет токен (RS256)", () => {
  const jwt = require("../src/utils/jwt");
  const token = jwt.sign({ id: 1, username: "test" });
  assert(token, "Токен должен быть создан");
  const decoded = jwt.verify(token);
  assert.strictEqual(decoded.id, 1);
  assert.strictEqual(decoded.username, "test");
});

// Тест 3: конфиг загружает ключи
test("Config: загружает настройки и ключи", () => {
  const config = require("../src/config");
  assert(config.port, "Порт должен быть");
  assert(
    config.privateKey.includes("BEGIN PRIVATE KEY"),
    "Приватный ключ должен быть загружен",
  );
  assert(
    config.publicKey.includes("BEGIN PUBLIC KEY"),
    "Публичный ключ должен быть загружен",
  );
});

console.log(`\n📊 Результат: ${passed} прошло, ${failed} упало`);
if (failed > 0) process.exit(1);
