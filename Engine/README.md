# Engine — C-Major DSP Kernels

This directory contains the **C-Major** DSP patch source files used by the
AcustiASD 2.0 audio engine.

## What is C-Major?

[C-Major](https://www.softube.com/c-major) is a domain-specific language for
writing real-time DSP algorithms. Patches compiled from C-Major are loaded by
the JUCE host at run time as shared libraries or statically linked kernels.

## Directory layout (planned)

```
Engine/
├── Patches/          # .cmajor source patches
│   ├── AVASSynth.cmajor
│   └── TelemetryMapper.cmajor
└── Kernels/          # Compiled kernel output (gitignored)
```

## Building patches

Install the C-Major toolchain, then from this directory run:

```bash
cmaj build Patches/AVASSynth.cmajor --output Kernels/
```
