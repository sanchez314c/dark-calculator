# Project: electron-calculator

## Overview
Modern Desktop Calculator - Clean, fast, and intuitive calculations. A beautiful, professional calculator designed for modern desktops with an elegant dark interface.

## Tech Stack
- **Framework**: Electron 39.0.0
- **UI Library**: React 19.2.0
- **Language**: TypeScript 5.9.3
- **Build Tool**: Vite 7.1.12
- **Packaging**: electron-builder 26.0.12
- **Platforms**: macOS, Windows, Linux

## Development Commands
- **Install Dependencies**: `npm install`
- **Run Development**: `npm run dev`
- **Run Source (Linux)**: `./run-source-linux.sh`
- **Run Source (macOS)**: `./run-source-macos.sh`
- **Run Source (Windows)**: `run-source-windows.bat`
- **Build**: `npm run build`
- **Build All Platforms**: `npm run dist:maximum`
- **Lint**: `npm run lint`
- **Type Check**: `npm run type-check`
- **Format**: `npm run format`
- **Quality Check**: `npm run quality-check`

## Key Files
- **Entry Point**: `src/main/main.cjs`
- **Main Process**: `src/main/`
- **Renderer (UI)**: `src/renderer/`
- **Config**: `tsconfig.json`, `package.json`, `eslint.config.js`
- **Icons**: `build_resources/icons/`
- **Documentation**: `/docs/`

## Project Structure
```
├── src/                    # Source code
│   ├── main/              # Electron main process
│   ├── renderer/          # React UI components
│   └── shared/            # Shared utilities
├── build_resources/        # Icons and screenshots
├── docs/                   # Comprehensive documentation
├── scripts/                # Build and utility scripts
├── config/                 # Configuration files
└── package.json            # Project metadata
```

## Features
- Core calculator operations (+, -, ×, ÷)
- Full keyboard and mouse support
- Error handling for division by zero
- Precision handling for results
- Cross-platform builds (dmg, exe, AppImage, deb, rpm, snap)
- Resizable window with proper scaling

## Repository Metadata
- **Author**: Jason Michaels (sanchez314c)
- **GitHub**: https://github.com/sanchez314c/calculator
- **License**: MIT
- **Version**: 1.0.0

## Notes
- Project follows Electron best practices
- Comprehensive documentation suite in /docs/
- Build outputs go to /dist/
- Archive folder contains timestamped backups
- Run scripts support direct source execution without building
