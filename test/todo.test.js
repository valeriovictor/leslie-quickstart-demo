import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { addTodo, completeTodo, formatList } from "../src/todo.js";

const CLI = fileURLToPath(new URL("../src/cli.js", import.meta.url));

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

test("list --json prints the stored array as pretty-printed JSON", () => {
  const dir = mkdtempSync(join(tmpdir(), "tiny-todo-"));
  const file = join(dir, "todos.json");
  try {
    const env = { ...process.env, TODO_FILE: file };
    execFileSync("node", [CLI, "add", "ship it"], { env });

    const jsonOutput = execFileSync("node", [CLI, "list", "--json"], { env }).toString();
    assert.deepEqual(JSON.parse(jsonOutput), [{ id: 1, text: "ship it", done: false }]);

    const humanOutput = execFileSync("node", [CLI, "list"], { env }).toString().trim();
    assert.equal(humanOutput, "[ ] #1 ship it");
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});
