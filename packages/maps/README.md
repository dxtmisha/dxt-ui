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

## Initialization & Service Hooks

Configure the active map provider once at application startup via `initMaps()`. The `provider` parameter accepts either a single provider identifier or a country-to-provider map (`{ VN, RU, CN, default }`) resolved dynamically against `Geo.getCountry()` from `@dxtmisha/functional-basic`.

```typescript
import {
  initMaps,
  MapConfig,
  MapProvider,
  MapZoomLevel,
  useMapGeolocation,
  useMapLoader,
  useMapPlaceRules,
  useMapPlacesService,
  useMapView
} from '@dxtmisha/maps'

// 1. Single provider
initMaps({
  provider: 'google',
  providers: {
    google: { apiKey: 'YOUR_GOOGLE_API_KEY', mapId: 'DEMO_MAP_ID' }
  }
})

// 2. Country-based provider map with fallback
initMaps({
  provider: {
    VN: MapProvider.vietmap,
    RU: MapProvider.yandex,
    CN: MapProvider.amap,
    default: MapProvider.google
  },
  providers: {
    google: { apiKey: 'YOUR_GOOGLE_API_KEY', mapId: 'DEMO_MAP_ID' },
    vietmap: { apiKey: 'YOUR_VIETMAP_API_KEY' },
    yandex: { apiKey: 'YOUR_YANDEX_API_KEY' },
    amap: { apiKey: 'YOUR_AMAP_API_KEY', securityJsCode: 'YOUR_SECURITY_CODE' }
  },
  viewOptions: {
    zoom: MapZoomLevel.city,
    controls: { zoom: true, scale: true }
  }
})

// Read or update configuration via MapConfig
const activeProvider = MapConfig.getProvider()
MapConfig.setProviderByCountry('BY', MapProvider.twoGis)

// Resolve concrete provider service instances via dedicated hooks
const loader = useMapLoader()
const view = useMapView(document.getElementById('map') ?? undefined)
const places = useMapPlacesService()
const geolocation = useMapGeolocation()
const rules = useMapPlaceRules()
```

- `MapConfig` stores provider selection, per-provider options, custom provider definitions (`customProviders`), shared `loaderOptions` / `viewOptions`, `rules`, and optional `errorCenter`.
- `useMapLoader`, `useMapPlacesService`, `useMapGeolocation`, and `useMapPlaceRules` cache instances inside `ServerStorage` (request-isolated in SSR, shared per page in the browser) and automatically invalidate cached instances whenever `MapConfig` changes.
- `useMapView` creates a fresh provider map view per container wired to the shared provider loader, merging `MapConfig.getViewOptions()` with call-site options and passing `providers.google.mapId` automatically.
- Every hook also accepts optional `{ provider, countryCode, errorCenter }` overrides.

### Custom Providers

Register your own map providers (or selectively override individual factories of a built-in provider) via `customProviders` in `initMaps()` or at runtime via `MapConfig.addCustomProvider()`:

```typescript
import { initMaps, MapProvider, PlaceRules, useMapLoader, useMapView, useMapPlacesService } from '@dxtmisha/maps'

initMaps({
  provider: {
    KR: 'naver',
    default: MapProvider.google
  },
  providers: {
    google: { apiKey: 'YOUR_GOOGLE_API_KEY', mapId: 'DEMO_MAP_ID' },
    naver: { apiKey: 'YOUR_NAVER_API_KEY' }
  },
  rules: new PlaceRules([
    {
      userCountryCode: 'KR',
      rules: [
        { countryCode: 'KR', city: 'Seoul', override: { city: 'Seoul Metropolitan City' } }
      ]
    }
  ]),
  customProviders: {
    naver: {
      createLoader: ({ options, errorCenter }) => new NaverMapLoader(options, errorCenter),
      createView: ({ loader, element, options, errorCenter }) => new NaverMapView(loader, element, options, errorCenter),
      createPlacesService: ({ loader, rules, errorCenter }) => new NaverPlacesService(loader, rules, errorCenter)
    }
  }
})

const loader = useMapLoader({ countryCode: 'KR' })
const view = useMapView(element, { countryCode: 'KR' })
const places = useMapPlacesService({ countryCode: 'KR' })
```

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

### Leaflet tile attribution

`OpenStreetMapView` displays credits for the active tile source in Leaflet's attribution control.
The roadmap links to the [OpenStreetMap copyright and license page](https://www.openstreetmap.org/copyright).
Terrain also credits SRTM, Sonny and [OpenTopoMap](https://opentopomap.org/).
Satellite and hybrid share the service-wide credits from [Esri World Imagery](https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer).
Keep the attribution control visible when positioning overlays.

The loader's `attribution` option adds escaped plain text to built-in credits.
For other `tileUrl` or `tileUrls` templates, supply the provider's own credits through this option and provide any required links separately.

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

`PlaceRules` works uniformly across every provider using pure TypeScript ray-casting polygon checks. You can pass a `PlaceRules` instance (including custom subclasses), a single `PlaceRuleSet`, or an array of `PlaceRuleSet` items directly to `initMaps({ rules })`, update rules incrementally via `MapConfig.addRule()` / `MapConfig.addRules()` / `MapConfig.removeRulesByCountry()`, or pass rules per service call:

```typescript
import { initMaps, MapConfig, MapProvider, PlaceRules } from '@dxtmisha/maps'

const placeRules = new PlaceRules([
  {
    userCountryCode: 'VN',
    rules: [
      { countryCode: 'VN', city: 'Ho Chi Minh City', override: { city: 'Saigon' } }
    ]
  },
  {
    userCountryCode: 'default',
    rules: [
      { city: 'Saint Petersburg', override: { city: 'SPb' } }
    ]
  }
])

initMaps({
  provider: MapProvider.google,
  providers: { google: { apiKey: 'YOUR_GOOGLE_API_KEY' } },
  rules: placeRules
})

// Or add/remove rules incrementally at runtime
MapConfig.addRule('VN', { countryCode: 'VN', city: 'Da Nang', override: { city: 'Danang' } })
MapConfig.removeRulesByCountry('default')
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
| `MapConfig` | Static configuration storage with single-provider and country-map resolution via `Geo.getCountry()` |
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
