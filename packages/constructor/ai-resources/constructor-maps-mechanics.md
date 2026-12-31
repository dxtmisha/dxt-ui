---
name: constructor-maps-mechanics
description: Map mechanics — provider setup, when the view mounts, states, models, markers, overlays and controls. Use when building on Map constructors or debugging an empty or broken map. For the catalog use `ui-maps.md`.
---

# Map Mechanics (`@dxtmisha/constructor`)

Prop lists, events, slot data and expose are in `ai-types.md`. `Ui*` is a placeholder component prefix.

## 1. Setup

```ts
import { initMaps } from '@dxtmisha/maps'

initMaps({ provider: 'google', providers: { google: { apiKey, mapId } } })
```

`Map` creates the view through `useMapView`. `provider` / `providerCountryCode` override the global choice. `mapView` takes a ready view, which `Map` then does not destroy.

## 2. When the Map Appears

- The view mounts only with a **location source**: `center`, `markers` (or a `MapMarker` child) or `mapView`. Without it the `empty` state shows.
- Status: `idle` → `loading` → `ready` / `error`, with matching state classes. The error state has a retry button (`reload`).
- Error text: `errorMessage`, then the provider message, then the default. `error` forces the state.
- Give the element a size (`aspectRatio` or styles).
- Changing `provider`, `providerCountryCode`, `mapId`, `theme`, `mapStyle`, `controlsMode` or `mapView` **recreates the view**.
- `clientOnly` renders after mount (SSR), `isSkeleton` shows a placeholder.

## 3. Models and Control from Code

- `v-model:center`, `v-model:zoom`, `v-model:mapType` stay in sync with user actions.
- Exposed methods (`flyTo`, `fitMarkers`, `locateUser`, `toggleFullscreen`, `getMapView` and others) are also passed to the slots together with the state.
- Fullscreen falls back to a CSS state (`--fullscreen`) where the browser API is missing.

## 4. Markers and Overlays

```vue
<UiMap :center="center">
  <UiMapMarker id="office" v-model:coordinates="office" title="Office" :draggable="true" />
  <UiMapOverlay id="route" type="polyline" :points="route" />
</UiMap>
```

- Data form: the `markers`, `polylines`, `polygons`, `circles` props. Declarative form: `MapMarker`, `MapOverlay` children.
- Give a stable `id`.
- A marker without valid `coordinates`, or a circle without `center` and a positive `radius`, is not shown.
- `showMainMarker` marks the center, `moveMarkerOnClick` moves it.

## 5. Controls

| Way | How |
| :--- | :--- |
| Built in | `show*` flags (`showZoom`, `showSearch`, …) |
| Own | slots `topStart`, `topEnd`, `bottomStart`, `bottomEnd`, `controls`, `overlay` |
| Provider's | `controlsMode="native"` |

- Built-in controls disappear in the `empty` and `error` states, in `native` mode and when the `controls` slot is used.
- They exist only if the design lists their components (`mapControls`, `mapControlScale`, `mapControlSearch`).
- `MapControls` groups the buttons: `MapControlZoom`, `MapControlGeolocation`, `MapControlMapType`, fullscreen, fit markers.
- `MapControlScale` shows the scale bar.
- `MapControlGeolocation` moves the map to the user by default (`flyTo`); `resolvePlace` also finds the address.
- `MapControlSearch` uses `InputPlace` (a native search field if the component is not connected). Selecting a place flies to it, with zoom by place type, and puts a marker (`moveMap`, `showMarker`); clearing removes the marker. Search is biased to the map center unless `near` is set.

## 6. Using It in a Constructor

Children reach the map through the injected context (`MapContextInclude`): register a marker or overlay, read the state, call `flyTo`. Use it instead of calling the provider directly.
