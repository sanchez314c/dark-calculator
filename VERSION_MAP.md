# Version Map

Maps the relationships between project version, dependencies, and platform targets.

## Current Release: v1.0.0

| Component | Version | Notes |
|-----------|---------|-------|
| electron-calculator | 1.0.0 | Current stable release |
| Electron | 39.0.0 | Desktop framework |
| Node.js | 18+ | Runtime requirement |
| electron-builder | 26.0.12 | Packaging and distribution |
| ESLint | 9.38.0 | Linting |
| Prettier | 3.6.2 | Formatting |
| TypeScript | 5.9.3 | Type checking (config only, source is JS) |

## Dev Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| @eslint/js | ^9.38.0 | ESLint core |
| @types/node | ^24.9.2 | Node.js type definitions |
| @typescript-eslint/eslint-plugin | ^8.46.2 | TS linting rules |
| @typescript-eslint/parser | ^8.46.2 | TS parser for ESLint |
| eslint-config-prettier | ^10.1.8 | Disables ESLint rules that conflict with Prettier |
| eslint-plugin-prettier | ^5.5.4 | Runs Prettier as ESLint rule |
| vite | ^7.1.12 | Build tool (available but not used at runtime) |

## Platform Build Targets

| Platform | Architectures | Formats |
|----------|--------------|---------|
| macOS | x64, arm64 | DMG |
| Windows | x64, ia32 | NSIS, ZIP |
| Linux | x64 | AppImage, DEB, RPM, Snap |

## Entry Points

| Context | File | Format |
|---------|------|--------|
| Electron main | `src/main/main.cjs` | CommonJS |
| Preload | `src/main/preload.js` | CommonJS |
| Renderer | `src/renderer/index.html` | HTML + vanilla JS |
| package.json `"main"` | `src/main/main.cjs` | -- |

## Node Version Constraint

The `.nvmrc` file pins Node.js to version `22`. The minimum supported version for development is 18.

## Version History

| Version | Date | Summary |
|---------|------|---------|
| 1.0.0 | 2024-09-13 | Initial release with basic arithmetic, dark UI, cross-platform builds |
| 1.0.1 | 2026-03-07 | Documentation standardization |
