# Contributing

Thanks for helping improve Repo Scout.

## Local Setup

```sh
npm install
npm test
node ./bin/repo-scout.js .
```

## Development Notes

- Keep the CLI dependency-free unless a dependency meaningfully improves the project.
- Add or update tests for behavior changes.
- Keep checks practical and easy to explain.
- Prefer clear messages over clever ones.

## Pull Requests

Before opening a pull request:

1. Run `npm test`.
2. Run `node ./bin/repo-scout.js .`.
3. Update the README when behavior or usage changes.

Small, focused pull requests are easiest to review.
