#!/usr/bin/env node

import { inspectRepository } from "../src/scout.js";
import { formatHumanReport, formatJsonReport } from "../src/reporters.js";

const help = `repo-scout

Usage:
  repo-scout [path] [--json] [--fail-under <score>]

Options:
  --json                 Print machine-readable JSON.
  --fail-under <score>   Exit with code 1 if the score is below 0-100.
  -h, --help             Show this help message.

Examples:
  repo-scout
  repo-scout ../my-project --fail-under 80
  repo-scout . --json
`;

function parseArgs(argv) {
  const args = {
    path: ".",
    json: false,
    failUnder: null,
    help: false
  };

  const positional = [];

  for (let index = 0; index < argv.length; index += 1) {
    const arg = argv[index];

    if (arg === "--json") {
      args.json = true;
      continue;
    }

    if (arg === "-h" || arg === "--help") {
      args.help = true;
      continue;
    }

    if (arg === "--fail-under") {
      const rawScore = argv[index + 1];
      if (!rawScore) {
        throw new Error("--fail-under requires a score.");
      }

      const score = Number(rawScore);
      if (!Number.isInteger(score) || score < 0 || score > 100) {
        throw new Error("--fail-under must be an integer from 0 to 100.");
      }

      args.failUnder = score;
      index += 1;
      continue;
    }

    if (arg.startsWith("-")) {
      throw new Error(`Unknown option: ${arg}`);
    }

    positional.push(arg);
  }

  if (positional.length > 1) {
    throw new Error("Expected at most one path argument.");
  }

  if (positional.length === 1) {
    args.path = positional[0];
  }

  return args;
}

try {
  const args = parseArgs(process.argv.slice(2));

  if (args.help) {
    process.stdout.write(help);
    process.exit(0);
  }

  const report = await inspectRepository(args.path);
  const output = args.json ? formatJsonReport(report) : formatHumanReport(report);
  process.stdout.write(`${output}\n`);

  if (args.failUnder !== null && report.score < args.failUnder) {
    process.exit(1);
  }
} catch (error) {
  process.stderr.write(`repo-scout: ${error.message}\n`);
  process.exit(2);
}
