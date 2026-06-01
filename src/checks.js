export const checks = [
  {
    id: "readme",
    label: "README",
    points: 20,
    files: ["README.md", "README.markdown", "readme.md"],
    pass: "README found.",
    fail: "Add a README with what the project does, install steps, and usage examples."
  },
  {
    id: "license",
    label: "License",
    points: 15,
    files: ["LICENSE", "LICENSE.md", "COPYING"],
    pass: "License found.",
    fail: "Add a license so people know how they can use the project."
  },
  {
    id: "gitignore",
    label: ".gitignore",
    points: 10,
    files: [".gitignore"],
    pass: ".gitignore found.",
    fail: "Add a .gitignore for generated files and dependency folders."
  },
  {
    id: "tests",
    label: "Tests",
    points: 15,
    files: ["test", "tests", "__tests__"],
    pass: "Test folder found.",
    fail: "Add at least one focused test or example check."
  },
  {
    id: "ci",
    label: "CI",
    points: 15,
    files: [".github/workflows"],
    pass: "GitHub Actions workflow folder found.",
    fail: "Add a GitHub Actions workflow so contributors can trust changes."
  },
  {
    id: "contributing",
    label: "Contributing Guide",
    points: 10,
    files: ["CONTRIBUTING.md", ".github/CONTRIBUTING.md"],
    pass: "Contributing guide found.",
    fail: "Add CONTRIBUTING.md with setup, test, and PR guidance."
  },
  {
    id: "package-metadata",
    label: "Package Metadata",
    points: 10,
    files: ["package.json", "pyproject.toml", "Cargo.toml", "go.mod", "composer.json"],
    pass: "Package metadata found.",
    fail: "Add package metadata for the language or ecosystem this project uses."
  },
  {
    id: "security",
    label: "Security Policy",
    points: 5,
    files: ["SECURITY.md", ".github/SECURITY.md"],
    pass: "Security policy found.",
    fail: "Consider adding SECURITY.md with responsible disclosure instructions."
  }
];
