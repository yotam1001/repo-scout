import { access, stat } from "node:fs/promises";
import path from "node:path";
import { checks } from "./checks.js";

async function exists(targetPath) {
  try {
    await access(targetPath);
    return true;
  } catch {
    return false;
  }
}

async function isDirectory(targetPath) {
  try {
    const fileStat = await stat(targetPath);
    return fileStat.isDirectory();
  } catch {
    return false;
  }
}

async function runCheck(root, check) {
  for (const file of check.files) {
    const candidate = path.join(root, file);
    if (await exists(candidate)) {
      return {
        ...check,
        ok: true,
        found: file,
        message: check.pass
      };
    }
  }

  return {
    ...check,
    ok: false,
    found: null,
    message: check.fail
  };
}

export async function inspectRepository(repositoryPath = ".") {
  const root = path.resolve(repositoryPath);

  if (!(await isDirectory(root))) {
    throw new Error(`Path is not a directory: ${repositoryPath}`);
  }

  const results = await Promise.all(checks.map((check) => runCheck(root, check)));
  const possibleScore = results.reduce((total, check) => total + check.points, 0);
  const earnedScore = results
    .filter((check) => check.ok)
    .reduce((total, check) => total + check.points, 0);

  return {
    root,
    score: Math.round((earnedScore / possibleScore) * 100),
    earnedScore,
    possibleScore,
    passed: results.filter((check) => check.ok),
    failed: results.filter((check) => !check.ok),
    checks: results
  };
}
