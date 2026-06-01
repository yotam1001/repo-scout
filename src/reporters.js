function statusIcon(ok) {
  return ok ? "OK" : "!!";
}

export function formatHumanReport(report) {
  const lines = [
    `Repo Scout score: ${report.score}/100`,
    `Scanned: ${report.root}`,
    "",
    "Checks:"
  ];

  for (const check of report.checks) {
    const detail = check.ok ? `found ${check.found}` : check.message;
    lines.push(`  ${statusIcon(check.ok)} ${check.label} (${check.points} pts): ${detail}`);
  }

  if (report.failed.length > 0) {
    lines.push("", "Next steps:");
    for (const check of report.failed) {
      lines.push(`  - ${check.message}`);
    }
  } else {
    lines.push("", "Nice. This repository has the basics covered.");
  }

  return lines.join("\n");
}

export function formatJsonReport(report) {
  return JSON.stringify(
    {
      root: report.root,
      score: report.score,
      earnedScore: report.earnedScore,
      possibleScore: report.possibleScore,
      checks: report.checks.map((check) => ({
        id: check.id,
        label: check.label,
        points: check.points,
        ok: check.ok,
        found: check.found,
        message: check.message
      }))
    },
    null,
    2
  );
}
