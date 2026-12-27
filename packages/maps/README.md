# @dxtmisha/maps

Framework-agnostic maps library for DXT UI. Plain TypeScript classes without Vue or any other UI framework.

## Installation

```bash
npm install @dxtmisha/maps
```

The Google Maps implementation needs optional dependencies, which are imported only on first use:

```bash
npm install @googlemaps/js-api-loader @types/google.maps
```

The API key needs **Maps JavaScript API**, **Places API (New)** and **Geocoding API** enabled.

## Map

```typescript
import { GoogleMapsLoader, GoogleMapView, MapZoomLevel } from '@dxtmisha/maps'

const loader = new GoogleMapsLoader({ apiKey: 'YOUR_API_KEY' })
const element = document.getElementById('map') ?? undefined

const view = new GoogleMapView(loader, element, {
  mapId: 'DEMO_MAP_ID',
  center: { latitude: 16.0544, longitude: 108.2022 }
})

await view.render()
await view.addMarker(
  { latitude: 16.0611, longitude: 108.227 },
  { title: 'Dragon Bridge', description: 'Bridge over the Han River' }
)

view.setZoom(MapZoomLevel.street)
view.destroy()
```

The container needs a height. Markers require a Map ID from Google Cloud Console, `DEMO_MAP_ID` is for testing only.

Add markers after `render` has finished. Without `center` the browser asks for the location of the user.
A click moves the main marker, turn it off with `moveMarkerOnClick: false`.

## Places search

```typescript
import { GoogleMapsLoader, GooglePlacesService } from '@dxtmisha/maps'

const loader = new GoogleMapsLoader({ apiKey: 'YOUR_API_KEY' })
const places = new GooglePlacesService(loader)

const cities = await places.searchCities('Da N', { countryCode: 'VN', strict: true })
const addresses = await places.searchAddresses('Bach Dang', { city: 'Da Nang' })
const coordinates = await places.geocode('Bach Dang', { city: 'Da Nang' })
const place = await places.reverseGeocode({ latitude: 16.0544, longitude: 108.2022 })
```

Create one loader and share it: Google accepts the connection options only once per page.

Every suggestion is completed by a Place Details request, which Google bills separately.
Debounce the input before calling the search.

Failures are reported to `ErrorCenter` of `@dxtmisha/functional-basic` (group `maps`), and the methods return an empty result.

## Current location

```typescript
import { GoogleCurrentLocation } from '@dxtmisha/maps'

const location = new GoogleCurrentLocation(places)

const coordinates = await location.getCoordinates()
const city = (await location.getPlace())?.getCity()
```

The browser asks the user for permission. Without it both methods return `undefined`.

## Place rules

Rules rewrite fields of found places. They are chosen by the country of the user,
and their conditions are checked against English data.

```typescript
import { GooglePlaceRules, GooglePlacesService } from '@dxtmisha/maps'

const rules = new GooglePlaceRules(loader, [
  {
    userCountryCode: 'VN',
    rules: [
      { countryCode: 'VN', city: 'Ho Chi Minh City', override: { city: 'Saigon' } }
    ]
  }
])

const places = new GooglePlacesService(loader, rules)
```

## Abstract classes

| Class | Purpose | Google implementation |
| --- | --- | --- |
| `MapsLoaderAbstract` | Loading of the map SDK | `GoogleMapsLoader` |
| `PlaceAbstract` | Data of a place | `GooglePlace` |
| `PlacesServiceAbstract` | Autocomplete and geocoding | `GooglePlacesService` |
| `PlaceRulesAbstract` | Rules that rewrite places | `GooglePlaceRules` |
| `MapViewAbstract` | Map in a DOM element | `GoogleMapView` |
| `MapMarkerAbstract` | One marker | `GoogleMapMarker` |
| `MapMarkerCollectionAbstract` | Markers of a map | `GoogleMapMarkerCollection` |
| `CurrentLocationAbstract` | Location of the user | `GoogleCurrentLocation` |

## License

[MIT](LICENSE)
