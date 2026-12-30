import { tmpdir } from "node:os";
import { join } from "node:path";
import { test, expect } from "bun:test";
import { mkdtempSync, writeFileSync, rmSync, readFileSync } from "node:fs";
import { RuleTester } from "./rule_tester.js";

const dir = mkdtempSync(join(tmpdir(), "lint-fixtures-"));
const cases = [];
const files = new Set();
try {
  RuleTester.check = ({ name, title, code, errors }) => {
    cases.push({ name, title, errors });
    if (files.has(code)) return;
    files.add(code);
    writeFileSync(`${dir}/${files.size}.js`, code);
  };
  await import("./test_lint_plugin.js");
  const result = Bun.spawnSync(
    [
      process.execPath,
      "lint",
      "--no-script",
      "--threads=1",
      "--config",
      join(import.meta.dir, "lint.config.js"),
      "--no-inline-config",
      dir,
    ],
    {
      cwd: dir,
      env: { ...process.env, FIXTURES: String(files.size) },
    },
  );
  if (result.exitCode !== 0 || result.signalCode)
    throw new Error(result.stderr.toString() + result.stdout.toString());
  const results = JSON.parse(readFileSync(dir + "/results.json", "utf8"));
  expect(results).toHaveLength(cases.length);
  cases.forEach(({ name, title, errors }, index) => {
    const actual = results[index];
    test(name + " " + (title ?? index), () => {
      expect(actual).toHaveLength(typeof errors === "number" ? errors : errors.length);
      for (const [i, item] of actual.entries()) {
        for (const [key, expected] of Object.entries(errors[i] ?? {})) {
          if (expected instanceof RegExp) expect(item[key]).toMatch(expected);
          else expect(item[key]).toBe(expected);
        }
      }
    });
  });
} finally {
  rmSync(dir, { recursive: true, force: true });
}
