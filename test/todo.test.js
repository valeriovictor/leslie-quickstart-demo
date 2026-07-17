import { test } from "node:test";
import assert from "node:assert/strict";
import { addTodo, completeTodo, formatList } from "../src/todo.js";

test("addTodo assigns incrementing ids", () => {
  const todos = addTodo(addTodo([], "first"), "second");
  assert.deepEqual(todos.map((t) => t.id), [1, 2]);
});

test("completeTodo marks only the given id", () => {
  const todos = completeTodo(addTodo(addTodo([], "a"), "b"), 1);
  assert.deepEqual(todos.map((t) => t.done), [true, false]);
});

test("formatList renders checkboxes", () => {
  assert.equal(formatList(addTodo([], "ship it")), "[ ] #1 ship it");
  assert.equal(formatList([]), "nothing to do");
});
