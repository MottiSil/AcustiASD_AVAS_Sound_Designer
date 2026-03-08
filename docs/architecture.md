# Architecture Overview

This document describes the high-level architecture of the
**AcustiASD AVAS Sound Designer (VST host) 2.0**.

---

## System Diagram

```
┌──────────────────────────────────────────────────────────┐
│                 AcustiASD_Host (JUCE 8 App)               │
│                                                          │
│  ┌─────────────────────────────────────────────────────┐ │
│  │  MainComponent                                      │ │
│  │  ┌───────────────────────────────────────────────┐  │ │
│  │  │  juce::WebBrowserComponent (WebView2 / WKWebView)│ │
│  │  │  → loads http://localhost:5173 (dev)            │ │
│  │  │  → or file:///dist/index.html (prod)            │ │
│  │  └───────────────────────────────────────────────┘  │ │
│  └─────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────┘
         ▲ native IPC (juce::WebBrowserComponent::Resource)
         │
┌────────┴─────────────────────────────────────────────────┐
│                  React Frontend (Vite)                    │
│  GlobalSafetyHUD  |  SynthWorkspace  |  TelemetryMappers │
│                   |  HomologationReport                   │
└──────────────────────────────────────────────────────────┘
         ▲ audio graph callbacks
         │
┌────────┴─────────────────────────────────────────────────┐
│            C-Major DSP Engine (Engine/)                   │
│   AVASSynth.cmajor  ·  TelemetryMapper.cmajor             │
└──────────────────────────────────────────────────────────┘
         ▲ VST3 plugin graph
         │
┌────────┴─────────────────────────────────────────────────┐
│             JUCE AudioPluginHost                          │
│   juce::AudioPluginInstance  ·  juce::AudioProcessorGraph│
└──────────────────────────────────────────────────────────┘
```

---

## Layer Responsibilities

| Layer       | Technology            | Responsibility                                    |
|-------------|-----------------------|---------------------------------------------------|
| **Host**    | JUCE 8 / C++20        | Window, audio device I/O, VST3 plugin graph       |
| **UI**      | React 18, Tailwind 3  | User-facing controls, routing, HUD                |
| **Engine**  | C-Major               | Real-time DSP synthesis and mapping kernels       |
| **docs**    | Markdown              | Architecture, ADRs, build guides                  |

---

## Key Design Decisions

1. **WebBrowserComponent as UI host** — Decouples the UI development cycle from
   the C++ host. The React app communicates with the JUCE layer via the
   `WebBrowserComponent` native resource handler.

2. **NEEDS_WEBVIEW2 = TRUE** — Ensures the Windows build fetches the
   `Microsoft.Web.WebView2` NuGet package automatically via CMake.

3. **C-Major for DSP** — Provides a safe, real-time-safe DSP sandbox without
   requiring manual SIMD or memory-management code.

4. **NVH Homologation** — The Homologation Report tab is designed to produce
   UN Reg. 138 / ISO 16254 pass/fail certificates directly from the host.
