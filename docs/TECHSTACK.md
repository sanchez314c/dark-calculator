# Tech Stack

Complete technology breakdown for the Calculator application.

## Runtime

| Technology | Version | Role |
|-----------|---------|------|
| Electron | 39.0.0 | Desktop application shell, provides BrowserWindow + Node.js main process |
| Node.js | 18+ | Main process runtime, IPC server, app lifecycle |
| Chromium | (bundled with Electron) | Renderer process, renders HTML/CSS/JS UI |

## Languages

| Language | Usage |
|----------|-------|
| JavaScript (ES6+) | All application logic. Main process uses CommonJS (`require`), renderer uses vanilla ES6 |
| HTML5 | Single-page UI in `src/renderer/index.html` |
| CSS3 | Neo-Noir Glass Monitor design system with CSS custom properties, Grid, Flexbox, glassmorphism |

## Build and Packaging

| Tool | Version | Purpose |
|------|---------|---------|
| electron-builder | 26.0.12 | Packages Electron app into DMG, NSIS, AppImage, DEB, RPM, Snap |
| npm | 9+ | Package manager and script runner |

## Code Quality

| Tool | Version | Purpose |
|------|---------|---------|
| ESLint | 9.38.0 | Linting with flat config (`eslint.config.js`) |
| Prettier | 3.6.2 | Code formatting |
| TypeScript | 5.9.3 | Type checking via `tsconfig.json` (source is plain JS, TS used for `--noEmit` checks) |
| @typescript-eslint | 8.46.2 | TypeScript-aware ESLint rules |

## Architecture Pattern

The app follows Electron's multi-process architecture:

```
Main Process (Node.js / CommonJS)
  main.cjs  ->  app lifecycle, BrowserWindow, Menu, IPC handlers
  preload.js -> contextBridge, exposes electronAPI to renderer

Renderer Process (Chromium / Vanilla JS)
  index.html -> UI structure, button grid
  calculator.js -> Calculator class, all arithmetic + display logic
  styles.css -> Neo-Noir Glass design tokens + component styles
```

## Security Stack

- `contextIsolation: true` -- renderer cannot access Node.js globals
- `nodeIntegration: false` -- no `require()` in renderer
- `enableRemoteModule: false` -- remote module disabled
- CSP header: `default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'`
- IPC goes through `preload.js` contextBridge only

## Design System

The CSS uses the **Neo-Noir Glass Monitor** design language:

- Dark void background (`#0a0b0e`)
- Glassmorphism via `backdrop-filter: blur()` + semi-transparent backgrounds
- Teal accent color (`#14b8a6`) for operators and primary actions
- Inter font family
- CSS custom properties for all design tokens (colors, spacing, radii, shadows)
- Responsive breakpoints at 420px width and 650px height
- Accessibility: `prefers-contrast`, `prefers-reduced-motion`, `:focus-visible`

## CI/CD

- GitHub Actions workflow at `.github/workflows/ci.yml`
- Runs on push to main/master/develop and on PRs
- Matrix build: Node 18.x and 20.x on ubuntu-latest
- Tagged pushes trigger multi-platform release builds (macOS, Windows, Ubuntu)
- Security audit job runs `npm audit --audit-level high`

## What is NOT Used

Despite being listed as devDependencies, the following are not actively used in the source code (they were included for potential future use):
- React / ReactDOM -- UI is vanilla HTML/JS, not React
- Vite -- the app loads HTML files directly, no bundling step
