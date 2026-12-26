# Limited original-code-only distribution

## Source and archive boundaries

Hibiki Studio preserves eight interactive illustrated music-studio controls. Nine separate original illustrations, original markup and original runtimes remain in the gallery. The current limited package roster contains four generic control-code candidates with exact JavaScript, CSS, event-detail TypeScript declarations, original MIT notice and integration guidance. No artwork, HTML, recordings, audio sample files, MIDI files, note sequences or third-party media are included. The generic optional Web Audio API source is retained byte-for-byte without executing its audible paths; the maintenance work creates no music or sound.

The other four complete source demos stay available and are documented for their actual local behavior. The published umbrella does not purport to contain those four. Fixed sample material and MIDI-export-bearing source, and the component that constructs a waveform signal on startup, require separate distribution review. No replacements are fabricated or bundled.

| Held source control | Reason |
|---|---|
| [Beat Tape](../beat-sequencer/README.md) | Existing fixed sample rhythm/source-sound logic; separate review pending. |
| [Tape Loop](../waveform-loop/README.md) | Existing signal is computed on initialization; static inspection only. |
| [Key Shift](../melody-transpose/README.md) | Existing fixed musical phrase payload; separate review pending. |
| [Press to Tape](../pattern-export/README.md) | Existing fixed event payload and local MIDI export; separate review pending. |

This limitation applies to the new distributable archives, not removal of existing source or its gallery.

## Package preview and registry boundaries

| Destination | Scope | Archive count |
|---|---|---:|
| GitHub Packages | @brajesh31-dev | 5 |
| Named GitHub prereleases (four individual plus umbrella) | This repository | 5 |
| Personal npm, stage-ready only | @brajesh31 | 5 |
| Organization npm, stage-ready only | @brajesh31-dev | 5 |

Version 0.1.0 is verified public on GitHub Packages only. Confirm each exact scoped version is actually available before installing. GitHub Packages and the public npm registry are different destinations. Actual npm staged submissions remain deferred by the owner. No archives should be directly pushed to npm or security settings changed.

| Control | Umbrella entry | Individual GitHub Packages install |
|---|---|---|
| [Pulse Mark](../tempo-tap/README.md) | `./tempo-tap` | `npm install @brajesh31-dev/hibiki-tempo-tap@0.1.0 --registry=https://npm.pkg.github.com` |
| [Four Tracks](../synth-mixer/README.md) | `./synth-mixer` | `npm install @brajesh31-dev/hibiki-synth-mixer@0.1.0 --registry=https://npm.pkg.github.com` |
| [Chord Room](../chord-keyboard/README.md) | `./chord-keyboard` | `npm install @brajesh31-dev/hibiki-chord-keyboard@0.1.0 --registry=https://npm.pkg.github.com` |
| [Tone Envelope](../envelope-shaper/README.md) | `./envelope-shaper` | `npm install @brajesh31-dev/hibiki-envelope-shaper@0.1.0 --registry=https://npm.pkg.github.com` |


Once public availability is verified, use `npm install @brajesh31-dev/hibiki-studio-ui@0.1.0 --registry=https://npm.pkg.github.com` for the four-control umbrella. These modules enhance documented existing DOM, not a custom-element registration, component constructor or framework. Fixed IDs are required. Load each module once after its required markup; follow its guide and import the corresponding stylesheet via a compatible bundler. For example, a consumer of the existing mixer controls can import:

```js
import "@brajesh31-dev/hibiki-studio-ui/synth-mixer";
import "@brajesh31-dev/hibiki-studio-ui/synth-mixer/style.css";
```

The standalone form exports its own module and `/style.css` at the package root. TypeScript declarations describe actual native event-detail types, not runtime exports. The existing source has opt-in audio behavior; the maintenance tests verify silent state changes, not audio output. Use authorized local imagery in a consumer's own markup if needed. This is not an illustrated gallery archive.

## Reproducible archive preparation

Use Node 24.24.0 and npm 11.21.3. Choose a new output directory and replace EXACT_SHA with the reviewed exact main commit.

```sh
node tools/prepare-code-only.mjs . /tmp/hibiki-personal brajesh31 npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/hibiki-org brajesh31-dev npm EXACT_SHA
node tools/prepare-code-only.mjs . /tmp/hibiki-github brajesh31-dev github EXACT_SHA
```

The builder validates the exact four-component allowlist and four held paths, compares SHA-256 for each source/style/declaration byte, checks original license and manifest consistency, excludes unlisted payloads, then packs each archive offline without lifecycle scripts. The installed consumer verifies exact bytes and export entry points without executing any audio. In the hosted archive workflow, four safe silent installed candidates are tested in both umbrella and individual layouts using exact installed JS and CSS. Tests fail closed for audio constructors, media playback, download or output activations. No musical note sequences, waveform samples or MIDI bytes are collected by the new evidence.

The source test suite statically checks all existing eight source scripts and original test files, runs an explicitly silent gallery regression and exercises seven candidate native controls through safe state transitions. Tape Loop is not mounted because initialization computes its signal. Original audio and export tests are retained as source, not executed by maintenance CI. [Testing](testing.md) explains scope and limitations.

## Release gates and Pages

The manual GitHub-only workflow requires successful gallery/Pages, documentation/type and staging-ready archive checks matching the exact main SHA. Check current CodeQL findings separately; keep the enabled default CodeQL analysis. Publish only the four exact reviewed runtimes plus the limited umbrella with named preview tags, original MIT notice and three evidence attachments. Reconcile partial publishing before considering another dispatch. Actual public npm staging requires separate available capacity and owner approval.

Pages deployment copies unchanged source gallery assets and adds canonical URLs, social metadata, sitemap, robots and noindex 404 in the output only. No original visuals or audio-related interactive behavior are changed.

## Security and local state

The browser-native studio controls are local, not a hosted account or professional audio processing system. Existing export capabilities may expose creative user data if the user chooses to export; do not generate, read or share music or exports as part of new maintenance. Code integrity does not establish rights to a composition. Existing assets remain distinct from the original software MIT license. [Security](../SECURITY.md) · [Privacy](privacy.md) · [Integration](integration.md) · [Governance](governance.md).

## Verified limited release

Exact source commit `d95b90dbeaebfc78b5bde582492ee7ad219fd195` passed all four hosted checks. Five public GitHub Packages and their five individually named prereleases (four controls plus limited umbrella) were verified. Every one of the 15 release attachments matched exact local preparation evidence, and the [release run](https://github.com/brajesh31-dev/hibiki-studio-ui/actions/runs/51973846200) passed all six jobs. [Durable archive inventory](STAGING-INVENTORY.md) records 15 archives, including ten unsubmitted npm archives. No sound, audio, waveform generation or MIDI was produced in verification; the four source-only controls remain outside these packages. Nine live canonical sitemap pages were verified by HTTP retrieval only. CDN byte verification remains unverified due to network restriction.
