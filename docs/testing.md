# Silent verification and evidence

Audited source baseline 24ec9cc contains eight existing chapter directories, nine WebP, one umbrella source manifest, and nine browser tests (eight chapters plus gallery). Historical test assertions and source documentation are not a fresh test pass. This maintenance does not compose, reproduce or render music, create audio/sample data, play sound, produce MIDI or invoke music-generating actions.

## Existing test inventory and safe scope

The historical aggregate runner executed nine tests, including audio and MIDI operations. The maintained [aggregate runner](../tools/verify-all.cjs) syntax-checks every original chapter source and all nine retained test scripts without evaluating them, then executes a guarded gallery regression and the new [silent state-contract runner](../tools/verify-contracts.cjs). The [workflow](../.github/workflows/gallery.yml) installs pinned Playwright 1.56.0 and Chromium, runs those silent checks and offline source archive checks, then deploys Pages only on main. Never execute the older media-producing browser tests during maintenance. Waveform Loop remains static-only because its initialization creates a signal. No audible or export behavior is claimed as freshly tested.

| Existing test file | Non-reproducing UI check target |
| --- | --- |
| [test-beat.cjs](../tools/test-beat.cjs) | Grid/count, selection, bound, visible playhead metadata and clear/reset under silent nonproducing control |
| [test-tempo.cjs](../tools/test-tempo.cjs) | Tap interval/model labels, running/stop and count, no click produced |
| [test-mixer.cjs](../tools/test-mixer.cjs) | Configured channels, range/pan/mute and stop; no nodes/output rendered |
| [test-chords.cjs](../tools/test-chords.cjs) | Native selection/quality/inversion status and boundary; no notes/voicings/outputs |
| [test-envelope.cjs](../tools/test-envelope.cjs) | Parameter controls, graph/status and reset, not automated sound or exact ramp data output |
| [test-loop.cjs](../tools/test-loop.cjs) | Bounds/readouts and stop/reset without constructing/reproducing samples or drawing protected waveform |
| [test-transpose.cjs](../tools/test-transpose.cjs) | Native editable/shift state, controls/stop metadata, no phrase playback or note arrays output |
| [test-pattern.cjs](../tools/test-pattern.cjs) | Editable event row count and readiness/validation/controls; no MIDI or musical-data bytes/export |
| [test-gallery.cjs](../tools/test-gallery.cjs) | Eight cards, search, selected preview and audio disabled by default; no playback/export |

The table defines safe verification scope, not a claim these filtered tests already ran. Test static JavaScript syntax without evaluating audio-capable code. For visual-only review use 930/390/320 and normal/reduced motion where applicable. Check native semantics, focus, bounds, actual reset/stop/disabled and page errors. Do not capture/reproduce protected music, samples, recognizable notation or data values. Do not render music through an alternate API, procedural generator, MIDI or code. Assert silent test-double invocation/non-output if appropriate, not actual audio quality or generated-file integrity.

## Packaging and hosted evidence

Existing [verify-pack script](../tools/verify-pack.sh) tests root and eight source-review archives with lifecycle scripts disabled, offline install and required file inclusion including artwork. Source archive presence is not verification of musical or artwork rights, and these packages may contain material-bearing code. Separate code-only eligibility is required and excludes artwork/media/protected musical material. Do not create or publish new sound/MIDI files or exercise an archive's media-producing runtime.

Source, script syntax, actual silent browser gate, hosted run, Pages and code-only release evidence are separate. Verify exact current SHA/run and actual public UI source safely before claiming live. Explicit forbidden/unverified branches remain held. No npm submission. See [release planning](release-planning.md), [governance](governance.md), [privacy](privacy.md).

## New verification scope

All eight event detail declarations and fixtures are source-derived. Seven source controls have 15 safe native actions and five emitted initial event states; Beat Tape and Pulse Mark have no startup event. The non-reproducing fixture assertions deliberately project musical values into shapes and counts. Neither waveform initialization nor audio/MIDI/export-producing paths are executed. Installed package mode exercises only four reviewed generic code runtimes. No hosted pass is asserted before the exact workflow succeeds.

## Verified exact-source evidence

At `d95b90dbeaebfc78b5bde582492ee7ad219fd195`, [guarded source gallery and silent state checks](https://github.com/brajesh31-dev/hibiki-studio-ui/actions/runs/51973245774), [documentation and strict types](https://github.com/brajesh31-dev/hibiki-studio-ui/actions/runs/51973245803), [archive and silent installed browser checks](https://github.com/brajesh31-dev/hibiki-studio-ui/actions/runs/51973245769), and [default CodeQL](https://github.com/brajesh31-dev/hibiki-studio-ui/actions/runs/51973245244) passed. Seven controls have silent state coverage (15 safe actions and five startup events); Waveform Loop remains static-only. Four generic code runtimes were silently tested in both installed forms. All 15 offline archive installations and 72 original installed file checks passed. No playback, actual audio processing, waveform generation or musical export ran in these new gates. Nine live routes and canonical tags were confirmed via HTTP retrieval without executing the page. No open CodeQL, Dependabot or secret scanning alerts were observed; this is not a timeless security guarantee.
