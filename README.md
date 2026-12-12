# Repo Scout

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-FFDD00?logo=buymeacoffee&logoColor=black)](https://buymeacoffee.com/yotam1001)

Repo Scout is a tiny command-line checker for open-source repository basics. It scans a project folder, gives it a 0-100 readiness score, and points out missing pieces such as a README, license, tests, CI, and contribution guide.

It is intentionally small, dependency-free, and easy to run in local projects or CI.

## Features

- Scores common open-source project essentials.
- Prints friendly terminal output by default.
- Supports JSON output for automation.
- Can fail CI when a repository falls below a minimum score.
- Runs on Node.js 18 or newer with no runtime dependencies.

## Install

Run from GitHub without installing:

```sh
npx github:yotam1001/repo-scout
```

Install globally from GitHub:

```sh
npm install --global github:yotam1001/repo-scout
repo-scout
```

For local development from this repository:

```sh
npm install
npm test
node ./bin/repo-scout.js .
```

## Usage

Check the current directory:

```sh
repo-scout
```

Check another repository:

```sh
repo-scout ../my-project
```

Output JSON:

```sh
repo-scout . --json
```

Fail if the score is below 80:

```sh
repo-scout . --fail-under 80
```

## Checks

Repo Scout currently checks for:

- README
- License
- `.gitignore`
- Tests folder
- GitHub Actions workflow folder
- Contributing guide
- Package metadata
- Security policy

Each check has a point value, and the total is normalized to a 0-100 score.

## Example Output

```text
Repo Scout score: 85/100
Scanned: /path/to/project

Checks:
  OK README (20 pts): found README.md
  OK License (15 pts): found LICENSE
  !! Security Policy (5 pts): Consider adding SECURITY.md with responsible disclosure instructions.
```

## CI Example

Add Repo Scout to a GitHub Actions workflow:

```yaml
name: Repo Health

on: [push, pull_request]

jobs:
  repo-scout:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
      - run: npx github:yotam1001/repo-scout . --fail-under 80
```

## Contributing

Contributions are welcome. See [CONTRIBUTING.md](CONTRIBUTING.md) for local setup and contribution guidelines.

## License

MIT. See [LICENSE](LICENSE).
