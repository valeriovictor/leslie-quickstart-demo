#!/usr/bin/env node
// tiny-todo <add "text" | done <id> | list | clear [--all]> — stores todos in ./todos.json
import { addTodo, clearAll, clearCompleted, completeTodo, formatList, loadTodos, saveTodos } from "./todo.js";

const FILE = process.env.TODO_FILE ?? "todos.json";
const [cmd, ...rest] = process.argv.slice(2);
const todos = loadTodos(FILE);

if (cmd === "add" && rest.length > 0) {
  saveTodos(FILE, addTodo(todos, rest.join(" ")));
} else if (cmd === "done" && rest[0]) {
  saveTodos(FILE, completeTodo(todos, Number(rest[0])));
} else if (cmd === "list" || cmd === undefined) {
  console.log(formatList(todos));
} else if (cmd === "clear" && rest[0] === "--all") {
  saveTodos(FILE, clearAll());
} else if (cmd === "clear" && rest.length === 0) {
  saveTodos(FILE, clearCompleted(todos));
} else {
  console.error("usage: tiny-todo <add \"text\" | done <id> | list | clear [--all]>");
  process.exit(1);
}
