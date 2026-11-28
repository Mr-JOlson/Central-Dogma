import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { audit, replication, transcription, translation } from "../js/content.js";
import { geometryReport } from "../js/helix.js";

test("B-form geometry matches the spec", () => {
  assert.deepEqual(geometryReport(), []);
});

test("frame lists are consistent and within 8 to 15 frames", () => {
  assert.deepEqual(audit(), []);
  assert.equal(replication.length, 12);
  assert.equal(transcription.length, 10);
  assert.equal(translation.length, 14);
});

test("the research note lists every frame that the app plays", () => {
  const notes = readFileSync(new URL("../FRAMES.md", import.meta.url), "utf8");
  for (const frame of [...replication, ...transcription, ...translation]) {
    assert.ok(notes.includes(frame.title), "missing from FRAMES.md: " + frame.title);
  }
});
