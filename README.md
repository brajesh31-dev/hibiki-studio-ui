# Hibiki Studio UI

**An independent late-night recording-room manga interface collection by Brajesh Kumar.** Eight actual existing browser controls present the visual grammar of studio equipment: drum-pad grids, a wooden metronome, console faders, piano-shaped keys, envelope display, tape reel and paper event strips. Original character illustrations and editorial panels communicate real local model state, not merely decorative motion.

[Interactive gallery](https://brajesh31-dev.github.io/hibiki-studio-ui/) · [Design](DESIGN.md) · [Developer documentation](docs/README.md)

![Original midnight session cover](art/midnight-session-cover.webp)

## Contents

- [Current source](#current-source)
- [Eight sessions](#eight-sessions)
- [Visual design](#visual-design)
- [Source inspection](#source-inspection)
- [Integration and accessibility](#integration-and-accessibility)
- [Silent verification](#silent-verification)
- [Privacy and security](#privacy-and-security)
- [Maintenance and rights](#maintenance-and-rights)

## Current source

| Audited baseline 24ec9cc | Count |
|---|---:|
| Existing independent control directories | 8 |
| Root source manifest | 1 |
| Original local WebP illustrations including cover | 9 |
| Existing tracked files | 76 |
| New components or repositories in this enhancement | 0 |
| Public npm availability asserted | 0 |

The existing source, gallery and artwork are user-provided and retained. This maintenance describes actual controls non-reproducingly: it neither creates new musical material nor renders, plays, exports or reconstructs audio/MIDI/music. The historical browser test suite includes audio-producing or music-file-export steps; do not run it as-is for this maintenance. Use approved silent verification and evidence only. A source inventory is not a new hosted Pages or release claim.

## Eight sessions

| Chapter | Actual local UI function | Existing standalone | Source usage |
|---|---|---|---|
| Beat Tape | Editable three-track, sixteen-step local grid, tempo and playhead state | [Source demo](beat-sequencer/index.html) | [Guide](beat-sequencer/README.md) |
| Pulse Mark | Tap timing from recent valid intervals and local monotonic beat counter | [Source demo](tempo-tap/index.html) | [Guide](tempo-tap/README.md) |
| Four Tracks | Four-channel configuration, level/pan/mute and effective gain state | [Source demo](synth-mixer/index.html) | [Guide](synth-mixer/README.md) |
| Chord Room | Generic root/quality/inversion visual model with pitch-class keys and defined note metadata | [Source demo](chord-keyboard/index.html) | [Guide](chord-keyboard/README.md) |
| Tone Envelope | Editable envelope parameter graph and lifecycle controls | [Source demo](envelope-shaper/index.html) | [Guide](envelope-shaper/README.md) |
| Tape Loop | Local waveform visualization and validated loop boundary selection | [Source demo](waveform-loop/index.html) | [Guide](waveform-loop/README.md) |
| Key Shift | Editable source and shifted pitch metadata with integer offset | [Source demo](melody-transpose/index.html) | [Guide](melody-transpose/README.md) |
| Press to Tape | Editable local event metadata and duration; existing export controls preserved but not invoked | [Source demo](pattern-export/index.html) | [Guide](pattern-export/README.md) |

Existing demos may contain explicit sound/playback or export controls as part of their supplied source. Links above identify preserved source pages; they are not instructions to generate, play or download music. During maintenance keep audio disabled, do not trigger playback or export and do not produce protected material.

## Visual design

![Original late-night beat producer](beat-sequencer/assets/night-beat-producer.webp)

Navy and teal equipment, cream manuscript paper, muted magenta and amber stage-light accents distinguish this late-night studio from the railway and woodland kits. Original characters, tactile scene objects, dense editorial panels and real readouts make interface states intelligible. Grid highlights derive from actual selection; fader position and gain indicator correspond to configuration, not measured peaks; SVG envelope follows actual parameter model; loop markers correspond to selected bounds; note/event displays reflect the current editable data. These are non-reproducing descriptions, not a musical score, arrangement, sound specification or generator.

The supplied source retains its original visual/audio-capable functionality; do not trigger audio, MIDI production or new music while reviewing this maintenance. See [DESIGN](DESIGN.md) and [motion](docs/motion.md) for state/visual review.

## Source inspection

An authorized checkout may be reviewed as static source: root manifest, actual chapter HTML/CSS/JavaScript, local images, README, existing MIT code notice and test scripts. The source gallery has eight chapter cards and one actual selected preview document. Each chapter has independent native markup and logic; no universal custom-element API, no external runtime framework.

```text
hibiki-studio-ui/
  index.html, gallery.css, gallery.js
  art/                        original anthology cover
  beat-sequencer/             existing source session
    index.html, beat-sequencer.js, beat-sequencer.css
    assets/                   original local illustration
    README.md, LICENSE, package.json
  <seven companion folders>
  tools/                      existing nine browser test scripts
  docs/                       maintenance and developer guidance
```

Source manifest package names are planned, not registry availability. Local source archive testing checks packaging of existing supplied files, including visual art and material-bearing source. It is not a code-only distribution approval. No public package, actual npm submission, MIDI/audio file or publication asserted. See [release planning](docs/release-planning.md).

## Integration and accessibility

Existing chapters enhance native markup and component-specific IDs; multiple direct instances may conflict. Source-specific bubbling events report actual model metadata; they do not authorize playing, exporting or constructing a music sequence. [Integration](docs/integration.md) documents event schema field names only, not pitch arrays, example patterns or musical output. Preserve native keyboard focus, labels, disabled/invalid values, real reset/cancel/stop and reduced-motion state. Keep visual-only review separate from audio or MIDI-producing actions.

## Silent verification

Existing [aggregate runner](tools/verify-all.cjs) requires nine test scripts (eight chapters plus gallery). Existing [archive checker](tools/verify-pack.sh) performs offline installs for root and each supplied chapter source manifest. Existing [workflow](.github/workflows/gallery.yml) stages those source paths and deploys Pages on main after browser and archive checks. The historical browser tests include sound-producing and MIDI-export operations. Do not execute those unmodified during this maintenance. The approved silent browser gate must replace sound APIs with nonproducing test doubles, avoid sample/audio creation and intercept or avoid export before file bytes are created, exercising UI state only. No new hosted test result is asserted until exact evidence is available. See [testing](docs/testing.md), [accessibility](docs/accessibility.md).

## Privacy and security

The supplied controls are local data/model demonstrations, not a recording, upload, streaming or external music service. Do not capture private input, protected recordings, exact melodies or musical outputs in documentation, tests or screenshots. Keep source inspection and any protected material within authorized scope. No user-gesture playback or actual file production in maintenance. [Privacy](docs/privacy.md), [SECURITY](SECURITY.md).

## Maintenance and rights

Current scope is documentation, governance and safe verification of the existing eight controls only. Original code notices are in [LICENSE](LICENSE). Existing source README describes original local sample material; that historical claim is not independently verified rights clearance of every musical pattern, phrase or waveform. Do not redistribute any copyrighted music, art, recording or media. Material-bearing source requires conservative separate provenance review. No public npm submission or audio/MIDI distribution offered.

- [CONTRIBUTING](CONTRIBUTING.md) — genuine one-file changes and silent acceptance.
- [SUPPORT](SUPPORT.md), [CODE_OF_CONDUCT](CODE_OF_CONDUCT.md) — useful reports and respectful review.
- [CHANGELOG](CHANGELOG.md), [governance](docs/governance.md) — actual scope and evidence.
- [Release planning](docs/release-planning.md) — conservative original-code eligibility, no artwork or music output.

## Limited code-only distribution

The four reviewed generic control runtimes and umbrella are prepared separately from the illustrated eight-control source gallery. [Distribution guide](docs/DISTRIBUTION.md) details exact install commands, the four source-only exceptions, silent test coverage and public npm deferral. No actual registry availability is asserted until verified.

### Verified limited v0.1.0 distribution

Four original generic studio control runtimes and the limited umbrella are now verified public on GitHub Packages. [Five named prereleases](https://github.com/brajesh31-dev/hibiki-studio-ui/releases) have all 15 attachments verified. [Publication run](https://github.com/brajesh31-dev/hibiki-studio-ui/actions/runs/51973846200) · [exact archive inventory](docs/STAGING-INVENTORY.md) · [distribution guide](docs/DISTRIBUTION.md). Four sample-bearing or export-bearing components remain source-gallery-only pending review. Ten public npm archives are stage-ready only, none submitted. The original eight-control illustrated gallery is unchanged, and the new CI performs silent state checks only.
