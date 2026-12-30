import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parse } from "yaml";
import {
  EXISTING_TEMPLATE_IDS,
  listTemplateDirectories,
  templateReadmePath,
} from "./catalog.js";

export interface ValidationResult {
  ok: boolean;
  errors: string[];
}

const REQUIRED_SCRIPTS = ["lint", "typecheck", "test", "build"] as const;
const FALLBACK_PATTERNS = [
  /\|\|\s*echo\b/,
  /--if-present\b/,
  /if-present/,
  /continue-on-error:\s*true/,
];

interface PackageJson {
  scripts?: Record<string, string>;
}

interface WorkflowJob {
  steps?: Array<{ run?: string; uses?: string; with?: Record<string, unknown> }>;
}

interface WorkflowFile {
  jobs?: Record<string, WorkflowJob>;
}

export function validateRepo(repoRoot: string): ValidationResult {
  const errors: string[] = [];

  requireFile(repoRoot, "package.json", errors);
  requireFile(repoRoot, "package-lock.json", errors);
  requireFile(repoRoot, join(".github", "workflows", "ci.yml"), errors);

  validatePackageScripts(repoRoot, errors);
  validateTemplateCatalog(repoRoot, errors);
  validateCiWorkflow(repoRoot, errors);

  return { ok: errors.length === 0, errors };
}

function requireFile(repoRoot: string, relativePath: string, errors: string[]): void {
  if (!existsSync(join(repoRoot, relativePath))) {
    errors.push(`Missing required file: ${relativePath}`);
  }
}

function validatePackageScripts(repoRoot: string, errors: string[]): void {
  const packagePath = join(repoRoot, "package.json");
  if (!existsSync(packagePath)) {
    return;
  }

  const pkg = JSON.parse(readFileSync(packagePath, "utf8")) as PackageJson;
  for (const script of REQUIRED_SCRIPTS) {
    if (!pkg.scripts?.[script]) {
      errors.push(`package.json is missing the "${script}" script`);
    }
  }
}

function validateTemplateCatalog(repoRoot: string, errors: string[]): void {
  const onDisk = listTemplateDirectories(repoRoot);
  const expected = [...EXISTING_TEMPLATE_IDS].sort();

  if (onDisk.join(",") !== expected.join(",")) {
    errors.push(
      `templates/ directories [${onDisk.join(", ")}] do not match the catalog [${expected.join(", ")}]`,
    );
  }

  for (const templateId of onDisk) {
    const readme = templateReadmePath(repoRoot, templateId);
    if (!existsSync(readme)) {
      errors.push(`Template ${templateId} is missing README.md`);
    }
  }

  if (existsSync(join(repoRoot, "templates", "game-verifiable"))) {
    errors.push(
      "templates/game-verifiable exists on disk but is not in the catalog; add it to EXISTING_TEMPLATE_IDS only after a real template is committed",
    );
  }
}

function validateCiWorkflow(repoRoot: string, errors: string[]): void {
  const workflowPath = join(repoRoot, ".github", "workflows", "ci.yml");
  if (!existsSync(workflowPath)) {
    return;
  }

  const source = readFileSync(workflowPath, "utf8");
  for (const pattern of FALLBACK_PATTERNS) {
    if (pattern.test(source)) {
      errors.push(`CI workflow still contains a fallback matching ${pattern}`);
    }
  }

  if (source.includes("game-verifiable")) {
    errors.push("CI workflow still references templates/game-verifiable, which does not exist");
  }

  const workflow = parse(source) as WorkflowFile;
  const jobs = workflow.jobs ?? {};
  const jobNames = Object.keys(jobs);
  if (jobNames.length === 0) {
    errors.push("CI workflow defines no jobs");
    return;
  }

  const runCommands = jobNames.flatMap((jobName) =>
    (jobs[jobName]?.steps ?? [])
      .map((step) => step.run)
      .filter((run): run is string => typeof run === "string"),
  );
  const combined = runCommands.join("\n");

  // The shared Pixel Journey Node CI installs with npm ci and runs the lint,
  // typecheck, test and build scripts that exist in package.json. Those scripts
  // are required above, so calling it covers the same checks as inline steps.
  const usesSharedNodeCi = jobNames.some((jobName) => {
    const uses = (jobs[jobName] as { uses?: unknown } | undefined)?.uses;
    return (
      typeof uses === "string" &&
      /^pixel-journey\/pixel-journey-standards\/\.github\/workflows\/reusable-node-ci\.yml@/.test(uses)
    );
  });

  if (!usesSharedNodeCi) {
    if (!/\bnpm ci\b/.test(combined)) {
      errors.push("CI workflow does not run npm ci");
    }
    for (const script of REQUIRED_SCRIPTS) {
      const command = script === "test" ? /\bnpm test\b/ : new RegExp(`\\bnpm run ${script}\\b`);
      if (!command.test(combined)) {
        errors.push(`CI workflow does not run the ${script} script`);
      }
    }
  } else {
    for (const jobName of jobNames) {
      const inputs = (jobs[jobName] as { with?: Record<string, unknown> } | undefined)?.with ?? {};
      if (inputs["allow-missing-tests"] === true || inputs["run-test"] === false) {
        errors.push("CI workflow opts out of running tests");
      }
      for (const key of ["run-lint", "run-typecheck", "run-build"]) {
        if (inputs[key] === false) {
          errors.push(`CI workflow disables ${key}`);
        }
      }
    }
  }

  const referencedTemplates = [...source.matchAll(/templates\/([A-Za-z0-9._-]+)/g)].map(
    (match) => match[1],
  );
  for (const templateId of referencedTemplates) {
    if (!templateId) {
      continue;
    }
    if (!existsSync(join(repoRoot, "templates", templateId))) {
      errors.push(`CI workflow references missing template directory templates/${templateId}`);
    }
  }
}
