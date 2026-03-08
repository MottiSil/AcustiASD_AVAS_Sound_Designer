# AcustiASD AVAS Sound Designer (VST host) 2.0

> Proprietary NVH homologation tool and AVAS Sound Designer.  
> VST host shell built with **JUCE 8**, UI with **React + Tailwind**, DSP kernels in **C-Major**.

---

## Tech Stack

| Layer      | Technology                          | Version |
|------------|-------------------------------------|---------|
| Host       | C++20, JUCE (CMake)                 | JUCE 8  |
| Frontend   | React, TypeScript, Tailwind CSS, Vite | React 18 / Vite 5 |
| DSP Engine | C-Major patches                     | latest  |
| Build      | CMake                               | ≥ 3.22  |

---

## Repository Layout

```
AcustiASD_AVAS_Sound_Designer/
├── Host/                  # JUCE 8 C++ application
│   ├── CMakeLists.txt
│   ├── MainComponent.h
│   └── MainComponent.cpp
├── UI/                    # React / Tailwind frontend
│   ├── src/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   ├── main.tsx
│   │   └── components/
│   │       └── GlobalSafetyHUD.tsx
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── vite.config.ts
├── Engine/                # C-Major DSP kernels
│   └── README.md
├── docs/                  # Architecture & ADRs
│   └── architecture.md
├── .gitignore
└── README.md
```

---

## Building the C++ Host

### Prerequisites

| Requirement | Notes |
|-------------|-------|
| CMake ≥ 3.22 | `brew install cmake` / winget install cmake |
| C++20 compiler | Clang 16+, GCC 13+, or MSVC 2022 |
| Git | Required by FetchContent to pull JUCE 8 |
| **Windows only** | Visual Studio 2022 + "Desktop development with C++" workload |
| **macOS only** | Xcode 15+ command-line tools |

### Configure & Build

```bash
# 1. Enter the Host directory
cd Host

# 2. Configure (CMake will fetch JUCE 8 automatically)
cmake -B build -DCMAKE_BUILD_TYPE=Release

# 3. Compile
cmake --build build --config Release

# The resulting binary lives at:
#   macOS: build/AcustiASD_Host_artefacts/Release/AcustiASD 2.0.app
#   Windows: build\AcustiASD_Host_artefacts\Release\AcustiASD 2.0.exe
```

> **Windows note:** The `NEEDS_WEBVIEW2 TRUE` flag in `CMakeLists.txt`
> triggers automatic download of the `Microsoft.Web.WebView2` NuGet package.
> Ensure NuGet is accessible (Visual Studio installs it automatically).

---

## Starting the React Dev Server

### Prerequisites

| Requirement | Notes |
|-------------|-------|
| Node.js ≥ 18 | `brew install node` / [nodejs.org](https://nodejs.org) |
| npm ≥ 9 | Bundled with Node.js |

### Install & Run

```bash
# 1. Enter the UI directory
cd UI

# 2. Install dependencies
npm install

# 3. Start the Vite dev server on http://localhost:5173
npm run dev
```

The JUCE host loads `http://localhost:5173` by default (see
`Host/MainComponent.cpp` → `kUIUrl`).

### Production Build

```bash
cd UI
npm run build      # outputs to UI/dist/
```

Then update `kUIUrl` in `MainComponent.cpp` to:
```cpp
constexpr const char* kUIUrl = "file:///path/to/UI/dist/index.html";
```

---

## Architecture

See [`docs/architecture.md`](docs/architecture.md) for a detailed system
diagram and design decisions.

---

## Compliance

This tool is designed to assist with **UN Regulation No. 138** and
**ISO 16254** Acoustic Vehicle Alerting System (AVAS) homologation.
It is not a certified test instrument — always verify results with
accredited laboratory equipment.
