# Shared vocabulary

These are working meanings, not a database schema or a commitment to a particular UI. See the [document decision](decisions/0001-sound-documents.md).

## What we keep

| Term | Meaning |
| --- | --- |
| Asset | Immutable imported media with source identity and provenance: creator, origin, license and credit information where available. Unknown rights are not CC0. |
| Sound document | Editable recipe for producing audio from generators, assets and processing. A recording can be heard directly without first authoring a complicated recipe. |
| Render | Audio produced for a chosen output, duration, control settings and random state. A continuous generator need not have a natural end. |
| Project | Creative context for an idea: references, notes, experiments, arrangements and potentially several outputs. Not synonymous with one sound. |
| Reference | A sound or region used for comparison or inspiration. Referencing it for listening is different from using its audio in a render. |
| Excerpt | A selected interval kept as a reusable non-destructive source, with a link to its origin. A temporary selection need not create a library item. |
| Library | A way to find and audition assets, sounds and materials. Being saved and being prominent in discovery are different concerns. |
| Finding | Something intentionally kept from analysis, such as a marked region with a note or a proposed set of partials. Unlike a cached spectrogram, it records creative intent. |

A source used through nested groups still needs its provenance. Exports should report contributing sources and distinguish required attribution from voluntary credit. An unrelated listening reference should not be listed automatically as sampled audio.

## How a recipe works

- **Source:** sample reader or generator (sine, noise, etc.).
- **Modifier:** transforms audio. Selection/trim limits a region; looping repeats it. Crossfades can soften seams but cannot make every rhythm or evolving texture seamless.
- **Stack:** an ordered chain of processing steps. Order changes the result.
- **Mixer:** combines inputs with individual timing and level. A timeline can edit these relationships.
- **Graph:** connections between sources, modifiers, mixers and controls. Stacks are simple paths through the graph, not a second recipe format.
- **Group or prefab:** a reusable patch, for example a motor with periodic vibration and bearings. Whether inserting one copies or links it is still open.
- **Material:** a sound recipe presented as an instrument with meaningful controls. Making a material should not mean reauthoring the sound in another system.
- **Parameter:** a named input with a default, range or choices, and units where meaningful. A knob, slider or toggle is a way to edit it, not its definition.
- **Mapping:** translates a parameter into a target value, possibly with a curve. One parameter can drive several targets.
- **Modulator:** produces changes over time, such as an envelope, slow oscillator or seeded fluctuation.
- **Preset:** named parameter values for the same material. A different patch structure is a separate design variation, not just a preset.

Example: expose `wear` from 0 to 1 on a light. Map it to buzz level and dropout rate. A random modulator determines individual dropout times. “New” and “barely working” can be two presets. The artist controls wear without manually scheduling every flicker.

## Listening and measurement

Keep these perspectives distinct and combinable:

- **Origin and meaning:** recorded waterfall, imagined turbine, industrial theme.
- **Function:** impact, transition, repeating loop, continuous emitter, ambience.
- **Acoustics:** measured brightness, periodicity, frequency distribution, attack time, noise-like character. Measurements depend on region and settings.
- **Impression:** intimate, threatening, tender, massive. These are personal and contextual. A measured feature may be a useful clue, not a universal emotional label.
- **Structure:** number of editable layers, or a hypothesis about audible components. Neither tells us how many physical emitters were in a recording.

### What would it take to rebuild this with sines?

A finite sampled signal can be represented by Fourier components with both magnitude and phase, including any constant offset. That exact representation may take many components and say little about how to make the sound editable. A magnitude spectrogram alone does not retain the original phases.

For a useful sketch, select a short region and look for persistent ridges in the spectrogram. Track their frequencies and levels over time. Try a few sine voices with envelopes, compare by ear, then ask what is missing. A hiss may be simpler to model with shaped noise; an attack may need a short burst or an excerpt. Stable tones need not be harmonics of one fundamental.

For an impact, inspect the onset and decay separately. For a loop, listen across the seam and check repetition. For a transition, follow how the spectrum moves. Reconstruction difficulty depends on the target: matching the waveform, matching the perceived identity and making an expressive control are different problems.

## Preview and delivery

**Preview** is what we listen through. **Bake** means include processing in rendered audio. A room effect can be auditioned without being baked. **Runtime control** means the game can still change something after export. A baked filter is audible but no longer adjustable unless the runtime separately supports that behavior. Export must make the distinction visible.
