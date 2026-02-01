# AGENTS.md — AI Agent Interaction Guide

This file tells AI agents how to work with the electron-calculator codebase.

## Project Summary

A frameless Electron desktop calculator with a Neo-Noir Glass Monitor UI. No build step required to run — all source is plain HTML/CSS/JS loaded directly by Electron.

## Files to Read First

1. `src/main/main.cjs` — Electron main process: window creation, IPC handlers, menu setup
2. `src/main/preload.js` — contextBridge API exposed to renderer (`window.electronAPI`)
3. `src/renderer/js/calculator.js` — `Calculator` class: all arithmetic logic, input handling, display management
4. `src/renderer/index.html` — UI structure: button layout, display elements, data attributes
5. `src/renderer/css/styles.css` — Neo-Noir Glass design tokens and component styles
6. `package.json` — scripts, electron-builder config, dependencies

## Architecture

```
Main Process (Node.js)
  src/main/main.cjs       — app lifecycle, BrowserWindow, IPC server
  src/main/preload.js     — secure contextBridge (window.electronAPI)

Renderer Process (Chromium)
  src/renderer/index.html — UI shell
  src/renderer/css/styles.css
  src/renderer/js/calculator.js — Calculator class (all logic lives here)
```

The main entry point is `src/main/main.cjs` (not `main.js` — that's an older draft).

## IPC Contract

| Direction | Channel | Description |
|-----------|---------|-------------|
| Renderer → Main | `close-window` | Closes the window |
| Renderer → Main | `minimize-window` | Minimizes the window |
| Renderer → Main | `maximize-window` | Toggles maximize |
| Main → Renderer | `copy-display` | Copy current display value |
| Main → Renderer | `paste-to-display` | Paste clipboard number |
| Main → Renderer | `clear-calculator` | Trigger C (clear) |
| Invoke | `get-version` | Returns `app.getVersion()` |

## Calculator Logic Key Points

- `Calculator` class in `calculator.js` instantiated on `DOMContentLoaded`
- Input limit: 15 digits max (`currentInput.length < 15`)
- Division by zero shows "Cannot divide by zero" error for 2 seconds then auto-clears
- Results ≥1e15 or <1e-10 displayed in scientific notation via `toExponential(6)`
- Button clicks use `data-number` and `data-action` attributes — no IDs on buttons
- Keyboard mappings: `*` → `multiply`, `/` → `divide`, `Enter`/`=` → `equals`

## How to Run

```bash
npm install
./run-source-linux.sh   # Linux
./run-source-macos.sh   # macOS
run-source-windows.bat  # Windows

# Or directly:
npm run dev             # with DevTools
npm start               # production mode
```

## Do NOT Modify

- `src/main/main.js` — legacy draft, the active entry is `main.cjs`
- `archive/` — timestamped backups, leave alone
- `package.json` `"main"` field — must stay `src/main/main.cjs`

## Adding Calculator Operations

1. Add button to `src/renderer/index.html` with `data-action="<name>"`
2. Handle `case '<name>'` in `Calculator.handleAction()` in `calculator.js`
3. Add keyboard mapping in `Calculator.handleKeyPress()` if needed
4. Style the button in `styles.css` following existing class patterns

## Adding IPC Features

1. Add `ipcMain.handle()` or `ipcMain.on()` in `src/main/main.cjs`
2. Expose via `contextBridge.exposeInMainWorld` in `src/main/preload.js`
3. Call `window.electronAPI.<method>()` from `calculator.js`

## Build

```bash
npm run build           # current platform
npm run build-linux     # Linux: AppImage, deb, rpm, snap
npm run build-mac       # macOS: dmg (x64 + arm64)
npm run build-win       # Windows: nsis + zip (x64 + ia32)
npm run dist:maximum    # all platforms and architectures
```

Output goes to `dist/`.

## Security Boundaries

- `nodeIntegration: false` in renderer — no direct Node.js access
- `contextIsolation: true` — renderer cannot access main process globals
- CSP: `default-src 'self'; script-src 'self'` — no external scripts
- All IPC goes through `preload.js` contextBridge only
