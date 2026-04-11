# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-09-13

### Added
- Initial release of electron-calculator
- Core calculator functions (addition, subtraction, multiplication, division)
- Beautiful dark-themed UI with modern design
- Full keyboard support for all operations
- Mouse-based operation with visual feedback
- Cross-platform support (macOS, Windows, Linux)
- Precision handling for calculations
- Error handling for invalid operations
- Window management with proper scaling
- Build configurations for all platforms

### Tech Stack
- Electron 39.0.0
- React 19.2.0
- TypeScript 5.9.3
- Vite 7.1.12
- ESLint + Prettier for code quality

---

## [1.0.1] - 2026-03-07

### Documentation Standardization
- Moved `docs/SECURITY.md` to root `SECURITY.md` (correct governance location)
- Moved `docs/CODE_OF_CONDUCT.md` to root `CODE_OF_CONDUCT.md`
- Archived duplicate docs: `docs/CHANGELOG.md`, `docs/CONTRIBUTING.md`, `docs/TECHSTACK.md`, `docs/BUILD_COMPILE.md`, `docs/WORKFLOW.md`, `docs/QUICK_START.md`, `docs/DOCUMENTATION_INDEX.md`
- Archived report files: `REPO_AUDIT_REPORT.md`, `VERSION_MAP.md`
- Rewrote `AGENTS.md` with real AI agent interaction guide (was a CLAUDE.md copy)
- Expanded `CONTRIBUTING.md` with actual dev setup commands and code conventions
- Fixed `CODE_OF_CONDUCT.md` maintainer name typo ("Jasonn" → "Jason")
- Updated `LICENSE` copyright to "2026 Jason Paul Michaels"
- Rebuilt `docs/README.md` with accurate links to all existing docs
- All 15 standard documentation files now present and accurate

## [1.0.2] - 2026-03-11

### Security Fixes
- Replaced deprecated `new-window` event with `setWindowOpenHandler` (Electron security best practice)
- Added channel whitelist to `removeAllListeners` in preload.js (prevents arbitrary channel removal)
- Removed Google Fonts CDN import from CSS (eliminates external network dependency)
- Archived legacy `electron-calc/` folder to AI-Pre-Trash (removed all legacy security issues)

### Resolved Security Audit Findings
- C2 (CRITICAL): Legacy onclick handlers in electron-calc/ — archived
- W1-W4 (WARNING): All legacy CSP, preload exposure, unused API issues — archived
- W5 (WARNING): Deprecated new-window event — fixed
- W8 (WARNING): Unrestricted removeAllListeners — fixed with whitelist

## [Unreleased]

### Planned
- Additional mathematical operations (percentage, square root, etc.)
- History tape feature
- Scientific mode
- Custom themes
- Memory functions
