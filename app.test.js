import test from "node:test";
import assert from "node:assert/strict";
import { createDownload } from "./app.js";

test("createDownload produces valid project JSON", () => {
  const project = JSON.parse(createDownload("test-project"));

  assert.equal(project.title, "My App");
  assert.equal(project.name, "test-project");
  assert.deepEqual(project.components, [
    "mdc-top-app-bar",
    "mdc-card",
    "mdc-switch",
    "mdc-linear-progress",
    "mdc-fab",
  ]);
});

test("createDownload returns a safe default name", () => {
  const project = JSON.parse(createDownload());

  assert.equal(project.name, "my-vuegg-project");
  assert.equal(project.title, "My App");
});
