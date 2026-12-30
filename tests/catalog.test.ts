import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import {
  EXISTING_TEMPLATE_IDS,
  listTemplateDirectories,
  templateReadmePath,
} from "../src/catalog.js";

const repoRoot = process.cwd();

describe("template catalog", () => {
  it("lists only template directories that exist on disk", () => {
    expect(listTemplateDirectories(repoRoot)).toEqual([...EXISTING_TEMPLATE_IDS].sort());
  });

  it("requires a README in every catalogued template", () => {
    for (const templateId of EXISTING_TEMPLATE_IDS) {
      expect(existsSync(templateReadmePath(repoRoot, templateId))).toBe(true);
    }
  });

  it("does not treat game-verifiable as an existing template", () => {
    expect(EXISTING_TEMPLATE_IDS).not.toContain("game-verifiable");
    expect(existsSync(templateReadmePath(repoRoot, "game-verifiable"))).toBe(false);
  });
});
