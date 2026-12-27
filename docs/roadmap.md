# Roadmap

**Current: interaction prototype.** Open the [standalone sound map](../prototype/index.html) directly in a browser. Drag to move, scroll to zoom, click a sound to listen and inspect its waveform, then press Escape to stop and dismiss. Try switching sounds without losing your place. Positions and synthesized examples are temporary. The [vision](vision.md) describes the experience; [concepts](concepts.md) defines the vocabulary. The sequence below is proposed, not a frozen backlog.

## Next experiment — find the hum

The owner sketches the interaction. Start with “a tired fluorescent light in a safe room.” Use a small handful of personal or cleared recordings, including one with a useful hum and distracting background noise.

1. Start from the idea or enter by wandering. Audition nearby candidates and switch back to a favorite without losing position.
2. Focus a recording. Mark the interesting seconds, loop the selection and inspect its waveform and spectrogram.
3. Keep the region with one note: “steady low tone, uneven fizz above it.” Return to browsing, then find the region again from the project.
4. Sketch the next move: compare the excerpt with a sine tone. Where does the new sound appear? What survives leaving and coming back?

**Check:** Can the artist follow curiosity without organizing files, losing a reference or committing every trial to the global library? Can they tell what is playing and stop it immediately? Try the same path without starting a project.

**Decide from the sketch:** What stays visible during focus? Which state belongs to a sound, a project or the whole app? How does an experiment become a reusable library entry? Don't settle the full graph format or spatial navigation algorithm to answer these questions.

## Candidate implementation slices

1. **Hear and inspect.** Local import, immediate audition, stop, selection loop, waveform and spectrogram. Verify with a known tone and a short recording. Compare two regions without losing either.
2. **Keep a discovery.** Save and reopen a project with source credit, reference, marked excerpt and note. Verify the original stays intact. Establish undo for authored changes and an explicit way to back up work.
3. **Reconstruct the light.** Sine, gain, filter, seeded noise and a mixer. Compare a partial reconstruction with the reference. Audition intermediate stages. Render a chosen duration to WAV and listen in Godot.
4. **Build a family.** Make a metallic impact and a continuous factory machine. Test chains, mixer timing, loop seams, reusable groups and preset browsing. Combine machines into a factory ambience. Use a fictional creature to challenge mechanical assumptions.
5. **Play the material.** Build the [thruster](vision.md) and vary power without editing each layer. Verify a fixed render still works independently of any game plugin.
6. **Optional Godot adapter.** Export rendered stems, credits and supported parameter mappings. Demonstrate one adjustable control in Godot; report baked and unsupported behavior. No full procedural runtime.

## Questions to revisit when they matter

- **Discovery:** compare a 2D map with a simple ranked list using the same candidates. Can an axis change help find something noisier but equally steady? Test dense variants, contextual favorites and missing descriptors before trying 3D.
- **Analysis:** compare a remembered global tool layout with per-sound regions and pinned findings. Does a special layout for impacts help enough to justify it?
- **Composition:** when does a chain need explicit wires? Should prefab edits propagate? Distinguish undo, named variations and project snapshots before adding revision history.
- **Engineering:** start by evaluating Vite, React, TypeScript and native Web Audio for the first slice. Compare libraries against concrete gaps in playback, analysis, rendering or scheduling before adopting them. Keep the [document decision](decisions/0001-sound-documents.md) independent of that choice.
