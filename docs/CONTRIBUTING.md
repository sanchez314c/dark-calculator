# Contributing to electron-calculator

Thanks for your interest in contributing.

## Development Setup

```bash
git clone https://github.com/sanchez314c/calculator.git
cd calculator
npm install
```

Run from source (no build required):

```bash
./run-source-linux.sh   # Linux
./run-source-macos.sh   # macOS
run-source-windows.bat  # Windows

# Or via npm:
npm run dev             # opens DevTools automatically
npm start               # standard run
```

## Code Conventions

**JavaScript:**
- ES6+ syntax, camelCase for variables and methods
- Class-based patterns — the main `Calculator` class in `calculator.js` handles all logic
- Buttons use `data-number` and `data-action` HTML attributes — not IDs
- Keep input handling in `handleKeyPress()` and `handleAction()` — don't add new event listeners outside these methods

**CSS:**
- Design tokens in `:root` — use existing CSS variables, don't hardcode colors or sizes
- Follow the Neo-Noir Glass pattern: `backdrop-filter`, glass borders, teal accent (`--accent-teal`)
- New button types should follow one of the existing classes: `btn-number`, `btn-operator`, `btn-function`

**HTML:**
- Button layout is a 4-column CSS grid in `.buttons-grid`
- Keep semantic structure: `data-number` for digits, `data-action` for operations

## Code Quality

```bash
npm run lint            # ESLint + auto-fix
npm run type-check      # TypeScript type check
npm run format          # Prettier format
npm run quality-check   # lint + validate
```

## Submitting Changes

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-change`
3. Make your changes and test on your platform
4. Commit with a clear message: `git commit -m 'Add percentage operation'`
5. Push and open a Pull Request using the PR template

## Reporting Bugs

Use the [bug report template](.github/ISSUE_TEMPLATE/bug_report.md). Include:
- OS and version
- Calculator version (shown in footer)
- Steps to reproduce
- Expected vs actual result

## Requesting Features

Use the [feature request template](.github/ISSUE_TEMPLATE/feature_request.md).

## Code of Conduct

This project follows the [Code of Conduct](CODE_OF_CONDUCT.md). By contributing, you agree to uphold it.
