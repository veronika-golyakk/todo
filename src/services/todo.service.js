const db = require("../db/connection");

const all = (userId) =>
  db
    .prepare("SELECT * FROM todos WHERE user_id = ? ORDER BY created_at DESC")
    .all(userId);

const create = (userId, title) => {
  if (!title || !title.trim())
    throw Object.assign(new Error("Title required"), { status: 400 });
  const info = db
    .prepare("INSERT INTO todos (user_id, title) VALUES (?, ?)")
    .run(userId, title.trim());
  return db
    .prepare("SELECT * FROM todos WHERE id = ?")
    .get(info.lastInsertRowid);
};

const update = (userId, id, patch) => {
  const row = db
    .prepare("SELECT * FROM todos WHERE id = ? AND user_id = ?")
    .get(id, userId);
  if (!row) throw Object.assign(new Error("Not found"), { status: 404 });
  const title = patch.title !== undefined ? patch.title : row.title;
  const done = patch.done !== undefined ? (patch.done ? 1 : 0) : row.done;
  db.prepare("UPDATE todos SET title = ?, done = ? WHERE id = ?").run(
    title,
    done,
    id,
  );
  return db.prepare("SELECT * FROM todos WHERE id = ?").get(id);
};

const remove = (userId, id) => {
  const result = db
    .prepare("DELETE FROM todos WHERE id = ? AND user_id = ?")
    .run(id, userId);
  if (result.changes === 0)
    throw Object.assign(new Error("Not found"), { status: 404 });
  return { id };
};

module.exports = { all, create, update, remove };
