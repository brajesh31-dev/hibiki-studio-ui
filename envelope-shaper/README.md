# Envelope Shaper / Studio Curve

[Standalone component](index.html) · [Runtime](envelope-shaper.js) · [Stylesheet](envelope-shaper.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a dependency-free classic DOM IIFE, not a registered custom element or importable class. The standalone HTML contains its required unique host id `#envelope`, stylesheet, existing original artwork reference, native controls and deferred runtime. There is no public mount/unmount API, and multiple copies in one document are unsupported because IDs and style selectors are page-level. Review [index.html](index.html) for the complete existing host structure. This guide is intentionally a static interface reference; it neither supplies a new musical sequence nor instructs execution of sound-generation or file-export actions.

The event contract can be integrated by a host observer registered before the existing component's own initialization where permitted. Read-only event observations do not require constructing new musical material. Avoid logging or transmitting pattern, pitch or other user-editable fields outside the intended local context. The source itself must not be executed as part of a documentation-only, no-audio/no-export verification pass when initialization or an action could generate musical material.

## Event contract

The component emits a bubbling CustomEvent named **`hibiki-envelope-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| attack, decay, release | Number milliseconds 10–1000, steps10. |
| sustain | Number percent0–100, step1. |
| hold | Number fixed500 milliseconds. |
| total | Number milliseconds equal attack+decay+hold+release. |
| playing | Boolean local audition state. |

## Control behavior

### Shape as an untimed parameter interface

The ADSR model (attack, decay, sustain, release) is an educational envelope visualization, with attack, decay and release duration controls and sustain level. Defaults attack80ms, decay180ms, sustain45%, release300ms and fixed hold500ms; total1060ms. The model describes a normalized level that begins at zero, rises during attack, changes to chosen sustain level during decay, stays there for fixed hold, and returns to zero during release. Sustain is a level percentage, not another time parameter. Total uses fixed hold and excludes sustain magnitude. At sustain zero the hold curve is on baseline; total still includes500ms. At sustain100, decay visually level but still contributes time. The graph uses normalized time along horizontal axis, amplitude along vertical axis and adapts to full total, so changing durations changes relative width. This guide documents UI geometry and parameter semantics only, not a synthesis recipe, audio waveform, or musical note example.

### Host and event design

Preserve #controls empty, #shape SVG polyline, #fill path, #points group, #duration output, #end-label, #curve-desc, #playhead, #state, #play, #stop, #reset, #speech and #status. Runtime inserts four labelled range fields with outputs, dynamic graph vertices and labels. Accessible names Attack (ms), Decay (ms), Sustain (%) and Release (ms) and configured native bounds are source-defined. Each field's input updates one state and invokes render. All render calls dispatch a copied snapshot including duration and playing, initial render and reset/stop as well. Reset stops existing transport then restores source defaults. There is no exported envelope generator, audio node parameter object or host callback for arbitrary envelopes; no way in shipped UI to change hold duration or number of phases. A static embedding can inspect required native controls and event type without executing audition.

### Existing opt-in audition and verification scope

The existing explicit Play path allocates/resumes local Web Audio context and sets playing before asynchronous permission/context response. Generation counter changes on Stop, so a stale resumed request cannot continue after interruption. While playing, range fields and Play disabled; stop attempts to cancel scheduled visuals, mutes/disconnects existing nodes, hides playhead, sets OFF and reports status. Existing pagehide stop closes context. The playhead tracks actual context time in runtime, but this guide does not execute that path, generate sound or provide technical steps for generating audio. No autoplay on initial render. If Web Audio fails, stop reports unavailable. Static or silent mock verification can assess UI transitions, not audible timing, envelope continuity, actual gain, hardware volume or perceived result. No mock or browser execution is claimed in this pass.

### Accessible display and troubleshooting

Four native sliders support keyboard increment/decrement and standard range limits. Outputs indicate units and SVG description lists attack, decay, sustain, hold and release values, avoiding reliance on curve shape. The total duration label and narrative provide state text. During active existing audition controls disabled to preserve one stable envelope. Reduced-motion styling affects visual transition, not calculation. A curve appearing level during decay with 100% sustain is valid; no change in level across that interval. If total does not change after adjusting sustain, sustain is percentage not milliseconds. Reset after stop returns original values; if a host modifies SVG points directly, internal state will overwrite them on render. If context unavailable, use the visual education mode without audition. This model doesn't record microphones, fetch external media or upload user settings. Treat saved creative parameter choices as local application data.

## Verification

The existing [component-specific browser test](../tools/test-envelope.cjs) contains assertions for:

- Existing test source covers duration defaults, curve/path and control changes, reset and state/layout assertions.
- Audition/playhead and any audio-context tests are outside this documentation pass; no audible envelope or generated waveform is verified.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, MIDI/JSON music export, registry submission, or accessibility certification is claimed here. Static syntax checks do not execute JavaScript or assess audibility. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/hibiki-envelope-shaper`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [envelope-designer.webp](assets/envelope-designer.webp).

The baseline manifest combines executable code and artwork. Public npm remains deferred, and this document does not clear executable sound synthesis, embedded musical material, or music exports for redistribution. A separately reviewed distribution must preserve original source provenance and exclude artwork and any non-cleared musical material; the package name alone confers no rights. No new artifact is prepared or publication asserted.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
