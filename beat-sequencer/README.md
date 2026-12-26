# Beat Sequencer / Studio Pads

[Standalone component](index.html) · [Runtime](beat-sequencer.js) · [Stylesheet](beat-sequencer.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a dependency-free classic DOM IIFE, not a registered custom element or importable class. The standalone HTML contains its required unique host id `#beat`, stylesheet, existing original artwork reference, native controls and deferred runtime. There is no public mount/unmount API, and multiple copies in one document are unsupported because IDs and style selectors are page-level. Review [index.html](index.html) for the complete existing host structure. This guide is intentionally a static interface reference; it neither supplies a new musical sequence nor instructs execution of sound-generation or file-export actions.

The event contract can be integrated by a host observer registered before the existing component's own initialization where permitted. Read-only event observations do not require constructing new musical material. Avoid logging or transmitting pattern, pitch or other user-editable fields outside the intended local context. The source itself must not be executed as part of a documentation-only, no-audio/no-export verification pass when initialization or an action could generate musical material.

## Event contract

The component emits a bubbling CustomEvent named **`hibiki-beat-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| bpm | Number, native range60–160 steps of1. |
| playing | Boolean timing transport state. |
| step | Number, zero-based current 0–15 while active, -1 when stopped. |
| patterns | Array of three sorted arrays of enabled zero-based step positions, track order Kick/Clap/Hat. Existing sample data not reproduced here. |
| activeTracks | String array of enabled tracks at active step, otherwise empty. |

## Control behavior

### Local edit model

Three percussion-labelled rows each contain sixteen binary pads. Initial sample is pre-existing source data; its exact positions are intentionally not reproduced here. Each row is a Set of enabled zero-based positions. Buttons display one-based step numbers, so visible step1 corresponds to index0 in event. Toggling a pad updates only that track and position, rerenders selected state, dispatches snapshot. Clear empties all three track sets without affecting tempo or active state. Reset stops timing, restores pre-existing sample and tempo100. No arbitrary tracks, step counts, recording, import, save-to-server or export function is offered. All changes remain in browser memory.

### Host markup and configuration

Keep #steps empty (script adds leading spacer and sixteen step labels), #tracks empty, #tempo native range60–160 default100, #bpm-label output, #step-label, #play, #stop, #sound unchecked checkbox, #summary, #speech, #status, #clear and #reset. Each generated track group labelled Kick steps, Clap steps or Hat steps contains sixteen actual buttons with label name + one-based step. The runtime disables tempo and Play while running, but pad toggles/Clear remain enabled. The event is emitted after pad edit, tick, tempo edit, clear, stop and reset. Initial render does not emit; reset first stops and dispatches, then restores baseline and dispatches again. Sound checkbox changes render but no independent change event. Preserve these distinctions; event playing is timing state, not proof sound is audible. No exported setPattern/start API exists.

### Runtime timing and audio boundaries

The existing transport represents a sixteen-step four-beat grid. Scheduled tick period uses tempo and four subdivisions per beat. Derived index comes from elapsed performance.now since start; if event loop skips elapsed steps, runtime updates to current elapsed index instead of replaying every skipped step. Each index only renders once per distinct tick count. Scheduling uses timeout aligned to start and next expected tick. Stop cancels timeout, clears index, prevents further transport and mutes existing master. Pagehide stops and closes an existing AudioContext. This is not a hard realtime audio workstation, sample-accurate scheduling, or guarantee of behavior on throttled background tabs.

The optional Sound checkbox is off in the reference markup. Existing audio generation is conditional on user opt-in and running AudioContext; runtime can visually operate without sound. No new sounds, beat pattern, audio code, or audible tests are supplied by this documentation task. The source has an existing synthesized percussion branch; retain original source untouched and do not execute that branch for no-audio verification.

### Inclusive design and troubleshooting

The native button aria-pressed reflects enabled pad, and data-current reflects active timing index independently. Labels identify track and step so selected state is not just amber pad color. Summary reports per-track enabled counts; step label STOPPED or current one-based step, and status explains local run/stop. Native keyboard Tab/Space/Enter and range keys provide access; reduced-motion style affects visuals, not model. A pad can remain enabled while not current and current while not enabled; distinguish the two attributes. If tempo disabled, transport active by design. If all pads cleared but step still advances, clearing doesn't stop timing. Sound checked is permission to attempt existing local synthesis, not proof browser accepted audio context. For documentation-only checks inspect DOM/source, not Play or Sound. The existing software has no microphone, remote audio service or upload logic; nevertheless a host observer may receive user-edited pattern details, which should stay within intended local use.

## Verification

The existing [component-specific browser test](../tools/test-beat.cjs) contains assertions for:

- Existing suite describes pad count and state toggles, tempo and moving step indicators, stop/clear/reset, layout and error checks.
- Playback and optional audio behavior are not verified in this documentation pass; silent timing or carefully isolated mocks are separate QA scope, not proof of actual synthesis quality.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, MIDI/JSON music export, registry submission, or accessibility certification is claimed here. Static syntax checks do not execute JavaScript or assess audibility. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/hibiki-beat-sequencer`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [night-beat-producer.webp](assets/night-beat-producer.webp).

The baseline manifest combines executable code and artwork. Public npm remains deferred, and this document does not clear executable sound synthesis, embedded musical material, or music exports for redistribution. A separately reviewed distribution must preserve original source provenance and exclude artwork and any non-cleared musical material; the package name alone confers no rights. No new artifact is prepared or publication asserted.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
