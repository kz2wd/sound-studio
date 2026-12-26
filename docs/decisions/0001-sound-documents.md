# 0001 — Sound documents are independent of the editor and engine

Status: Accepted

## Context

A design must survive editor changes, support non-destructive experimentation and be usable for listening and offline export. A future Godot adapter needs selected layers and behavior, not a copy of the editor.

## Decision

Represent sound recipes as versioned, serializable data with no executable code. Describe sources, processing connections and controls using domain concepts. Reference immutable assets rather than overwriting them. Use explicit units, ranges and seedable randomness. Make document edits undoable.

The domain does not import React, browser audio objects or editor state. The editor edits recipes. The engine consumes the domain description, resolved audio assets and evaluation inputs such as duration and parameter values. It does not read the UI or require a particular file picker or storage backend. A persisted document and a live audio graph are different objects.

Keep rendered audio, measurement caches and live playback state outside the recipe. Store intentional notes, project arrangements and other authored work as persistent data where appropriate, not in disposable caches.

## Consequences

- Validate saved data and provide a migration policy before changing a released format. Format versions are not creative revision history.
- Translate edits to live processing without treating the live graph as the master copy. Avoid requiring an engine restart for every slider change.
- Exporters must distinguish what remains adjustable, what is rendered into audio and what cannot be represented. Do not silently discard behavior.
- Reject saving live Web Audio nodes or component state as the sound format. This decision does not select a DSP library, graph schema, persistence backend or history algorithm.
