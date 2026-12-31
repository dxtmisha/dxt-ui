---
name: ui-maps
description: Maps (`Map`, `MapControls`, `MapControlZoom`, `MapControlGeolocation`, `MapControlMapType`, `MapControlScale`, `MapControlSearch`, `MapMarker`, `MapOverlay`). Use when showing maps, markers, routes, areas or place search.
---

# Maps

Behaviour details — `@dxtmisha/constructor:constructor-maps-mechanics.md`. Providers and API keys — package `@dxtmisha/maps` (`initMaps`).

## 1. Ready Components

| Constructor | Purpose |
| :--- | :--- |
| `Map` | The map: provider view, markers, overlays, controls, loading, error and empty states |

## 2. Subcomponents — Low Priority

**Use ready components first.** A subcomponent is a part of a ready component and has **low priority**: take it only when the props and slots of the ready component cannot do the job.

| Subcomponent | Part of | Purpose |
| :--- | :--- | :--- |
| `MapControls` | `Map` | Group of control buttons in a map corner, fullscreen, fit markers |
| `MapControlZoom` | `Map` | Zoom in and out |
| `MapControlGeolocation` | `Map` | Locate the user |
| `MapControlMapType` | `Map` | Roadmap, satellite, hybrid, terrain |
| `MapControlScale` | `Map` | Scale bar |
| `MapControlSearch` | `Map` | Place search that moves the map |
| `MapMarker` | `Map` | Declarative marker |
| `MapOverlay` | `Map` | Declarative polyline, polygon or circle |

## 3. Choosing

- Standard buttons: flags on `Map` (`showZoom`, `showGeolocation`, …).
- Own layout: place `MapControl*` in the `Map` slots.
- Markers and shapes: the `markers`, `polylines`, `polygons`, `circles` props; `MapMarker` / `MapOverlay` children only when they have to be written in the template.
- Address field without a map: `InputPlace` / `InputAddress`.
