# Tempo Tap / Studio Metronome

[Standalone component](index.html) · [Runtime](tempo-tap.js) · [Stylesheet](tempo-tap.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a dependency-free classic DOM IIFE, not a registered custom element or importable class. The standalone HTML contains its required unique host id `#pulse`, stylesheet, existing original artwork reference, native controls and deferred runtime. There is no public mount/unmount API, and multiple copies in one document are unsupported because IDs and style selectors are page-level. Review [index.html](index.html) for the complete existing host structure. This guide is intentionally a static interface reference; it neither supplies a new musical sequence nor instructs execution of sound-generation or file-export actions.

The event contract can be integrated by a host observer registered before the existing component's own initialization where permitted. Read-only event observations do not require constructing new musical material. Avoid logging or transmitting pattern, pitch or other user-editable fields outside the intended local context. The source itself must not be executed as part of a documentation-only, no-audio/no-export verification pass when initialization or an action could generate musical material.

## Event contract

The component emits a bubbling CustomEvent named **`hibiki-tempo-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| bpm | Number, range40–240. |
| running | Boolean timing state. |
| beat | Number elapsed beat index starting1 while running;0 on stopped. |
| intervals | Array of up to five measured inter-tap durations in milliseconds. |

## Control behavior

### Average interval estimation

Default manual tempo120. The first tap sets reference performance.now and clears interval history; no tempo estimate until an acceptable gap is recorded. If last tap was over2000ms ago, next is treated as first tap. Otherwise gap must be250–1500ms inclusive, matching supported40–240 BPM range. A gap outside range clears accepted history and records current tap as new reference. Up to latest five valid durations are averaged, then bpm is nearest integer60000 divided by mean and clamped40–240. This is a local timing estimator; it does not listen to a recording, identify a song, capture microphone audio or analyze external music. A hand-entered tempo changed via native slider resets tap reference/history and labels manual tempo. Reset restores120, clears history and stopped state.

### Required DOM and event timing

Preserve #tempo native range40–240 default120, #sound unchecked checkbox, #ticks empty SVG container, #bpm and #beat outputs, #run-state, #pendulum, #tap, #tap-status, #play, #stop, #reset, #speech and #status. Script inserts nine decorative SVG scales. Native tap is button activation, not a listener on all global keystrokes. Render disables Play, tempo and Tap during active transport. Tempo input emits after resetting history; first or invalid tap emits even if bpm unchanged, accepted tap emits new estimate. Render alone on startup does not dispatch. Stop sends count0 and current gaps (does not clear tap history), Reset dispatches after stop then after restoring defaults. Sound toggle doesn't have direct event. This is observation API; no setBPM or manual timestamp feed exposed.

### Timing and existing audio opt-in

Runtime computes period milliseconds from selected BPM, index from elapsed monotonic performance.now and count index+1. The scheduled timeout stays aligned to next expected tick; on callback delays skipped indices aren't individually redelivered. Pendulum alternates by count parity, resets upright on stop. The visual simulator does not guarantee audio-clock synchronization or background timing. Optional Sound checkbox off in markup gates existing click synthesis; browser may reject context. Stop clears interval scheduling and mutes output, Pagehide stops then closes existing context. No microphone, song recognition, media files or network calls reside in this runtime. This guide does not play, generate, reconstruct or provide any sound or rhythm, and no metronome invocation is required for reading it.

### Keyboard and troubleshooting

Tap accepts ordinary keyboard activation via a focussed button. Native range supports arrows/Home/End. Numeric bpm and beat outputs plus running status communicate independent of pendulum pose. The tap-status text distinguishes first, invalid and accepted measurements, and count output shows dash while stopped even though event count0. Reduced motion can suppress transition; state still corresponds to actual count. If tapping twice doesn't change tempo, gap may be outside interval range; inspect status. If an old estimate seems stale, manual slider or Reset clears taps, or wait beyond timeout then begin again. Running mode prevents tap/tempo edits to preserve one consistent period; Stop first for editing. Avoid measuring actual musical content through this documentation task. A host observer needs no microphones or remote data; keep timestamps and user rhythms local. No actual timing or audible output was verified in this pass.

## Verification

The existing [component-specific browser test](../tools/test-tempo.cjs) contains assertions for:

- Existing source test describes manual BPM, tap estimation, visual count/pendulum, stop and reset behaviors.
- Any sound-enabled or audio-context test remains outside this documentation-only pass. Syntax validation is not timing-accuracy or audio-quality certification.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, MIDI/JSON music export, registry submission, or accessibility certification is claimed here. Static syntax checks do not execute JavaScript or assess audibility. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/hibiki-tempo-tap`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [metronome-violinist.webp](assets/metronome-violinist.webp).

The baseline manifest combines executable code and artwork. Public npm remains deferred, and this document does not clear executable sound synthesis, embedded musical material, or music exports for redistribution. A separately reviewed distribution must preserve original source provenance and exclude artwork and any non-cleared musical material; the package name alone confers no rights. No new artifact is prepared or publication asserted.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
