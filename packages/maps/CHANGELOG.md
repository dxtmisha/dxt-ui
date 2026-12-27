# Changelog

All notable changes to this project will be documented in this file.

## [0.1.0] - 2026-12-27

### Added
- **Abstract classes**: loader, place, places service, place rules, map view, marker, marker collection and current location.
- **Google Maps**: `GoogleMapsLoader`, `GooglePlace`, `GooglePlacesService` and `GooglePlaceRules` on top of Places API (New) and Geocoding API.
- **Google Map**: `GoogleMapView`, `GoogleMapMarker` and `GoogleMapMarkerCollection` with advanced markers and information windows.
- **Current location**: `GoogleCurrentLocation` with the place of the user.
- **Optional dependencies**: `@googlemaps/js-api-loader` and `@types/google.maps`, the loader is imported dynamically.
