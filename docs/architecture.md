# Architecture

Baseline 24ec9cc includes eight source folders, 76 tracked files, nine WebP and one root umbrella manifest. It is a static local browser application with separate chapter markup, CSS, JavaScript and original illustrations. Existing source is user-provided and is not rewritten or rendered for this maintenance.

| Source path | Responsibility |
|---|---|
| [index.html](../index.html) | Root album-like gallery and chapter index |
| [gallery.js](../gallery.js) | Eight metadata records, selected preview, search and frame resizing |
| [gallery.css](../gallery.css) | Editorial album/studio layout |
| [package.json](../package.json) | Exact root source path membership |
| [tools/verify-all.cjs](../tools/verify-all.cjs) | Nine existing browser test subprocesses |
| [tools/verify-pack.sh](../tools/verify-pack.sh) | Existing source archive installation checks |
| [gallery workflow](../.github/workflows/gallery.yml) | Hosted browser / package and deployment |

The gallery initializes chapter cards from title/category/description/slug/art metadata and builds literal text using DOM APIs. One selected same-origin iframe loads actual chapter index; selection updates title, description, direct link and aria-pressed state, and focuses preview title. Reduced motion uses instant scroll. Search normalizes case and trims a substring query, hides nonmatching cards and derives count. On iframe load, old ResizeObserver is disconnected and new size measured from main or body, with image-load and window-resize updates. Direct source links identify the preserved original demo documents.

```mermaid
flowchart LR
 U[Native control state] --> M[Supplied local model]
 M --> S[Visual and textual status]
 M --> E[Event schema observations]
 M --> X[Existing explicit playback/export boundary]
 X -.maintenance excludes execution.-> H[Silent test double or blocked export]
```

The eight chapter scripts enhance their document-specific IDs. No interchangeable custom-element API or generic audio engine is introduced. Each supplied chapter's state semantics differ. Sound-capable source and file export remain intact but are not invoked, reconstructed or rendered in this maintenance. An event's schema field names describe UI integration; do not generate musical payloads, play audio or export MIDI. Separate frames avoid duplicate IDs but not untrusted-code security.

The existing workflow invokes tests that may produce music/audio or MIDI; do not execute unmodified. Approved silent substitution or non-rendering state inspection is required. The source archive gate checks existing user-provided manifest files (including artwork and material-bearing code), not eligibility of a new distribution. Preserve source/art, independent provenance review for code-only candidates and no npm actual submission. See [testing](testing.md), [privacy](privacy.md), [release planning](release-planning.md).
