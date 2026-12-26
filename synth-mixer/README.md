# Synth Mixer / Four Channel Console

[Standalone component](index.html) · [Runtime](synth-mixer.js) · [Stylesheet](synth-mixer.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a dependency-free classic DOM IIFE, not a registered custom element or importable class. The standalone HTML contains its required unique host id `#mixer`, stylesheet, existing original artwork reference, native controls and deferred runtime. There is no public mount/unmount API, and multiple copies in one document are unsupported because IDs and style selectors are page-level. Review [index.html](index.html) for the complete existing host structure. This guide is intentionally a static interface reference; it neither supplies a new musical sequence nor instructs execution of sound-generation or file-export actions.

The event contract can be integrated by a host observer registered before the existing component's own initialization where permitted. Read-only event observations do not require constructing new musical material. Avoid logging or transmitting pattern, pitch or other user-editable fields outside the intended local context. The source itself must not be executed as part of a documentation-only, no-audio/no-export verification pass when initialization or an action could generate musical material.

## Event contract

The component emits a bubbling CustomEvent named **`hibiki-mixer-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| playing | Boolean local transport state. |
| channels | Copied array of four configured objects with name:string, note:string, frequency:number, type:string, gain:number, pan:number, mute:boolean and derived effectiveGain:number. Exact pitch values intentionally not reproduced here. |

## Control behavior

### Editable mixer state

Four fixed channels Bass, Keys, Pad and Lead, each with existing source-defined tonal metadata, gain percent, pan and mute. Gain range0–100 step1, pan−100–100 step1. Native inputs update model and render; mute toggles boolean only, preserves requested gain; effectiveGain is zero when muted otherwise gain. Adjusting gain or pan whilst muted still saves the settings. At unmute projection again uses saved gain and pan. Pan output Centre for zero, magnitude and L/R otherwise. The meter's CSS height equals effectiveGain percent, not actual measured signal amplitude, clipping, RMS or decibels. It is meaningful even with transport off as preview of configured setting. State and narrative distinguish playing or off; count says channels unmuted with gain>0 when active, not measured output. Reset stops any sources then restores per-channel fixed defaults and range values. No mixer file input, audio recording, actual waveform analysis, external recording import or plugins.

### Shipped host contract

Retain #channels empty, #state, #play, #stop, #reset, #speech, #status. Runtime creates each section.channel including h2, small metadata, native .fader input, .pan input, .gain-out/.pan-out, .mute button and .meter span. Native fader/pan have aria-label name + gain or pan; mute aria-label Mute + name and aria-pressed tracks model. Source DOM scaffolding uses constant innerHTML for these controls and assigns textual metadata. Do not duplicate generated fields. Every render emits event including initial render, gain/pan/mute and transport changes; stopping or Reset may dispatch two observations. Channels copied shallowly; changes to event objects don't update actual internal channels. No public addChannel, replace oscillator, set frequency, audio graph injection or mount API. User-edited gain/pan are settings, not a music track file.

### Audio boundary, state and safety

Existing runtime creates an AudioContext and oscillator/stereo panner/gain branches only when explicit Play is activated. It applies current configured effective gain and normalized pan and updates them when state changes. Stop mutes master and attempts stop/disconnect of each node; pagehide invokes stop then closes existing context. If audio unavailable, runtime stops and reports error. The documented mixer may show modeled settings with no actual audio. No autoplay on load, and documentation-only work must not execute the Play branch, generate or play a tone, or reproduce the fixed pitch configuration. Silent test doubles can assess control lifecycle but cannot validate output levels, perceived stereo image, sound quality, hardware availability, or autoplay permission. No such test was executed here.

### Accessibility and troubleshooting

The native sliders and mute buttons use accessible names, output percentages and directional text, and pressed state. Meter is aria-hidden because it is purely modeled visual amplitude setting. The actual UI status shows ready/no sound until Play, current state, and sound stopped/error; reduced-motion CSS doesn't alter settings. If meter zero while fader>0, inspect mute; if meter nonzero while off, correct preview state, not evidence of sound playing. Reset stops and reinstates defaults independently of previous edit. A failed audio context can leave state Off with settings still editable. Do not interpret the configured gain percentage as actual acoustic output. No microphone or network service is used; local modeled values and tonal metadata should nevertheless be treated as private creative context if integrating a host. This guide's static validation confirms source syntax only, not real audio behavior.

## Verification

The existing [component-specific browser test](../tools/test-mixer.cjs) contains assertions for:

- Existing suite covers four channels, native gain and pan settings, mute/effective meter, reset and layout checks.
- Play-related source tests (where present) are not executed; do not infer a successful real audio output or audio safety validation.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, MIDI/JSON music export, registry submission, or accessibility certification is claimed here. Static syntax checks do not execute JavaScript or assess audibility. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/hibiki-synth-mixer`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [night-audio-engineer.webp](assets/night-audio-engineer.webp).

The baseline manifest combines executable code and artwork. Public npm remains deferred, and this document does not clear executable sound synthesis, embedded musical material, or music exports for redistribution. A separately reviewed distribution must preserve original source provenance and exclude artwork and any non-cleared musical material; the package name alone confers no rights. No new artifact is prepared or publication asserted.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
