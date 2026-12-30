import { readdirSync, existsSync } from "node:fs";
import { join } from "node:path";

/**
 * Template folders that currently exist in this repository.
 * Planned names such as `game-verifiable` stay out of this list until a real
 * template directory is committed.
 */
export const EXISTING_TEMPLATE_IDS = ["analytics-tracker", "nextjs-dapp"] as const;

export type ExistingTemplateId = (typeof EXISTING_TEMPLATE_IDS)[number];

export function listTemplateDirectories(repoRoot: string): string[] {
  const templatesRoot = join(repoRoot, "templates");
  if (!existsSync(templatesRoot)) {
    return [];
  }

  return readdirSync(templatesRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
}

export function templateReadmePath(repoRoot: string, templateId: string): string {
  return join(repoRoot, "templates", templateId, "README.md");
}
