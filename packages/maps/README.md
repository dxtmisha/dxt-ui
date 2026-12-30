# @dxtmisha/maps

Framework-agnostic TypeScript maps library for DXT UI. Provides unified abstractions for interactive maps, markers, overlays, places autocomplete, geocoding, reverse geocoding, nearby search, geolocation, place normalization rules, geometry helpers, and China coordinate conversions across 9 global and regional providers.

## Installation

```bash
npm install @dxtmisha/maps
```

Only the Google Maps provider uses optional peer dependencies, imported dynamically on first use:

```bash
npm install @googlemaps/js-api-loader @types/google.maps
```

All other providers load their browser SDKs dynamically on demand (and reuse existing globals if already loaded).

## Supported Providers

| Region | Provider | Loader | Map View | Places Service | Place Model |
| --- | --- | --- | --- | --- | --- |
| Worldwide | Google Maps | `GoogleMapLoader` | `GoogleMapView` | `GooglePlacesService` | `GooglePlace` |
| Worldwide | OpenStreetMap (Leaflet + Nominatim) | `OpenStreetMapLoader` | `OpenStreetMapView` | `OpenStreetMapPlacesService` | `OpenStreetMapPlace` |
| Worldwide | Mapbox (GL JS + Geocoding v6) | `MapboxMapLoader` | `MapboxMapView` | `MapboxPlacesService` | `MapboxPlace` |
| Russia & CIS | Yandex Maps (v3 + Geocoder + Geosuggest) | `YandexMapLoader` | `YandexMapView` | `YandexPlacesService` | `YandexPlace` |
| Russia & CIS | 2GIS (MapGL + Catalog API 3.0) | `TwoGisMapLoader` | `TwoGisMapView` | `TwoGisPlacesService` | `TwoGisPlace` |
| China | AMap / Gaode (JS API 2.0 + REST v3) | `AmapMapLoader` | `AmapMapView` | `AmapPlacesService` | `AmapPlace` |
| China | Baidu Maps (JS API GL + Web Service API) | `BaiduMapLoader` | `BaiduMapView` | `BaiduPlacesService` | `BaiduPlace` |
| Vietnam | Goong Maps (Goong JS + REST API) | `GoongMapLoader` | `GoongMapView` | `GoongPlacesService` | `GoongPlace` |
| Vietnam | Vietmap (GL JS + REST API v3) | `VietmapMapLoader` | `VietmapMapView` | `VietmapPlacesService` | `VietmapPlace` |

> **China Coordinate Systems**: `AmapMapLoader` (GCJ-02) and `BaiduMapLoader` (BD-09) transparently convert to/from WGS-84 by default so your application code always works with standard GPS coordinates. Pass `coordinateSystem: 'gcj02'` or `'bd09'` to opt out.

## Core Map View

```typescript
import { GoogleMapLoader, GoogleMapView, MapZoomLevel } from '@dxtmisha/maps'

const loader = new GoogleMapLoader({ apiKey: 'YOUR_API_KEY' })
const element = document.getElementById('map') ?? undefined

const view = new GoogleMapView(loader, element, {
  mapId: 'DEMO_MAP_ID',
  center: { latitude: 16.0544, longitude: 108.2022 },
  zoom: MapZoomLevel.city,
  mapType: 'roadmap',
  controls: { zoom: true, scale: true, fullscreen: true }
})

await view.render()

const markerId = await view.addMarker(
  { latitude: 16.0611, longitude: 108.227 },
  { title: 'Dragon Bridge', description: 'Bridge over the Han River', draggable: true }
)

view.addPolyline([
  { latitude: 16.0544, longitude: 108.2022 },
  { latitude: 16.0611, longitude: 108.227 }
], { color: '#2563eb', weight: 4 })

view.addCircle({ latitude: 16.0611, longitude: 108.227 }, 500, { fillOpacity: 0.15 })
view.fitMarkers(40)

const unsubscribe = view.onClick((event) => {
  console.info(event.coordinates)
})

unsubscribe()
view.destroy()
```

The container element must have a non-zero height. Every provider shares the same camera (`setCenter`, `setZoom`, `zoomIn`, `zoomOut`, `panTo`, `flyTo`, `fitBounds`, `fitMarkers`, `resize`), marker (`addMarker`, `getMarker`, `getMarkers`, `updateMarker`, `removeMarker`, `clearMarkers`), overlay (`addPolyline`, `addPolygon`, `addCircle`, `remove*`, `clear*`), and event (`onClick`, `onMoveEnd`, `onZoomChange`) APIs.

## Places & Geocoding

```typescript
import { OpenStreetMapLoader, OpenStreetMapPlacesService } from '@dxtmisha/maps'

const loader = new OpenStreetMapLoader({ language: 'en' })
const places = new OpenStreetMapPlacesService(loader)

const suggestions = await places.autocomplete('Da Nang', { countryCode: 'VN', type: 'city' })
const details = await places.getPlaceById(suggestions[0].id)
const coordinates = await places.geocode('Bach Dang', { city: 'Da Nang' })
const place = await places.reverseGeocode({ latitude: 16.0544, longitude: 108.2022 })
const cities = await places.searchCities('Ho Chi', { countryCode: 'VN', strict: true })
const nearby = await places.searchNearby({ latitude: 16.0611, longitude: 108.227 }, { radius: 500 })
```

All HTTP calls run through isolated `ApiInstance` clients from `@dxtmisha/functional-basic` so they never interfere with the application's global API configuration or loading state. Provider failures are reported to `ErrorCenter` (group `maps`) and return empty results.

## Geolocation

```typescript
import { MapGeolocation } from '@dxtmisha/maps'

const geolocation = new MapGeolocation(places)

const coordinates = await geolocation.getCoordinates({ enableHighAccuracy: true })
const city = (await geolocation.getPlace())?.getCity()

const stopWatching = geolocation.watchPosition((nextCoordinates) => {
  view.panTo(nextCoordinates)
})

stopWatching()
```

## Place Rules

`PlaceRules` works uniformly across every provider using pure TypeScript ray-casting polygon checks:

```typescript
import { PlaceRules, GooglePlacesService } from '@dxtmisha/maps'

const rules = new PlaceRules([
  {
    userCountryCode: 'VN',
    rules: [
      { countryCode: 'VN', city: 'Ho Chi Minh City', override: { city: 'Saigon' } }
    ]
  }
])

const places = new GooglePlacesService(loader, rules)
```

## Utility Functions

- `calculateDistance(from, to)` — Haversine great-circle distance in meters.
- `calculateBounds(points)` — Minimal bounding box containing all points.
- `getBoundsCenter(bounds)` — Midpoint of a bounding box (antimeridian-safe).
- `isPointInBounds(point, bounds)` — Bounding box hit test (antimeridian-safe).
- `isPointInPolygon(point, polygon)` — Pure ray-casting point-in-polygon check.
- `isValidCoordinates(value)` — Runtime type guard for finite latitude/longitude values.
- `isSafeMapUrl(url)` — Validates URLs for marker icons and external resources.
- `formatCoordinates(coordinates, precision)` — Fixed-precision coordinate string.
- `resolveMapZoom(zoom, scale)` — Converts `MapZoomLevel` or numbers into clamped numeric zoom.
- `createCirclePolygon(center, radiusMeters, steps)` — Geodesic polygon approximation of a circle.
- `convertCoordinates`, `convertWgs84ToGcj02`, `convertGcj02ToWgs84`, `convertGcj02ToBd09`, `convertBd09ToGcj02`, `convertWgs84ToBd09`, `convertBd09ToWgs84` — Coordinate reference system transforms for China map providers.

## Architecture

| Abstract / Core Class | Responsibility |
| --- | --- |
| `MapLoaderAbstract` | Lazy browser SDK loader with SSR guard and deduplicated promises |
| `PlaceAbstract` | Provider-independent place model with non-destructive overrides and `toJSON()` |
| `PlaceRules` | Declarative country/region/city/district/polygon place normalization |
| `PlacesServiceAbstract` | Autocomplete, details, geocoding, reverse geocoding, nearby search |
| `MapViewAbstract` | Interactive map view with camera, markers, overlays, and events |
| `MapMarkerAbstract` | Lazy marker lifecycle with popups, dragging, and event listeners |
| `MapMarkerCollectionAbstract` | String-keyed collection of markers |
| `MapGeolocation` | Cached browser geolocation with deduplication and `watchPosition` |
| `VectorMapViewAbstract` | Shared GL JS base for Mapbox GL, Goong JS, and Vietmap GL |

## License

[MIT](LICENSE)
