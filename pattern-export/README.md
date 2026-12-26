# Pattern Export / Studio Archive

[Standalone component](index.html) · [Runtime](pattern-export.js) · [Stylesheet](pattern-export.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a dependency-free classic DOM IIFE, not a registered custom element or importable class. The standalone HTML contains its required unique host id `#press`, stylesheet, existing original artwork reference, native controls and deferred runtime. There is no public mount/unmount API, and multiple copies in one document are unsupported because IDs and style selectors are page-level. Review [index.html](index.html) for the complete existing host structure. This guide is intentionally a static interface reference; it neither supplies a new musical sequence nor instructs execution of sound-generation or file-export actions.

The event contract can be integrated by a host observer registered before the existing component's own initialization where permitted. Read-only event observations do not require constructing new musical material. Avoid logging or transmitting pattern, pitch or other user-editable fields outside the intended local context. The source itself must not be executed as part of a documentation-only, no-audio/no-export verification pass when initialization or an action could generate musical material.

## Event contract

The component emits a bubbling CustomEvent named **`hibiki-pattern-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| bpm | Number, selected range60–180. |
| ticksPerQuarter | Number fixed480. |
| events | Array of eight copied objects {note:number or null,ticks:number,velocity:number}; exact sample values intentionally omitted. |
| totalTicks | Number sum of event duration ticks, including rests. |

## Control behavior

### Existing editable event schema and local arithmetic

The existing editor stores eight sequential event slots, each with a pitch or rest, duration and velocity. Pitch select includes Rest or technical MIDI integer range48–84; rest represented null. Duration options Eighth240, Quarter480, Half960 ticks, division480 ticks/quarter. Velocity native whole integer1–127. Rest disables velocity field but retains the last local number for future pitch choice. The default example is already in original source; no exact pitch, rest/duration sequence, rhythm or musical passage is reproduced here. Tempo default100, native range60–180 step1. Total ticks sums all event durations including rests. Approximate displayed seconds equals totalTicks divided by ticksPerQuarter, converted by selected beat rate, rounded to two decimals. Note/rest counts describe the slots, not audio. This is static interface documentation, not a new composition, reconstructed score, timing example, MIDI recipe or file creation.

### Host markup and editor behavior

Preserve #events empty and #strip empty, #tempo native range, #tempo-out and #duration outputs, #count, #speech, #status, #midi, #json and #reset. The runtime creates eight rows with two selects/pitch length, velocity number input, and one-based accessible labels Event1 note/length/velocity etc. Pitch and length update via native change, velocity via input if valid. Invalid or blank velocity triggers explanatory render and retains previous model number; blur reverts to last valid. Rest toggles native disabled on that row's velocity. Strip rebuilt each render, with display note/rest label, duration ticks and decorative hole. Event is emitted after initial render and updates including rejected velocity render, so an event doesn't necessarily indicate changed musical content. Reset restores source-provided model defaults and tempo, updating field values. There is no public sequence editor API, import function, reorder/add/delete slots, server persistence or generic score serialization interface beyond existing UI.

### Existing export boundaries and privacy

Existing controls include separate MIDI and JSON export actions. The source's MIDI branch serializes the local event model into a standard single-track MIDI artifact with tempo and tick division; the JSON branch includes format marker hibiki-pattern-v1, bpm, ticksPerQuarter and event objects. They do not play sound but produce musical data, so neither action is executed in this documentation task. No exact serialized event data, MIDI byte construction, file, pitch/timing arrays or step-by-step instructions for producing a musical sequence are provided. Existing source implements download via temporary Blob/object URL and suggested filenames hibiki-pattern.mid or hibiki-pattern.json, then revokes URL. Status text states downloaded after initiating browser request; does not establish actual saved file, transmission, right to publish, or playback result. Event schema can carry user-entered musical content; preserve private context and never export or forward by default. The public code-only artifact requires separate review of the embedded example and executable exporter, not approval based on package name.

### Accessible state and troubleshooting

Native selects, number inputs and explicit buttons provide keyboard/touch support. Punched strip uses text note/rest label and numeric tick length, decorative marker aria-hidden, data-rest string reflects rest state. Count and duration numeric values are visible, speech reports notes/rests and status identifies last invalid setting. Reduced-motion styling leaves editor model unchanged. If velocity disabled, rest is active; changing back to pitch retains prior velocity. If a blank/invalid value is visible while output unchanged, blur restores last valid numeric property. If duration unaffected by changing a note to rest, rests still occupy ticks by design. If status says pattern ready, this is local model status only, not validation of externally compatible MIDI, originality or media rights. No actual export, audio generation, playback or file parsing was performed. Documentation-only verification can establish selectors, model fields and syntax without generating output files.

## Verification

The existing [component-specific browser test](../tools/test-pattern.cjs) contains assertions for:

- Existing test source addresses editor state, duration/note/rest counts, velocity validation, reset and downloadable data checks.
- Both MIDI and JSON musical artifact export tests remain unexecuted. Static source verification is not a fresh byte-level export, music playback or compatibility certification.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, MIDI/JSON music export, registry submission, or accessibility certification is claimed here. Static syntax checks do not execute JavaScript or assess audibility. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/hibiki-pattern-export`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [studio-archivist.webp](assets/studio-archivist.webp).

The baseline manifest combines executable code and artwork. Public npm remains deferred, and this document does not clear executable sound synthesis, embedded musical material, or music exports for redistribution. A separately reviewed distribution must preserve original source provenance and exclude artwork and any non-cleared musical material; the package name alone confers no rights. No new artifact is prepared or publication asserted.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
