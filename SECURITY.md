# Security policy

Hibiki Studio is a static collection of eight supplied studio interfaces. Existing source includes local audio-capable and data export controls, not an external recording, streaming, upload or publication service. Current maintenance is documentation and genuinely silent nonproducing verification only: no audio/MIDI/music generation, playback, download, musical payload reconstruction or protected content.

## Private vulnerability reporting

Use GitHub private vulnerability reporting when enabled; otherwise contact maintainer privately, requesting a channel without disclosing sensitive details if needed. Include exact source commit/path, non-reproducing observed UI/security behavior, browser/OS, safe reproduction, expected behavior and impact. No protected musical sequences, media, private recordings, exact note/pattern data, credentials or personal information in public issues. No guaranteed response term, bounty or security certification.

## Safe review

- Use isolated static source inspection or approved silent nonproducing test mocks; never run existing unmodified audio/MIDI-producing operations in this maintenance. Do not create sample, recording, buffer output or MIDI/music artifact even for a test.
- Treat input and model metadata as untrusted/private, preserve native bounds, literal rendering, clear state and stop controls. No external uploads/fetch, notes/pattern logs or unauthorized media fetching.
- Existing user-provided source/art and notices stay intact; separate original-code eligibility review excludes art/media/protected music, with material-bearing code held until rights verified. Existing source-pack checks do not establish publication rights.
- Keep tokens/secrets out of source and workflow logs. Preserve actual workflow review gates, least privilege and pinned dependencies. Structural/syntax tests are not full security audit.
- Report audio/output-producing tests held rather than bypass or fake a pass; actual new silent verification evidence required.

See [privacy](docs/privacy.md), [testing](docs/testing.md) and [release planning](docs/release-planning.md).
