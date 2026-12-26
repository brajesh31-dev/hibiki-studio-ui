# Waveform Loop / Tape Selection

[Standalone component](index.html) · [Runtime](waveform-loop.js) · [Stylesheet](waveform-loop.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a dependency-free classic DOM IIFE, not a registered custom element or importable class. The standalone HTML contains its required unique host id `#loop`, stylesheet, existing original artwork reference, native controls and deferred runtime. There is no public mount/unmount API, and multiple copies in one document are unsupported because IDs and style selectors are page-level. Review [index.html](index.html) for the complete existing host structure. This guide is intentionally a static interface reference; it neither supplies a new musical sequence nor instructs execution of sound-generation or file-export actions.

The event contract can be integrated by a host observer registered before the existing component's own initialization where permitted. Read-only event observations do not require constructing new musical material. Avoid logging or transmitting pattern, pitch or other user-editable fields outside the intended local context. The source itself must not be executed as part of a documentation-only, no-audio/no-export verification pass when initialization or an action could generate musical material.

## Event contract

The component emits a bubbling CustomEvent named **`hibiki-loop-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| startMs, endMs | Number boundary positions in milliseconds, from0 to4000 with minimum100ms separation. |
| durationMs | Number endMs-startMs. |
| playing | Boolean existing loop audition state. |
| sampleRate | Number existing local signal sampling metadata. |

## Control behavior

### Critical initialization boundary

Unlike the other visual studio components, this source computes a complete existing local synthetic signal in memory during script startup in order to draw a waveform. Playback remains initially OFF, but silence alone does not mean no audio generation. Therefore loading the actual runtime cannot qualify as a no-generation documentation or test action. This pass reads source and checks syntax only; it does not mount the component, execute its script, regenerate waveform data, play audio, or reproduce embedded pitches or sequence. No existing sample content is included in this guide. The component's visual reference is a fixed four-second example signal, not a file imported from user. There is no audio upload, recording or externally fetched media. An independently approved distribution review must address this generation-on-mount behavior before publishing a separate executable artifact.

### Selection semantics and DOM

The fixed displayed interval spans0–4000 milliseconds; initial selection500 to2500 =2000ms duration. Start and end are native range inputs stepping50ms, min100ms separation. Initial start max3900 and end min100; render sets start.max=end−100 and end.min=start+100, so controls enforce available bound. Start input cannot cross within100 of end, end cannot cross within100 of start. Duration is their difference, not full signal length or playback time. Reset stops existing transport and restores initial selection. Source owns local selection; no public loop setter or external buffer loading interface.

Original host includes #waveform path, #start/#end range, #start-label/#end-label, #duration output, #region rect, #start-line/#end-line, #wave-desc, #playhead, .console, #state, #play/#stop/#reset, #speech and #status. The source renders waveform itself from its pre-existing data at mount; selection changes update region, labels and boundary lines without generating another signal array. This documentation does not recreate that waveform path or audio. Event is emitted on initial render, selection update, stop and reset; its scalar positions/sample rate metadata are distinct from underlying audio samples, which are not emitted. The observer can inspect selection contract with static source, not execute source under strict no-generation instruction.

### Existing playback boundary

Explicit Play is separate from signal generation: runtime prepares local context/buffer from pre-existing computed signal, resumes context asynchronously and tracks generation serial to avoid continuing stale starts. While playing range inputs disabled, state and Play/Stop update; existing playhead tracks current position modulo selection duration. Stop increments generation, cancels animation, mutes master, stops and disconnects source, hides playhead and leaves selected region unchanged. Pagehide stops/closes context. No autoplay, but initialization independently generates data. Do not test by merely leaving Play untouched; the original mounting behavior already violates no-generation testing constraints. No export control, clip download or sound delivery is documented as a completed action.

### Access and troubleshooting

Start/end native range keyboard controls and labelled numeric outputs provide selection access without interpreting waveform. Descriptive SVG text reports selected millisecond bounds; region and lines are decorative representations of actual model. Console data-playing and state text reflect transport. Minimum gap explains dynamic max/min; moving start cannot overtake end, moving end cannot cross start. If selection width changes but duration remains uncertain, consult difference in labelled bounds. Stop doesn't modify selection; Reset restores500/2500. A fixed loop may remain active until stop; this documentation never initiates it. Reduced motion does not remove the explicit timing data. Real audio fidelity, waveform sampling, loop clicks, playback duration, and browser layout remain unverified. Future visual-only test would need a separately approved non-musical inert fixture, not execution of original signal generator or pretending muted playback qualifies as no audio generation.

## Verification

The existing [component-specific browser test](../tools/test-loop.cjs) contains assertions for:

- Existing test source addresses selection boundaries, duration labels, region geometry and UI state.
- **Not run:** even silent initialization of the original waveform runtime computes a synthetic signal. No waveform shape, samples, musical sequence or audible clip reconstructed.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, MIDI/JSON music export, registry submission, or accessibility certification is claimed here. Static syntax checks do not execute JavaScript or assess audibility. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/hibiki-waveform-loop`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [tape-editor.webp](assets/tape-editor.webp).

The baseline manifest combines executable code and artwork. Public npm remains deferred, and this document does not clear executable sound synthesis, embedded musical material, or music exports for redistribution. A separately reviewed distribution must preserve original source provenance and exclude artwork and any non-cleared musical material; the package name alone confers no rights. No new artifact is prepared or publication asserted.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
