import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import assert from "node:assert/strict";
import { inspectRepository } from "../src/scout.js";
import { formatHumanReport, formatJsonReport } from "../src/reporters.js";

async function fixture(files) {
  const root = await mkdtemp(path.join(os.tmpdir(), "repo-scout-"));

  for (const [name, content] of Object.entries(files)) {
    const target = path.join(root, name);
    await mkdir(path.dirname(target), { recursive: true });

    if (content === null) {
      await mkdir(target, { recursive: true });
    } else {
      await writeFile(target, content);
    }
  }

  return root;
}

test("scores repositories based on open-source basics", async () => {
  const root = await fixture({
    "README.md": "# Demo\n",
    "LICENSE": "MIT\n",
    ".gitignore": "node_modules\n",
    "package.json": "{}\n",
    "test": null
  });

  const report = await inspectRepository(root);

  assert.equal(report.score, 70);
  assert.equal(report.passed.map((check) => check.id).includes("readme"), true);
  assert.equal(report.failed.map((check) => check.id).includes("ci"), true);
});

test("formats human and JSON reports", async () => {
  const root = await fixture({
    "README.md": "# Demo\n"
  });

  const report = await inspectRepository(root);
  const human = formatHumanReport(report);
  const json = JSON.parse(formatJsonReport(report));

  assert.match(human, /Repo Scout score:/);
  assert.equal(json.root, root);
  assert.equal(json.checks.some((check) => check.id === "readme" && check.ok), true);
});

test("rejects missing directories", async () => {
  await assert.rejects(() => inspectRepository(path.join(os.tmpdir(), "repo-scout-missing")), /not a directory/);
});
