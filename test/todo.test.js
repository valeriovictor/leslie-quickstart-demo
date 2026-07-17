import { test } from "node:test";
import assert from "node:assert/strict";
import { addTodo, clearAll, clearCompleted, completeTodo, formatList } from "../src/todo.js";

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

test("clearCompleted removes only completed todos", () => {
  const todos = completeTodo(addTodo(addTodo([], "a"), "b"), 1);
  const cleared = clearCompleted(todos);
  assert.deepEqual(cleared.map((t) => t.text), ["b"]);
});

test("clearCompleted leaves incomplete todos untouched", () => {
  const todos = addTodo(addTodo([], "a"), "b");
  assert.deepEqual(clearCompleted(todos), todos);
});

test("clearCompleted on an empty list stays empty", () => {
  assert.deepEqual(clearCompleted([]), []);
});

test("clearAll wipes the entire list", () => {
  const todos = completeTodo(addTodo(addTodo([], "a"), "b"), 1);
  assert.deepEqual(clearAll(todos), []);
});
