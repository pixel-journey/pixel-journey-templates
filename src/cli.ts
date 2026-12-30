import { validateRepo } from "./validate-repo.js";

const result = validateRepo(process.cwd());

if (!result.ok) {
  for (const error of result.errors) {
    console.error(error);
  }
  process.exit(1);
}

console.log("Repository structure, lockfile, and CI workflow checks passed.");
