import assert from "node:assert/strict";
import { test } from "node:test";
import { reviewSplitArgs, rexAnchor } from "./rex.ts";

test("the invoking block identifies the review pane and its session", () => {
  assert.equal(rexAnchor({ REX_SESSION: "session:mine" }), null);
  assert.equal(rexAnchor({ REX_BLOCK: "block:mine" }), "block:mine");
});

test("Rex waits for a focused 60-percent right split and preserves command arguments", () => {
  const root = "/a worktree";
  const path = "a file's $(literal).md";
  assert.deepEqual(
    reviewSplitArgs(root, "block:mine", ["--file", path]),
    [
      "split", "-s", "block:mine", "-b", "block:mine", "--split=right", "--ratio", "60",
      "--label", "open-review", "-c", root, "--wait", "--", "tuicr", "--file", path,
    ],
  );
});
