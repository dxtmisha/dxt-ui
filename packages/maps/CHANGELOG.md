# Changelog

All notable changes to this project will be documented in this file.

## [0.2.0] - 2026-12-30

### Changed
- Standardized naming to industry conventions across classes, methods, and types:
  - `MapsLoaderAbstract` -> `MapLoaderAbstract`
  - `GoogleMapsLoader` -> `GoogleMapLoader`
  - `MapsCoordinates` -> `MapCoordinates`
  - `PlaceKind` -> `PlaceType`
  - `PlaceAbstract.is()` -> `hasData()`, `PlaceAbstract.get()` -> `getRaw()`
  - `MapMarkerCollectionAbstract` now uses string marker IDs (`marker-1` or explicit `options.id`).
- Unified `PlaceRulesAbstract` / `GooglePlaceRules` into concrete provider-agnostic `PlaceRules` with pure TypeScript polygon matching.
- Unified `CurrentLocationAbstract` / `GoogleCurrentLocation` into concrete provider-agnostic `MapGeolocation` with in-flight deduplication and `watchPosition`.
- Reorganized provider implementations into dedicated subdirectories (`abstract/`, `vector/`, `google/`, `osm/`, `mapbox/`, `yandex/`, `twogis/`, `amap/`, `baidu/`, `goong/`, `vietmap/`).

### Added
- **Attribution**: OpenStreetMap views show the credits of the active tile layer.
- **Configuration & Service Hooks**:
  - `initMaps(options)` master initializer supporting either a single map provider string or a country-to-provider map (`{ default, VN, RU, CN, ... }`), per-provider options, custom provider factory definitions (`customProviders`), shared loader/view defaults, place rules, and error center.
  - `MapConfig` static configuration storage class with `Geo.getCountry()` dynamic resolution, custom provider registry (`addCustomProvider`, `addCustomProviders`, `removeCustomProvider`, `setCustomProviders`), atomic validation, defensive cloning, and revision-based cache invalidation.
  - Dedicated per-service hooks: `useMapLoader`, `useMapView`, `useMapPlacesService`, `useMapGeolocation`, and `useMapPlaceRules`, supporting both built-in and custom providers with SSR-isolated caching via `ServerStorage`.
- **Core map functionality**:
  - Camera controls: `panTo`, `flyTo`, `zoomIn`, `zoomOut`, `fitBounds`, `fitMarkers`, `getBounds`, `getZoomNumber`, `setMapType`, `resize`.
  - Overlays: `addPolyline`, `removePolyline`, `clearPolylines`, `addPolygon`, `removePolygon`, `clearPolygons`, `addCircle`, `removeCircle`, `clearCircles`.
  - Events: `onClick`, `onMoveEnd`, `onZoomChange` with unsubscribe callbacks.
  - Marker enhancements: custom icons (URL-validated), labels, colors, draggable state, z-index, `openPopup`, `closePopup`, `onClick`, `onDragEnd`, `updateMarker`.
  - Place enhancements: `district`, `street`, `houseNumber`, `postalCode`, `bounds`, `types`, `toJSON()`.
  - Places service enhancements: lightweight `autocomplete`, `getPlaceById`, `searchNearby`, `limit`, `language`, `near`, `radius`, `bounds`.
  - Shared `VectorMapViewAbstract` / `VectorMapMarker` / `VectorMapMarkerCollection`.
- **Utility functions**: `calculateDistance`, `calculateBounds`, `getBoundsCenter`, `isPointInBounds`, `isPointInPolygon`, `isValidCoordinates`, `isSafeMapUrl`, `formatCoordinates`, `resolveMapZoom`, `createCirclePolygon`, `convertCoordinates` (WGS-84 / GCJ-02 / BD-09), `loadExternalScript`, `loadExternalStylesheet`, `createMapApiClient`.
- **Worldwide providers**: OpenStreetMap (Leaflet + Nominatim) and Mapbox (GL JS + Geocoding v6).
- **Russia & CIS providers**: Yandex Maps (v3 + Geocoder + Geosuggest) and 2GIS (MapGL + Catalog API 3.0).
- **China providers**: AMap / Gaode (JS API 2.0 + REST v3) and Baidu Maps (JS API GL + Web Service API) with automatic WGS-84 coordinate conversion.
- **Vietnam providers**: Goong Maps (Goong JS + REST API) and Vietmap (GL JS + REST API v3).

## [0.1.0] - 2026-12-27

### Added
- **Abstract classes**: loader, place, places service, place rules, map view, marker, marker collection and current location.
- **Google Maps**: `GoogleMapsLoader`, `GooglePlace`, `GooglePlacesService` and `GooglePlaceRules` on top of Places API (New) and Geocoding API.
- **Google Map**: `GoogleMapView`, `GoogleMapMarker` and `GoogleMapMarkerCollection` with advanced markers and information windows.
- **Current location**: `GoogleCurrentLocation` with the place of the user.
- **Optional dependencies**: `@googlemaps/js-api-loader` and `@types/google.maps`, the loader is imported dynamically.
