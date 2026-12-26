# Hibiki Studio design

Eight late-night recording-room manga sessions in inked editorial panels. Navy and teal equipment, cream manuscript paper, muted magenta and amber stage-light accents distinguish the visual identity from the woodland and railway kits. Original expressive musicians and engineers appear alongside drum pads, metronome, console faders, keyboard, envelope screen, tape reels, paper strips and punched event rolls.

![Original midnight session cover](art/midnight-session-cover.webp)

The visual metaphor follows real supplied local model state. Grid and selection highlights, count and tempo readout, gain display (configured not acoustic peaks), keyboard state, envelope curve, loop selection, editable pitch metadata and event duration are functional visual mappings. This documentation describes interface behavior only: no exact musical content, melody, rhythm pattern, notation, arrangement, audio or MIDI output reproduced.

| Session | Object and visual state |
|---|---|
| Beat Tape | Step grid and actual selected pads/playhead state |
| Pulse Mark | Wooden metronome and measured time/count |
| Four Tracks | Console faders, configured level/pan and mute state |
| Chord Room | Piano-shaped key markers and generic selected pitch metadata |
| Tone Envelope | Screen curve following editable parameter model |
| Tape Loop | Tape visualization and actual selected boundaries |
| Key Shift | Paper strips depicting supplied source/shifted metadata |
| Press to Tape | Punched event roll and duration/readiness |

Preserve actual supplied source and artwork, all eight titles and visual behavior, no new components or art. Native target names, visible focus, disabled/invalid and reset/stop states, textual labels and reduced-motion preference should keep interactions usable without relying on sound or color. During maintenance no playback, audio generation or MIDI production occurs; silent review only. Original code eligibility reviewed separately from existing sample material and art rights. The gallery source remains a visual index with an actual selected preview. See [motion](docs/motion.md), [accessibility](docs/accessibility.md), and [testing](docs/testing.md).
