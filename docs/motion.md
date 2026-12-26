# Studio visual choreography

The original drum-grid, metronome, console, keyboard, envelope screen, tape reel and paper strips are state-bearing UI objects. The source visual model remains unchanged; these descriptions do not reconstruct, render or specify musical content.

- Beat Tape: pad highlights and playhead state follow existing selection and timing metadata, clear/reset affect actual local grid.
- Pulse Mark: visual timing indicator and running/count state reflect elapsed model and user tap input.
- Four Tracks: fader position, pan and mute status reflect configured channel values; visual level is not a sampled peak meter.
- Chord Room: visual key state follows generic selected metadata and inversions; no exact note or chord content reproduced.
- Tone Envelope: screen curve and textual parameter state reflect the existing editable envelope model.
- Tape Loop: selection markers and visible selected duration remain bounded by current model; no waveform samples printed/generated.
- Key Shift: visual source/shifted strips follow supplied metadata; never include pitches/melody content as a maintenance artifact.
- Press to Tape: current event roll and duration follow editable metadata; do not trigger actual output file creation/export.

Preserve logical state independently of transition completion; reversals, disabled/invalid states, reset and stop need actual semantics. Reduced motion suppresses decoration without concealing local model status. Gallery title focus and reduced-motion scroll remain. Silent mocks or read-only visual/state review only; output playback or export are not part of this maintenance. Existing user-provided audio-capable source remains untouched. See [DESIGN](../DESIGN.md), [accessibility](accessibility.md), [testing](testing.md).
