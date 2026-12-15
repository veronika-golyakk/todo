const token = localStorage.getItem("token");
console.log("🔑 Токен из localStorage:", token); // Отладка

if (!token) {
  console.error("❌ Токен не найден! Перенаправляю на логин.");
  location.href = "/login.html";
}

const api = async (path, opts = {}) => {
  try {
    console.log(
      "📤 Запрос:",
      path,
      "Токен:",
      token ? token.substring(0, 20) + "..." : "НЕТ",
    ); // Отладка

    const res = await fetch("/api" + path, {
      ...opts,
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
        ...(opts.headers || {}),
      },
      body: opts.body ? JSON.stringify(opts.body) : undefined,
    });

    const data = await res.json();

    if (!res.ok) {
      console.error("❌ API Error:", data);
      throw new Error(data.error || "Ошибка сервера");
    }
    return data;
  } catch (err) {
    console.error("❌ Fetch error:", err);
    alert("Ошибка: " + err.message);
    throw err;
  }
};

const list = document.getElementById("list");

const render = async () => {
  try {
    const todos = await api("/todos");
    list.innerHTML = "";

    for (const t of todos) {
      const li = document.createElement("li");
      li.innerHTML = `
        <input type="checkbox" ${t.done ? "checked" : ""} class="todo-checkbox">
        <span class="todo-title" style="${t.done ? "text-decoration: line-through; color: #888;" : ""}">${t.title}</span>
        <button class="del" title="Удалить">✕</button>`;

      li.querySelector(".todo-checkbox").onchange = async () => {
        await api(`/todos/${t.id}`, {
          method: "PATCH",
          body: { done: !t.done },
        });
        render();
      };

      li.querySelector(".del").onclick = async () => {
        if (confirm("Удалить эту задачу?")) {
          await api(`/todos/${t.id}`, { method: "DELETE" });
          render();
        }
      };

      list.appendChild(li);
    }
  } catch (err) {
    console.error("Render error:", err);
  }
};

const addForm = document.getElementById("addForm");
if (addForm) {
  addForm.onsubmit = async (e) => {
    e.preventDefault();
    const titleInput = document.getElementById("title");
    const title = titleInput.value.trim();

    if (!title) return;

    try {
      console.log("Отправляем задачу:", title); // Для отладки в консоли браузера (F12)
      await api("/todos", { method: "POST", body: { title } });
      titleInput.value = "";
      titleInput.focus();
      render();
    } catch (err) {
      // Ошибка уже показана через alert() внутри функции api()
    }
  };
}

const logoutBtn = document.getElementById("logout");
if (logoutBtn) {
  logoutBtn.onclick = () => {
    localStorage.removeItem("token");
    location.href = "/login.html";
  };
}

// Запускаем отрисовку при загрузке
render();
