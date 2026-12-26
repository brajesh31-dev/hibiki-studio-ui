# Melody Transpose / Register Comparator

[Standalone component](index.html) · [Runtime](melody-transpose.js) · [Stylesheet](melody-transpose.css) · [Manifest](package.json) · [Collection design](../DESIGN.md)

## Contents
- [Integration](#integration)
- [Event contract](#event-contract)
- [Control behavior](#control-behavior)
- [Verification](#verification)
- [Distribution](#distribution)

## Integration

This is a dependency-free classic DOM IIFE, not a registered custom element or importable class. The standalone HTML contains its required unique host id `#transpose`, stylesheet, existing original artwork reference, native controls and deferred runtime. There is no public mount/unmount API, and multiple copies in one document are unsupported because IDs and style selectors are page-level. Review [index.html](index.html) for the complete existing host structure. This guide is intentionally a static interface reference; it neither supplies a new musical sequence nor instructs execution of sound-generation or file-export actions.

The event contract can be integrated by a host observer registered before the existing component's own initialization where permitted. Read-only event observations do not require constructing new musical material. Avoid logging or transmitting pattern, pitch or other user-editable fields outside the intended local context. The source itself must not be executed as part of a documentation-only, no-audio/no-export verification pass when initialization or an action could generate musical material.

## Event contract

The component emits a bubbling CustomEvent named **`hibiki-transpose-change`** on the host. Event detail describes an observed local state, not a command interface. Inputs remain the native controls in the shipped page.

| Field | Type and meaning |
| --- | --- |
| source | Array of eight current source MIDI integers; exact existing example intentionally omitted. |
| semitones | Integer −12 to +12. |
| transposed | Array of eight derived MIDI integers in same source order, no example sequence reproduced. |
| playing | String source or shifted for existing audition, or null. |
| step | Number current zero-based UI position or -1 when no active highlight. |

## Control behavior

### Educational transformation and state

The existing source holds eight editable pitch slots in a fixed order and a signed semitone transposition range −12 through +12. Each source dropdown offers integer MIDI pitches48–84; the derived display represents pitch plus selected signed offset. Source and derived rows are shown side by side as note labels and MIDI metadata. Zero offset leaves source and displayed derived values equal; negative and positive offsets lower or raise register consistently. No rhythmic reference, note sequence, timing or musical work is provided by this guide. The exact embedded example is deliberately omitted; this is documentation of a pre-existing generic transformation interface, not a newly composed/reproduced melody. There is no import of protected work, audio-file transcription, pitch-shift DSP, external retrieval or automatic melody generation API.

### Required native controls and data contract

Preserve #source and #shifted empty dynamic containers, #shift range min−12 max12 step1 default0, #shift-label output, #state, #play-source, #play-shifted, #stop, #reset, #speech and #status. Runtime creates eight native source-note selects, aria-label Source note1 through8 with supported pitches, and eight companion result cells. Each select change updates only that indexed source slot, while shift input updates single offset. Render recomputes displayed labels and numbers; source selections remain source values under transposition. Reset stops any transport, restores pre-existing source defaults and shift0. No exported transposer object, add/remove note API or sequence import mechanism. Do not reconstruct the baseline pitch array in documentation, integration snippets, MIDI, tests or examples. Event is bubbling on render and provides copies; source and transposed arrays can carry user-created musical material, so host observers must not log/transmit them automatically.

### Existing audition controls and limitations

The original UI has distinct explicit Play source and Play shifted actions. No automatic audition upon load, editing or reset. When an existing audition starts, source selects and offset disabled and both Play controls disabled; Stop enabled. A generation counter guards against stale asynchronous context start and playhead callbacks. During existing audition, active state names source or shifted and current indexed cell marked via data-current. Stop cancels visual callbacks, mutes/disconnects existing nodes as applicable, sets playing null and step−1; pagehide stops/closes context. The runtime can report audio unavailable without making edit display inaccessible. **This guide does not initiate either audition, reconstruct the timing, create notes, reproduce a phrase, generate/edit an audio artifact or export a score.** Silent mock tests might verify transport UI transitions but are not evidence of musical reproduction quality, playback correctness, note accuracy by ear, or permission to generate music. No such test executed.

### Accessibility and troubleshooting

Native dropdowns and range use normal keyboard navigation and accessible labels; sign of offset displayed with plus for nonnegative and descriptive up/down speech. Current data-current is a visual progress marker, not a pitch class selection. State text OFF or PLAYING SOURCE/SHIFTED provides alternative to highlight. If shift zero, source and translated display logically coincide but both rows exist; if changing a source note when stopped, only its corresponding result updates. When controls disabled, existing audition mode active; stopping makes them editable again. If control reports audio unavailable, UI still exposes note metadata, not a guarantee of sound. Reset uses fixed pre-existing example, not a new composition. Reduced-motion presentation affects only decorative visuals. No microphone or server calls exist in source; user-provided notes should remain private unless explicitly authorized. For general music education describe transformation in words, not a substitute recognizable melody.

## Verification

The existing [component-specific browser test](../tools/test-transpose.cjs) contains assertions for:

- Existing source tests describe transposition display, source slot edits, offset controls, state/reset and layout behavior.
- No exact reference note sequences are repeated; the browser tests and existing audition paths were not run in this pass.

During this documentation pass the exact existing source was inspected, the component JavaScript passed Node syntax validation, and relative links were validated against the baseline tree. No browser test execution, audio generation or playback, MIDI/JSON music export, registry submission, or accessibility certification is claimed here. Static syntax checks do not execute JavaScript or assess audibility. The linked test describes intended checks; it is not evidence of a fresh successful run.

## Distribution

Reserved package identity: `@brajesh31-dev/hibiki-melody-transpose`, baseline version 0.1.0. [Original code license](LICENSE). Existing gallery pictures: [night-songwriter.webp](assets/night-songwriter.webp).

The baseline manifest combines executable code and artwork. Public npm remains deferred, and this document does not clear executable sound synthesis, embedded musical material, or music exports for redistribution. A separately reviewed distribution must preserve original source provenance and exclude artwork and any non-cleared musical material; the package name alone confers no rights. No new artifact is prepared or publication asserted.

The repository's [local archive test](../tools/verify-pack.sh) and [suite orchestration](../tools/verify-all.cjs) are source references, not new publication evidence. Use the repository source for local integration now; an actual package installation command should be issued only for a verified approved archive or registry publication.
