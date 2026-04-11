# Dark Calculator

> Modern desktop calculator with a Neo-Noir Glass Monitor dark theme

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Electron](https://img.shields.io/badge/Electron-39.0.0-47848F?logo=electron)](https://www.electronjs.org/)
[![Platform](https://img.shields.io/badge/Platform-macOS%20|%20Windows%20|%20Linux-lightgrey)](https://github.com/sanchez314c/dark-calculator/releases)

<p align="center">
  <img src="resources/screenshots/main-app-window.png" alt="Dark Calculator" width="700">
</p>

A sleek, frameless desktop calculator with a floating glass dark theme, teal accents, full keyboard support, and 8-bit pixel art style. Built with Electron for macOS, Windows, and Linux.

## Features

- Basic arithmetic: addition, subtraction, multiplication, division
- Full keyboard support (0-9, +, -, *, /, Enter, Escape, Backspace)
- Frameless transparent window with Neo-Noir Glass Monitor design
- About modal with app info, version, and GitHub link
- Copy/paste display values
- High-precision calculations with proper rounding
- Cross-platform (macOS, Windows, Linux)

## Quick Start

```bash
git clone https://github.com/sanchez314c/dark-calculator.git
cd dark-calculator
npm install
npm start
```

### Run from Source

```bash
# Linux
./run-source-linux.sh

# macOS
./run-source-mac.sh

# Windows
run-source-windows.bat
```

### Build

```bash
# Build for current platform
./scripts/compile-build-dist.sh

# Or use npm
npm run build-linux
npm run build-mac
npm run build-win
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| 0-9 | Number input |
| +, -, *, / | Operations |
| Enter or = | Calculate |
| Escape | Clear |
| Backspace | Delete last digit |
| . | Decimal point |

## Project Structure

```
dark-calculator/
├── src/
│   ├── main/           # Electron main process
│   │   ├── main.cjs    # Window creation, IPC handlers
│   │   └── preload.js  # Context bridge
│   └── renderer/       # UI
│       ├── index.html   # Calculator layout + About modal
│       ├── css/styles.css
│       └── js/calculator.js
├── resources/
│   ├── icons/          # App icons (png, ico, icns)
│   └── screenshots/    # App screenshots
├── scripts/
│   └── compile-build-dist.sh
├── run-source-linux.sh
├── run-source-mac.sh
└── run-source-windows.bat
```

## License

MIT License - see [LICENSE](LICENSE) for details.

---

**Dark Calculator v1.0.0** - Jason Paul Michaels
