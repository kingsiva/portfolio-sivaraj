---
title: "NeuraSynth"
client: "Synth Labs"
year: "2025"
role: "UI/UX Designer"
tags: ["AI Audio", "Dashboard", "Interface Design", "Dark Aesthetics"]
summary: "A generative audio synthesizer that maps neural-network nodes to auditory harmonics. Features an organic dark UI with custom canvas wave visualizers and physical-modeling sound synthesis."
image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&w=1200&q=80"
accent: "oklch(0.62 0.28 310)"
github: "https://github.com/sivaraj/neurasynth"
demo: "https://neurasynth.audio"
---

### The Vision
Generative music often lacks human touch and visual connection. NeuraSynth translates abstract neural networks into real-time sound design. The UI needed to feel biological, premium, and deeply interactive—representing sound waves not just as lines, but as dynamic energy fields.

### Key Contributions
1. **Interactive Node Web**: Crafted an interactive SVG-canvas hybrid network where dragging nodes morphs oscillator frequencies and filter cutoffs.
2. **Organic Waveforms**: Designed a custom WebGL shader program rendering audio-reactive ribbons that warp and shift in response to synthetic audio output.
3. **Immersive Dark System**: Set up a carefully balanced OKLCH dark scheme, avoiding pure blacks, to keep contrast readable during hours of sound design sessions in dark studio environments.

### Technical Stack & Performance
- Built WebAudio API synthesis engines driven by real-time neural network node calculations.
- Optimized WebGL rendering to prevent CPU thrashing, preserving audio thread scheduling.
- Implemented state persistence for audio nodes, allowing instant snapshot sharing.
