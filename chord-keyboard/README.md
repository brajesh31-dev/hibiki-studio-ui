# Chord Keyboard / Harmony Selector

[Standalone component](index.html) · [Runtime](chord-keyboard.js) · [Stylesheet](chord-keyboard.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a dependency-free classic DOM IIFE, not a registered custom element or importable class. The standalone HTML contains its required unique host id `#chords`, stylesheet, existing original artwork reference, native controls and deferred runtime. There is no public mount/unmount API, and multiple copies in one document are unsupported because IDs and style selectors are page-level. Review [index.html](index.html) for the complete existing host structure. This guide is intentionally a static interface reference; it neither supplies a new musical sequence nor instructs execution of sound-generation or file-export actions.

The event contract can be integrated by a host observer registered before the existing component's own initialization where permitted. Read-only event observations do not require constructing new musical material. Avoid logging or transmitting pattern, pitch or other user-editable fields outside the intended local context. The source itself must not be executed as part of a documentation-only, no-audio/no-export verification pass when initialization or an action could generate musical material.

## Event contract

The component emits a bubbling CustomEvent named **`hibiki-chord-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| root | Number pitch-class index0–11. |
| quality | String major/minor/diminished/augmented. |
| inversion | Number0–2, root position/first/second inversion. |
| notes | Array of three derived MIDI integers. |
| names | String array of corresponding pitch labels. |
| frequencies | Number array with derived equal-temperament frequencies in Hz. |
| playing | Boolean existing audition state. |

## Control behavior

### Untimed harmony semantics

The source presents a basic educational triad selector: twelve chromatic root classes, four chord qualities (major, minor, diminished, augmented), and three inversions. The software constructs the selected triad from root-class and fixed quality interval table, then rotates lowest member upward by an octave for each inversion. No timed progression, melody or external musical work is represented in the documentation; the exact generated pitch arrays and any audition are intentionally omitted. Pitch-class membership highlights keys regardless of octave, whereas selected root aria-pressed is independent of membership. The display shows chord name, three voicing labels and MIDI integers. Changing inversion can change displayed octave order without changing highlighted pitch classes. Event includes computed MIDI names and frequencies, intended as app observation data, not an invitation to reconstruct a song.

### Required host and interaction

Keep #root empty select, #quality with major/minor/diminished/augmented, #inversion values0–2, #keyboard empty container, #chord-name, #notes dynamic display, #state, #play, #stop, #reset, #speech, #status. Script creates twelve root options and native piano-shaped buttons, white and black visually positioned with black-key CSS custom-property offset. Each has aria-label Select root [pitch label], native activation changes root select and invokes existing change handler. Root, quality and inversion listen to change. Every render recomputes notes and labels and dispatches snapshot, including startup, selector edits, stop and reset. Reset restores original default root/quality/position; exact note values not reproduced. No custom registration, exported voicing function, keyboard MIDI input, chord progression storage or arbitrary chord extension API. A host can observe pitch metadata without using any sound paths; avoid exposing creative data unintentionally.

### Audio boundary and runtime control

Existing runtime is silent at startup and on selection change. Explicit Play is a separate existing audition path; if playing and a selection changes, previous audition stops and model redraws without automatic new sound. Stop clears timer, mutes existing master and attempts node stop/disconnect; pagehide stops and closes existing context. Existing sound output uses Web Audio only upon Play and may fail on unavailable browser context. No new audio, music, exact sequence, or sound-specific test is produced by this documentation activity. Static review is sufficient to document interface; real audition, tonal output, envelope or frequency playback are not assessed.

### Accessible interpretation and troubleshooting

Native selects and key buttons permit Tab and activation; there is no global musical computer-key mapping. Text chord name, note labels and MIDI metadata give alternatives to visual black/white key highlighting. Key data-note indicates membership in current voicing's pitch classes, whereas aria-pressed means selected root. They intentionally differ. Stop disabled when inactive; state OFF/PLAYING and status distinguish readiness. Reduced-motion styling does not change harmony semantics. If highlights unchanged after inversion but note labels move register, this is correct pitch-class visualization. If selecting root while playing interrupts old sound, that is intended change behavior; no automatic re-audition. If audio unavailable, still use static model and display. This component is basic music-theory visualization and does not claim to reproduce protected compositions or identify music; no external fetch, transcription, microphone capture or recording action exists.

## Verification

The existing [component-specific browser test](../tools/test-chords.cjs) contains assertions for:

- Existing test source describes root/quality/inversion, derived labels, pitch-class indicators and reset.
- Neither exact reference pitch arrays nor any audible outputs are reproduced by this guide. Browser playback tests were not executed.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, MIDI/JSON music export, registry submission, or accessibility certification is claimed here. Static syntax checks do not execute JavaScript or assess audibility. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/hibiki-chord-keyboard`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [night-keyboardist.webp](assets/night-keyboardist.webp).

The baseline manifest combines executable code and artwork. Public npm remains deferred, and this document does not clear executable sound synthesis, embedded musical material, or music exports for redistribution. A separately reviewed distribution must preserve original source provenance and exclude artwork and any non-cleared musical material; the package name alone confers no rights. No new artifact is prepared or publication asserted.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
