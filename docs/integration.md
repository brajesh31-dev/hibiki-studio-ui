# Standalone event schema and safe source review

The eight existing chapters enhance their own document-specific native markup, CSS and JavaScript. The source index/README identifies the exact required IDs and implemented state. Do not assume a universal custom element API, or embed a music generator in consumers. In maintenance inspect source and visual-only state without enabling sound, producing samples, playing audio or exporting MIDI.

Within the existing component document the root emits bubbling change events as source state is rendered. Bubbling does not cross iframe document boundaries. Metadata field names below describe current source schema; this document deliberately does not reproduce pitches, arrays, timing sequences, actual patterns, frequency sets, lyric material, notation or any musical output. A consumer may inspect authorized existing state metadata only, not infer consent to playback/export.

| Session | Existing event | Detail field names only |
|---|---|---|
| [Beat Tape](../beat-sequencer/beat-sequencer.js) | hibiki-beat-change | bpm, playing, step, patterns, activeTracks |
| [Pulse Mark](../tempo-tap/tempo-tap.js) | hibiki-tempo-change | bpm, running, beat, intervals |
| [Four Tracks](../synth-mixer/synth-mixer.js) | hibiki-mixer-change | playing, channels (includes effectiveGain) |
| [Chord Room](../chord-keyboard/chord-keyboard.js) | hibiki-chord-change | root, quality, inversion, notes, names, frequencies, playing |
| [Tone Envelope](../envelope-shaper/envelope-shaper.js) | hibiki-envelope-change | state fields, hold, total, playing |
| [Tape Loop](../waveform-loop/waveform-loop.js) | hibiki-loop-change | startMs, endMs, durationMs, sampleRate, playing |
| [Key Shift](../melody-transpose/melody-transpose.js) | hibiki-transpose-change | source, semitones, transposed, playing, step |
| [Press to Tape](../pattern-export/pattern-export.js) | hibiki-pattern-change | bpm, ticksPerQuarter, events, totalTicks |

Some event arrays contain musical data and are not copied or printed here. Some events are issued during initialization/render/reset; the mere event does not prove a new user authorization. Treat data as local/private and don't log or transmit the source patterns or exact values. The visual count/selection/running state may be inspected without rendering musical content.

## Source boundaries

Each ready chapter contains independent document, stylesheet, script and illustration files. Inspect actual existing paths and notices. Isolate documents when reviewing native markup IDs and avoid duplicate registration/global collisions. Existing source archive manifest includes artwork and sample-bearing code, not an approved code-only release. Do not produce/export media or MIDI during review. Use silent test doubles and non-rendering data checks with no protected output. No new npm submission.

Keep local state, labels, visible focus, valid bounds, stop/reset and reduced-motion behavior. Gain indicators are configuration, not audio peak measurements. Existing source audio-capable and export behavior remains unchanged; this maintenance is not a tutorial for reproducing music or generating files. See [privacy](privacy.md), [testing](testing.md), [release planning](release-planning.md).
