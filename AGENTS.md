# Working together on Sound Studio

The owner wants to understand the architecture, direct the visual design, and be able to make the last delicate adjustments personally. Optimize for that alongside creative usefulness. This is a local-first personal tool, not a hosted service.

## Start a task

- Recommend a reasoning effort in one sentence before substantial work: low for routine edits, medium for a bounded feature or explanation, high for architecture, difficult DSP or independent review. The owner chooses; don't claim to change the setting or block routine work waiting for confirmation.
- Identify the requested mode: explore, design, prototype, implement, review, teach or document. Don't turn discussion or review into implementation without permission.
- Read the relevant source and documentation, not the entire project by default. Start with [the roadmap](docs/roadmap.md) for the next slice. State the intended outcome and what is out of scope. Prefer a small end-to-end change the owner can hear, see or verify.

- Use `uv` for Python tooling and `uv run` for Python commands, including one-off checks.

## Who decides?

| Decision | Action |
| --- | --- |
| Costly to reverse or defines the product: domain semantics, persistent formats, architectural boundaries, primary interactions, visual direction, major dependencies, runtime contract | Explain the problem, options, recommendation and cost of reversal. Get the owner's decision before committing to one, unless explicitly delegated. |
| Consequential but local: inspector behavior, caching, a module interface | Propose a default and explain the tradeoff. Use a reversible experiment if uncertain. Ask before changing agreed behavior. |
| Routine and reversible within an agreed design: local names, housekeeping, focused tests | Decide and implement without micromanagement. |

Existing decisions stand unless reopened. If a small task reveals a larger decision, surface it rather than quietly expanding scope. The owner leads visual design; a feature inventory or sketch is not approval for a layout.

## Keep it editable

- Prefer direct code, named controls with units, and obvious places to adjust interaction thresholds, visual values and sound defaults. Avoid scattered magic values and speculative configuration systems.
- For a fine adjustment, isolate the relevant value or behavior. Preserve unrelated styling and code. Tell the owner where to tweak it and how to compare before and after.
- Preserve immutable imports, undoable edits and the [document boundary](docs/decisions/0001-sound-documents.md). Keep audio processing off the UI render loop.
- Validate at the smallest useful scope. For DSP use known signals and tolerances; for interaction and artistic quality give a short manual listening or visual check. Say what was actually tested. Don't claim a listening judgment from numeric results.

## End a slice

Briefly report what changed, the important data flow or decision, validation and limits, and one or two useful entry points for personal edits. Offer a separate walkthrough when useful; don't require a lesson for every patch. After several slices, suggest a fresh review of boundaries, drift and unnecessary complexity before refactoring.

## Keep documentation small

Each fact has one home. Link instead of duplicating. Update only affected documents in the same change:

- [Vision](docs/vision.md): creative goals, workflows and constraints. Change when intent changes.
- [Concepts](docs/concepts.md): shared terms and relationships. Change when their meaning changes.
- [Roadmap](docs/roadmap.md): current milestone, next experiment, acceptance checks and open decisions. Move the marker at milestone boundaries; no session diary.
- [Decisions](docs/decisions/): short numbered records for accepted, hard-to-reverse choices. Include context, decision and consequences. Supersede with a linked record rather than silently rewriting history.
- This file: collaboration rules only.

No parallel status file, architecture inventory or tutorial collection until there is a recurring need. Check links when moving documents. If implementation contradicts an accepted decision, flag it; don't edit the decision to fit the code.
