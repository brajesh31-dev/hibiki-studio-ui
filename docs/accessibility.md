# Accessibility acceptance

The original visual equipment is functional native input. Character art, color and motion are secondary to actual textual or semantic state. The source capabilities below are review guidance, not fresh assistive technology results or a music/audio rendering instruction.

| Existing session | Semantic/visual review target |
|---|---|
| [Beat Tape](../beat-sequencer/README.md) | Native step buttons, selected marks, tempo input, clear/restore, elapsed state |
| [Pulse Mark](../tempo-tap/README.md) | Native tap and tempo input, start/stop, interval reset and visible count |
| [Four Tracks](../synth-mixer/README.md) | Native range and mute/stop controls, configured values not measured peaks |
| [Chord Room](../chord-keyboard/README.md) | Native choices and text status, keyboard activation; no exact chord or melody reproduced |
| [Tone Envelope](../envelope-shaper/README.md) | Native duration/sustain controls, textual envelope state and reset |
| [Tape Loop](../waveform-loop/README.md) | Native bounded start/end controls, valid selection length, stop/reset |
| [Key Shift](../melody-transpose/README.md) | Native pitch selectors and offset, visible model and stop/reset; no actual phrase reproduced |
| [Press to Tape](../pattern-export/README.md) | Native input and event rows, readiness/duration, explicit export buttons, disabled/validation state where implemented |

## Silent review sequence

Use actual source IDs and native labels. Tab/Shift+Tab, applicable keyboard ranges/forms/buttons and visible focus should remain operable. Inspect selection, invalid input, disabled states, textual counts, stop/reset and motion preference without playing audio or producing music/MIDI. If an interaction normally invokes audio/output-generating APIs, use approved silent nonproducing mocks or do not execute it. Never trigger/download a MIDI, sound or musical file, or include exact pitches/patterns in report.

Check 930,390,320 CSS px where existing suite specifies them; no horizontal overflow, hidden focus or clipped stop/control labels. Verify normal/reduced motion with logical state intact; graph, selection and status should remain useful when decorative animation stops. Gallery search and selected preview title/focus/standalone link remain accessible. Manual screen-reader review of role/name/state and status timing is separate from automated checks; screen reader should not output exact musical content as evidence for this task. Report exact path/revision, viewport, input, observed semantic behavior, non-sensitive and non-reproducing evidence. See [testing](testing.md), [support](../SUPPORT.md).
