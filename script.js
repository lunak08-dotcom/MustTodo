const STORAGE_KEY = "mustTodoItems";

const form = document.getElementById("todo-form");
const textInput = document.getElementById("todo-text");
const dateInput = document.getElementById("todo-date");
const list = document.getElementById("todo-list");

let todos = loadTodos();
let lastToggledId = null;

function loadTodos() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function render() {
  list.innerHTML = "";

  if (todos.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-message";
    empty.textContent = "아직 등록된 할 일이 없어요 🌱";
    list.appendChild(empty);
    return;
  }

  const sorted = [...todos].sort((a, b) => a.date.localeCompare(b.date));

  sorted.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item" + (todo.done ? " done" : "") + (todo.editing ? " editing" : "");
    li.dataset.id = todo.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.done;
    checkbox.addEventListener("change", () => toggleDone(todo.id));

    const content = document.createElement("div");
    content.className = "todo-content";

    if (todo.editing) {
      const editText = document.createElement("input");
      editText.type = "text";
      editText.value = todo.text;

      const editDate = document.createElement("input");
      editDate.type = "date";
      editDate.value = todo.date;

      content.appendChild(editText);
      content.appendChild(editDate);

      const actions = document.createElement("div");
      actions.className = "todo-actions";

      const saveBtn = document.createElement("button");
      saveBtn.className = "btn-save";
      saveBtn.textContent = "저장";
      saveBtn.addEventListener("click", () => saveEdit(todo.id, editText.value, editDate.value));

      actions.appendChild(saveBtn);

      li.appendChild(checkbox);
      li.appendChild(content);
      li.appendChild(actions);
    } else {
      const textEl = document.createElement("span");
      textEl.className = "todo-text";
      textEl.textContent = todo.text;

      const dateEl = document.createElement("span");
      dateEl.className = "todo-date";
      dateEl.textContent = todo.date;

      content.appendChild(textEl);
      content.appendChild(dateEl);

      const actions = document.createElement("div");
      actions.className = "todo-actions";

      const editBtn = document.createElement("button");
      editBtn.className = "btn-edit";
      editBtn.textContent = "수정";
      editBtn.addEventListener("click", () => startEdit(todo.id));

      const deleteBtn = document.createElement("button");
      deleteBtn.className = "btn-delete";
      deleteBtn.textContent = "삭제";
      deleteBtn.addEventListener("click", () => deleteTodo(todo.id));

      actions.appendChild(editBtn);
      actions.appendChild(deleteBtn);

      li.appendChild(checkbox);
      li.appendChild(content);
      li.appendChild(actions);
    }

    list.appendChild(li);

    if (todo.id === lastToggledId) {
      li.classList.add("bounce");
      li.addEventListener("animationend", () => li.classList.remove("bounce"), { once: true });
    }
  });

  lastToggledId = null;
}

function addTodo(text, date) {
  todos.push({ id: String(Date.now()), text, date, done: false });
  saveTodos();
  render();
}

function toggleDone(id) {
  const todo = todos.find((t) => t.id === id);
  if (todo) {
    todo.done = !todo.done;
    lastToggledId = todo.done ? id : null;
    saveTodos();
    render();
  }
}

function startEdit(id) {
  todos.forEach((t) => (t.editing = t.id === id));
  render();
}

function saveEdit(id, newText, newDate) {
  const todo = todos.find((t) => t.id === id);
  if (todo && newText.trim() && newDate) {
    todo.text = newText.trim();
    todo.date = newDate;
    delete todo.editing;
    saveTodos();
    render();
  }
}

function deleteTodo(id) {
  const li = list.querySelector(`[data-id="${id}"]`);
  if (li) {
    li.classList.add("removing");
    setTimeout(() => {
      todos = todos.filter((t) => t.id !== id);
      saveTodos();
      render();
    }, 220);
  } else {
    todos = todos.filter((t) => t.id !== id);
    saveTodos();
    render();
  }
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = textInput.value.trim();
  const date = dateInput.value;
  if (!text || !date) return;
  addTodo(text, date);
  textInput.value = "";
  dateInput.value = "";
  textInput.focus();
});

render();
