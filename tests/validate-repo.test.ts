import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { validateRepo } from "../src/validate-repo.js";

const repoRoot = process.cwd();

describe("validateRepo", () => {
  it("accepts the current repository layout", () => {
    const result = validateRepo(repoRoot);
    expect(result.errors).toEqual([]);
    expect(result.ok).toBe(true);
  });

  it("requires a committed npm lockfile", () => {
    const lockfile = readFileSync(join(repoRoot, "package-lock.json"), "utf8");
    expect(lockfile.length).toBeGreaterThan(0);
    expect(JSON.parse(lockfile)).toMatchObject({
      name: "pixel-journey-templates",
      lockfileVersion: 3,
    });
  });

  it("keeps CI free of fallbacks and missing template paths", () => {
    const workflow = readFileSync(join(repoRoot, ".github", "workflows", "ci.yml"), "utf8");
    expect(workflow).toContain("npm ci");
    expect(workflow).toContain("npm run lint");
    expect(workflow).toContain("npm run typecheck");
    expect(workflow).toContain("npm test");
    expect(workflow).toContain("npm run build");
    expect(workflow).not.toMatch(/\|\|\s*echo\b/);
    expect(workflow).not.toContain("--if-present");
    expect(workflow).not.toContain("game-verifiable");
  });
});
