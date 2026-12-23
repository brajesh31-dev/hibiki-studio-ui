# Hibiki Studio UI
Eight functional music-studio manga components with original anime artwork, real interactions, local generated sound and portable pattern export.

[Live interactive gallery](https://brajesh31-dev.github.io/hibiki-studio-ui/)

| Chapter | Folder | Actual local function |
| --- | --- | --- |
| Beat Tape | beat-sequencer | 3×16 beat sequencer and original percussion |
| Pulse Mark | tempo-tap | Real tap timing and metronome |
| Four Tracks | synth-mixer | Synth voice gain, pan, mute and master stop |
| Chord Room | chord-keyboard | MIDI chord voicings and equal-tempered frequencies |
| Tone Envelope | envelope-shaper | Actual ADSR gain automation |
| Tape Loop | waveform-loop | Same-data waveform and audio buffer selection |
| Key Shift | melody-transpose | Real melody pitch transposition and auditions |
| Press to Tape | pattern-export | Standard MIDI format 0 and JSON file export |

Every component has independent HTML, CSS, JavaScript, original WebP art, README, MIT license and local package manifest. The umbrella has a dedicated ninth cover artwork. No copied recordings, external runtime calls or autoplay. All audible controls require an explicit user action, use modest master gain, and have stop controls.

Serve the root using a local static HTTP server. Use `npm pack .` or `npm pack ./beat-sequencer` for local archive installs. Package names reserved, no npm publishing. The browser test suite uses Playwright (including assertions against real Web Audio node parameters and parsed downloaded MIDI files); offline installs gate the GitHub Pages workflow. No npm staging.
