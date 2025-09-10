# Build and Compile Guide

How to build the Calculator application for distribution on each platform.

## Prerequisites

- Node.js 18+ and npm
- Platform-specific build tools (see below)

## Quick Build

```bash
# Install dependencies
npm install

# Build for your current platform
npm run build

# Build for a specific platform
npm run build-mac
npm run build-win
npm run build-linux
```

## Full Multi-Platform Build

```bash
npm run dist:maximum
```

This runs `npm run build` followed by electron-builder for every supported platform and architecture combination:
- macOS: DMG for x64 and arm64
- Windows: NSIS and ZIP for x64 and ia32
- Linux: AppImage, DEB, RPM, Snap for x64

## Build Output

All build artifacts land in `dist/`:

```
dist/
  Calculator-1.0.0.dmg              # macOS Intel
  Calculator-1.0.0-arm64.dmg        # macOS Apple Silicon
  Calculator Setup 1.0.0.exe        # Windows x64 NSIS
  Calculator-1.0.0-ia32.exe         # Windows x86 NSIS
  Calculator-1.0.0.AppImage         # Linux AppImage
  calculator_1.0.0_amd64.deb        # Debian package
  calculator-1.0.0-1.x86_64.rpm     # RPM package
  calculator_1.0.0_amd64.snap       # Snap package
```

## Platform Build Tools

### macOS

```bash
xcode-select --install
```

### Windows

Install Visual Studio Build Tools with Windows 10 SDK.

### Linux (Ubuntu/Debian)

```bash
sudo apt-get install build-essential libgtk-3-dev libnotify-dev \
  libnss3-dev libxss1-dev libxtst6-dev xdg-utils
```

### Linux (Fedora)

```bash
sudo dnf install gcc-c++ gtk3-devel libnotify-devel nss-devel \
  libXScrnSaver-devel xdg-utils atk at-spi2-atk libdrm \
  libXcomposite libXcursor libXdamage libXrandr libgbm \
  libxkbcommon alsa-lib
```

## Build Configuration

Build settings live in `package.json` under the `"build"` key. Key fields:

- `appId`: `com.calculator.electron`
- `productName`: `Calculator`
- `electronVersion`: `27.3.11` (pinned in build config)
- `directories.output`: `dist`
- `files`: `src/**/*`
- `mac.identity`: `null` (unsigned, set your Developer ID for production)
- `nsis.oneClick`: `false` (lets users choose install directory)

## Build Scripts

| Script | What it does |
|--------|-------------|
| `npm run build` | electron-builder for current platform |
| `npm run build-mac` | macOS DMG (x64 + arm64) |
| `npm run build-win` | Windows NSIS + ZIP (x64 + ia32) |
| `npm run build-linux` | Linux AppImage + DEB + RPM + Snap (x64) |
| `npm run dist` | electron-builder with `--publish=never` |
| `npm run pack` | electron-builder `--dir` (unpacked, for testing) |
| `npm run dist:maximum` | All platforms, all architectures |
| `npm run build-clean` | Build via `compile-build-dist.sh` |

## Compile Script

`scripts/compile-build-dist.sh` wraps the build process with cleanup and validation. It can be invoked directly or through `npm run build-clean`.

## Troubleshooting Builds

**Build fails with native module errors:**
```bash
npm run postinstall   # Rebuilds native deps for Electron
```

**Icon generation errors:**
```bash
# Ensure icon source files exist
ls assets/icons/icon.png
ls assets/icons/icon.icns
ls resources/icons/icon-256.png
```

**Clean rebuild:**
```bash
rm -rf dist/ node_modules/
npm install
npm run build
```

## CI/CD

The GitHub Actions workflow at `.github/workflows/ci.yml` runs builds on push to main/master/develop. Tagged pushes trigger the `build-release` job which builds on macOS, Windows, and Ubuntu, then uploads artifacts to GitHub.
