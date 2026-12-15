require("./db/init"); // создаём таблицы при старте
const app = require("./app");
const config = require("./config");

app.listen(config.port, () => {
  console.log(`[server] http://localhost:${config.port}`);
});
