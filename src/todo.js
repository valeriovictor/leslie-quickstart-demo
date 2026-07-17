// The todo store: a JSON file of {id, text, done} items.
import { readFileSync, writeFileSync } from "node:fs";

export function loadTodos(path) {
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch {
    return [];
  }
}

export function saveTodos(path, todos) {
  writeFileSync(path, JSON.stringify(todos, null, 2) + "\n");
}

export function addTodo(todos, text) {
  const id = todos.reduce((m, t) => Math.max(m, t.id), 0) + 1;
  return [...todos, { id, text, done: false }];
}

export function completeTodo(todos, id) {
  return todos.map((t) => (t.id === id ? { ...t, done: true } : t));
}

export function clearCompleted(todos) {
  return todos.filter((t) => !t.done);
}

export function clearAll() {
  return [];
}

export function formatList(todos) {
  if (todos.length === 0) return "nothing to do";
  return todos.map((t) => `${t.done ? "[x]" : "[ ]"} #${t.id} ${t.text}`).join("\n");
}
