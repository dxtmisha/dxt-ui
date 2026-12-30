<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { ErrorCenter, type ErrorCenterCauseItem } from '@dxtmisha/functional'
import type {
  MapCircleItem,
  MapControlDirection,
  MapControlPosition,
  MapControlsMode,
  MapErrorEvent,
  MapGeolocationEvent,
  MapMarkerEvent,
  MapMarkerItem,
  MapPolygonItem,
  MapPolylineItem
} from '@dxtmisha/constructor'
import type { InputPlaceErrorEvent, InputPlaceSelectEvent } from '@dxtmisha/constructor/InputPlace'
import type { MapExpose } from '@dxtmisha/constructor/Map'
import {
  MapConfig,
  MapProvider,
  type MapClickEvent,
  type MapCoordinates,
  type MapType,
  type MapViewportState
} from '@dxtmisha/maps'

import {
  createDemoGeolocation,
  createDemoMapView,
  createDemoPlacesService
} from '../../media/maps/mapDemoFixtures'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const DANANG_CENTER: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
const HANOI_CENTER: MapCoordinates = { latitude: 21.0285, longitude: 105.8542 }
const SAIGON_CENTER: MapCoordinates = { latitude: 10.7769, longitude: 106.7009 }
const MOSCOW_CENTER: MapCoordinates = { latitude: 55.7558, longitude: 37.6173 }
const BEIJING_CENTER: MapCoordinates = { latitude: 39.9042, longitude: 116.4074 }

type LiveProviderKey = Exclude<MapProvider, MapProvider.openStreetMap>

const liveProviderOptions: Array<{ label: string, value: LiveProviderKey }> = [
  { label: 'Google Maps (google)', value: MapProvider.google },
  { label: 'Yandex Maps (yandex)', value: MapProvider.yandex },
  { label: 'Mapbox (mapbox)', value: MapProvider.mapbox },
  { label: '2GIS (twoGis)', value: MapProvider.twoGis },
  { label: 'AMap / Gaode (amap)', value: MapProvider.amap },
  { label: 'Baidu Maps (baidu)', value: MapProvider.baidu },
  { label: 'Goong Maps (goong)', value: MapProvider.goong },
  { label: 'Vietmap (vietmap)', value: MapProvider.vietmap }
]

const envGoogleApiKey = String(import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '')
const envYandexApiKey = String(import.meta.env.VITE_YANDEX_MAPS_API_KEY ?? '')
const envYandexSuggestApiKey = String(import.meta.env.VITE_YANDEX_MAPS_SUGGEST_API_KEY ?? '')
const liveProvider = ref<LiveProviderKey>(MapProvider.google)
const liveApiKey = ref<string>(envGoogleApiKey)
const liveLanguage = ref<string>('')
const liveGoogleMapId = ref<string>('DEMO_MAP_ID')
const liveYandexSuggestApiKey = ref<string>(envYandexSuggestApiKey)
const liveYandexGeocoderApiKey = ref<string>('')
const liveTwoGisCatalogApiKey = ref<string>('')
const liveAmapSecurityJsCode = ref<string>('')
const liveRestApiKey = ref<string>('')
const liveGoongMapTilesKey = ref<string>('')
const liveProviderMounted = ref<boolean>(Boolean(envGoogleApiKey))
const liveProviderRenderKey = ref<number>(0)
const liveProviderMapRef = ref<MapExpose>()
const liveProviderCenter = ref<MapCoordinates>({ ...DANANG_CENTER })
const liveProviderZoom = ref<number>(13)
const liveProviderMapType = ref<MapType>('roadmap')
const liveProviderLastClick = ref<string>('Click anywhere on the map')
const liveProviderLastSearch = ref<string>('none')
const liveProviderError = ref<string>('none')
const liveProviderMarkers = ref<MapMarkerItem[]>([
  {
    id: 'live-dragon-bridge',
    coordinates: { latitude: 16.0611, longitude: 108.2275 },
    title: 'Dragon Bridge',
    description: 'Da Nang iconic bridge',
    draggable: true
  },
  {
    id: 'live-my-khe',
    coordinates: { latitude: 16.0596, longitude: 108.2456 },
    title: 'My Khe Beach',
    description: 'Da Nang beachfront'
  }
])
const liveProviderPolylines: MapPolylineItem[] = [
  {
    id: 'live-han-route',
    points: [
      { latitude: 16.0544, longitude: 108.2022 },
      { latitude: 16.0611, longitude: 108.2275 },
      { latitude: 16.0596, longitude: 108.2456 }
    ],
    color: '#2563eb',
    weight: 3
  }
]
const liveProviderCircles: MapCircleItem[] = [
  {
    id: 'live-danang-zone',
    center: DANANG_CENTER,
    radius: 1500,
    strokeColor: '#059669',
    fillColor: '#10b981',
    fillOpacity: 0.14
  }
]

const getDefaultCenterForProvider = (provider: LiveProviderKey): MapCoordinates => {
  switch (provider) {
    case MapProvider.yandex:
    case MapProvider.twoGis:
      return { ...MOSCOW_CENTER }
    case MapProvider.amap:
    case MapProvider.baidu:
      return { ...BEIJING_CENTER }
    default:
      return { ...DANANG_CENTER }
  }
}

const loadLiveProviderMap = (): void => {
  const apiKey = liveApiKey.value.trim()
  const language = liveLanguage.value.trim() || undefined
  const provider = liveProvider.value

  if (!apiKey) {
    liveProviderError.value = `Enter an API key for ${provider} first`
    return
  }

  liveProviderError.value = 'none'
  liveProviderCenter.value = getDefaultCenterForProvider(provider)

  switch (provider) {
    case MapProvider.google:
      MapConfig.setProviderOptions(MapProvider.google, {
        apiKey,
        mapId: liveGoogleMapId.value.trim() || 'DEMO_MAP_ID',
        ...(language ? { language } : {})
      })
      break
    case MapProvider.yandex:
      MapConfig.setProviderOptions(MapProvider.yandex, {
        apiKey,
        ...(liveYandexSuggestApiKey.value.trim() ? { suggestApiKey: liveYandexSuggestApiKey.value.trim() } : {}),
        ...(liveYandexGeocoderApiKey.value.trim() ? { geocoderApiKey: liveYandexGeocoderApiKey.value.trim() } : {}),
        ...(language ? { language } : {})
      })
      break
    case MapProvider.mapbox:
      MapConfig.setProviderOptions(MapProvider.mapbox, {
        apiKey,
        ...(language ? { language } : {})
      })
      break
    case MapProvider.twoGis:
      MapConfig.setProviderOptions(MapProvider.twoGis, {
        apiKey,
        ...(liveTwoGisCatalogApiKey.value.trim() ? { catalogApiKey: liveTwoGisCatalogApiKey.value.trim() } : {}),
        ...(language ? { language } : {})
      })
      break
    case MapProvider.amap:
      MapConfig.setProviderOptions(MapProvider.amap, {
        apiKey,
        ...(liveAmapSecurityJsCode.value.trim() ? { securityJsCode: liveAmapSecurityJsCode.value.trim() } : {}),
        ...(liveRestApiKey.value.trim() ? { restApiKey: liveRestApiKey.value.trim() } : {}),
        ...(language ? { language } : {})
      })
      break
    case MapProvider.baidu:
      MapConfig.setProviderOptions(MapProvider.baidu, {
        apiKey,
        ...(liveRestApiKey.value.trim() ? { restApiKey: liveRestApiKey.value.trim() } : {}),
        ...(language ? { language } : {})
      })
      break
    case MapProvider.goong:
      MapConfig.setProviderOptions(MapProvider.goong, {
        apiKey,
        ...(liveGoongMapTilesKey.value.trim() ? { mapTilesKey: liveGoongMapTilesKey.value.trim() } : {}),
        ...(language ? { language } : {})
      })
      break
    case MapProvider.vietmap:
      MapConfig.setProviderOptions(MapProvider.vietmap, {
        apiKey,
        ...(language ? { language } : {})
      })
      break
  }

  liveProviderMounted.value = true
  liveProviderRenderKey.value += 1
}

const unmountLiveProviderMap = (): void => {
  liveProviderMounted.value = false
  liveProviderError.value = 'none'
}

const handleLiveProviderChange = (provider: LiveProviderKey): void => {
  unmountLiveProviderMap()

  if (provider === MapProvider.google) {
    liveApiKey.value = envGoogleApiKey
    liveLanguage.value = ''
  } else if (provider === MapProvider.yandex) {
    liveApiKey.value = envYandexApiKey
    liveYandexSuggestApiKey.value = envYandexSuggestApiKey
    liveLanguage.value = 'ru_RU'
  } else {
    liveApiKey.value = ''
  }
}

const handleLiveProviderClick = (event: MapClickEvent): void => {
  liveProviderLastClick.value = `${event.coordinates.latitude.toFixed(5)}, ${event.coordinates.longitude.toFixed(5)}`
}

const handleLiveProviderSearchSelect = (event: InputPlaceSelectEvent): void => {
  liveProviderLastSearch.value = event.value
  liveProviderError.value = 'none'
}

const handleLiveProviderSearchError = (event: InputPlaceErrorEvent): void => {
  liveProviderError.value = event.error instanceof Error ? event.error.message : String(event.error)
}

const handleLiveProviderError = (event: MapErrorEvent): void => {
  liveProviderError.value = event.message
}

const handleMapsErrorCenter = (cause: ErrorCenterCauseItem): void => {
  if (!liveProviderMounted.value) {
    return
  }

  const rawDetails = cause.details
  const detailMessage = rawDetails instanceof Error
    ? rawDetails.message
    : (typeof rawDetails === 'string' ? rawDetails : '')
  const message = detailMessage || cause.message || cause.code

  if (message.includes('Simulated map provider initialization error')) {
    return
  }

  liveProviderError.value = `${cause.code}: ${message}`
}

onMounted(() => {
  ErrorCenter.addHandler('maps', handleMapsErrorCenter)
})

onUnmounted(() => {
  ErrorCenter.removeHandler('maps', handleMapsErrorCenter)
})

// Live OpenStreetMap (Leaflet — no API key required)
const liveOsmMapRef = ref<MapExpose>()
const liveOsmCenter = ref<MapCoordinates>({ ...DANANG_CENTER })
const liveOsmZoom = ref<number>(13)
const liveOsmMapType = ref<MapType>('roadmap')
const liveOsmLastClick = ref<string>('Click anywhere on the map')
const liveOsmLastSearch = ref<string>('none')
const liveOsmMarkers = ref<MapMarkerItem[]>([
  {
    id: 'osm-dragon-bridge',
    coordinates: { latitude: 16.0611, longitude: 108.2275 },
    title: 'Dragon Bridge',
    description: 'Da Nang iconic bridge (OpenStreetMap)',
    draggable: true
  },
  {
    id: 'osm-my-khe',
    coordinates: { latitude: 16.0596, longitude: 108.2456 },
    title: 'My Khe Beach',
    description: 'Da Nang beachfront'
  }
])
const liveOsmPolylines: MapPolylineItem[] = [
  {
    id: 'osm-han-route',
    points: [
      { latitude: 16.0544, longitude: 108.2022 },
      { latitude: 16.0611, longitude: 108.2275 },
      { latitude: 16.0596, longitude: 108.2456 }
    ],
    color: '#2563eb',
    weight: 3
  }
]
const liveOsmCircles: MapCircleItem[] = [
  {
    id: 'osm-danang-zone',
    center: DANANG_CENTER,
    radius: 1500,
    strokeColor: '#059669',
    fillColor: '#10b981',
    fillOpacity: 0.14
  }
]

const handleLiveOsmClick = (event: MapClickEvent): void => {
  liveOsmLastClick.value = `${event.coordinates.latitude.toFixed(5)}, ${event.coordinates.longitude.toFixed(5)}`
}

const handleLiveOsmSearchSelect = (event: InputPlaceSelectEvent): void => {
  liveOsmLastSearch.value = event.value
}

// 1. Main interactive declarative Map
const mainMapRef = ref<MapExpose>()
const mainCenter = ref<MapCoordinates>({ ...DANANG_CENTER })
const mainZoom = ref<number>(13)
const mainMapType = ref<MapType>('roadmap')
const mainMapView = createDemoMapView({
  initialCenter: DANANG_CENTER,
  initialZoom: 13,
  providerLabel: 'InteractiveDemoMap'
})
const mainGeolocation = createDemoGeolocation(() => 'success')
const mainPlacesService = createDemoPlacesService()
const mainMarkers = ref<MapMarkerItem[]>([
  {
    id: 'dragon-bridge',
    coordinates: { latitude: 16.0611, longitude: 108.2275 },
    title: 'Dragon Bridge',
    description: 'Da Nang landmark',
    label: 'Dragon',
    color: '#2563eb',
    draggable: true,
    openPopup: true
  },
  {
    id: 'my-khe',
    coordinates: { latitude: 16.0596, longitude: 108.2456 },
    title: 'My Khe Beach',
    description: 'East sea beach',
    label: 'Beach',
    color: '#059669'
  }
])
const mainPolylines = ref<MapPolylineItem[]>([
  {
    id: 'route-river',
    points: [
      { latitude: 16.0544, longitude: 108.2022 },
      { latitude: 16.0611, longitude: 108.2275 },
      { latitude: 16.0596, longitude: 108.2456 }
    ],
    color: '#2563eb',
    weight: 3
  }
])
const mainPolygons = ref<MapPolygonItem[]>([
  {
    id: 'zone-center',
    points: [
      { latitude: 16.0460, longitude: 108.1980 },
      { latitude: 16.0680, longitude: 108.2050 },
      { latitude: 16.0540, longitude: 108.2260 }
    ],
    strokeColor: '#16a34a',
    fillColor: '#22c55e',
    fillOpacity: 0.2
  }
])
const mainCircles = ref<MapCircleItem[]>([
  {
    id: 'delivery-radius',
    center: DANANG_CENTER,
    radius: 1600,
    strokeColor: '#7c3aed',
    fillColor: '#8b5cf6',
    fillOpacity: 0.16
  }
])
const mainEvents = ref<string[]>([])

const pushMapEvent = (name: string, payload?: unknown): void => {
  mainEvents.value = [
    `${name}${payload !== undefined ? ` ${JSON.stringify(payload)}` : ''}`,
    ...mainEvents.value.slice(0, 7)
  ]
}

const addRandomMarker = (): void => {
  const index = mainMarkers.value.length + 1
  const offset = (index % 5) * 0.004
  mainMarkers.value = [
    ...mainMarkers.value,
    {
      id: `extra-pin-${index}`,
      coordinates: {
        latitude: Number((16.048 + offset).toFixed(4)),
        longitude: Number((108.208 + offset * 1.4).toFixed(4))
      },
      title: `Point #${index}`,
      label: `P${index}`,
      color: '#dc2626',
      draggable: true
    }
  ]
}

const removeLastMarker = (): void => {
  if (mainMarkers.value.length > 0) {
    mainMarkers.value = mainMarkers.value.slice(0, -1)
  }
}

// 2. Modular slot-composed map
const composedCenter = ref<MapCoordinates>({ ...SAIGON_CENTER })
const composedZoom = ref<number>(13)
const composedMapType = ref<MapType>('roadmap')
const composedPin = ref<MapCoordinates>({ latitude: 10.7725, longitude: 106.6980 })
const composedMapView = createDemoMapView({
  initialCenter: SAIGON_CENTER,
  initialZoom: 13,
  providerLabel: 'ModularSlotMap'
})
const composedRoute: MapCoordinates[] = [
  { latitude: 10.7769, longitude: 106.7009 },
  { latitude: 10.7725, longitude: 106.6980 },
  { latitude: 10.7822, longitude: 106.7061 }
]

// 3. Simulated provider error with retry recovery
const shouldFailProvider = ref<boolean>(true)
const recoveryMapView = createDemoMapView({
  initialCenter: HANOI_CENTER,
  initialZoom: 12,
  providerLabel: 'RecoveredMap',
  shouldFailRender: () => shouldFailProvider.value
})
const recoveryMapRef = ref<MapExpose>()

const recoverProviderAndRetry = async (): Promise<void> => {
  shouldFailProvider.value = false
  await recoveryMapRef.value?.reload()
}

// 4. Aspect ratios, D1 tokens, palettes
const aspectRatios = ['wide', 'standard', 'square', 'auto'] as const
const roundings = ['none', 'sm', 'md', 'lg', 'xl'] as const
const palettes = ['blue', 'emerald', 'red', 'purple'] as const
const aspectViews = aspectRatios.map(ratio => ({
  ratio,
  view: createDemoMapView({ initialCenter: DANANG_CENTER, initialZoom: 12, providerLabel: `ratio:${ratio}` })
}))
const roundedViews = roundings.map(radius => ({
  radius,
  view: createDemoMapView({ initialCenter: DANANG_CENTER, initialZoom: 12, providerLabel: `rounded:${radius}` })
}))
const paletteViews = palettes.map(color => ({
  color,
  view: createDemoMapView({ initialCenter: DANANG_CENTER, initialZoom: 12, providerLabel: `palette:${color}` })
}))

// 5. Additional views for controlsMode, dark, RTL, narrow, slots
const nativeControlsView = createDemoMapView({ initialCenter: DANANG_CENTER, initialZoom: 12, providerLabel: 'NativeMode' })
const slotsView = createDemoMapView({ initialCenter: DANANG_CENTER, initialZoom: 13, providerLabel: 'SlotsMap' })
const darkView = createDemoMapView({ initialCenter: DANANG_CENTER, initialZoom: 13, initialMapType: 'satellite', providerLabel: 'DarkMap' })
const rtlView = createDemoMapView({ initialCenter: DANANG_CENTER, initialZoom: 13, providerLabel: 'RtlMap' })
const narrowView = createDemoMapView({ initialCenter: DANANG_CENTER, initialZoom: 13, providerLabel: 'Narrow320' })
const disabledView = createDemoMapView({ initialCenter: DANANG_CENTER, initialZoom: 12, providerLabel: 'DisabledMap' })
const loadingView = createDemoMapView({ initialCenter: DANANG_CENTER, initialZoom: 12, providerLabel: 'LoadingMap' })
const lifecycleView = createDemoMapView({ initialCenter: HANOI_CENTER, initialZoom: 12, providerLabel: 'LifecycleMap' })
const isLifecycleMounted = ref<boolean>(true)

// 6. Interactive combination playground
const playgroundView = createDemoMapView({ initialCenter: DANANG_CENTER, initialZoom: 13, providerLabel: 'Playground' })
const playgroundControlsMode = ref<MapControlsMode>('custom')
const playgroundAspectRatio = ref<(typeof aspectRatios)[number]>('wide')
const playgroundRounded = ref<(typeof roundings)[number]>('lg')
const playgroundPalette = ref<(typeof palettes)[number]>('blue')
const playgroundControlsPosition = ref<MapControlPosition>('topEnd')
const playgroundControlsDirection = ref<MapControlDirection>('vertical')
const playgroundScalePosition = ref<MapControlPosition>('bottomStart')
const playgroundSearchPosition = ref<MapControlPosition>('topStart')
const playgroundBordered = ref<boolean>(true)
const playgroundElevated = ref<boolean>(false)
const playgroundShowControls = ref<boolean>(true)
const playgroundShowZoom = ref<boolean>(true)
const playgroundShowGeolocation = ref<boolean>(true)
const playgroundShowMapType = ref<boolean>(true)
const playgroundShowScale = ref<boolean>(true)
const playgroundShowSearch = ref<boolean>(true)
const playgroundShowFullscreen = ref<boolean>(true)
const playgroundShowFitMarkers = ref<boolean>(true)
const playgroundDisabled = ref<boolean>(false)
const playgroundLoading = ref<boolean>(false)
const playgroundError = ref<boolean>(false)
</script>

<template>
  <D1Page label="Map">
    <D1Section description="Master modular interactive map orchestrator with declarative controls, slot-based composition (MapControls, MapControl*, MapMarker, MapOverlay), two-way viewport v-model, states, slots, dark mode, and RTL">
      <D1Group label="0.1. Live Provider Tester (Google, Yandex, Mapbox, 2GIS, AMap, Baidu, Goong, Vietmap)">
        <D1Grid>
          <D1GridItem base="12" md="3">
            <D1Select
              v-model="liveProvider"
              label="Map Provider"
              :option="liveProviderOptions"
              @update:model-value="handleLiveProviderChange"
            />
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1Input
              v-model="liveApiKey"
              label="API Key / Access Token"
              placeholder="Paste your provider API key"
              type="password"
              cancel="auto"
            />
          </D1GridItem>
          <D1GridItem base="12" md="2">
            <D1Input
              v-model="liveLanguage"
              label="Language (optional)"
              placeholder="ru_RU / en / vi"
              cancel="auto"
            />
          </D1GridItem>
          <D1GridItem v-if="liveProvider === MapProvider.google" base="12" md="3">
            <D1Input
              v-model="liveGoogleMapId"
              label="Google Map ID"
              placeholder="DEMO_MAP_ID"
              cancel="auto"
            />
          </D1GridItem>
          <D1GridItem v-if="liveProvider === MapProvider.yandex" base="12" md="3">
            <D1Input
              v-model="liveYandexSuggestApiKey"
              label="Yandex Suggest API Key"
              placeholder="Optional Geosuggest key"
              type="password"
              cancel="auto"
            />
          </D1GridItem>
          <D1GridItem v-if="liveProvider === MapProvider.yandex" base="12" md="3">
            <D1Input
              v-model="liveYandexGeocoderApiKey"
              label="Yandex Geocoder API Key"
              placeholder="Optional separate geocoder key"
              type="password"
              cancel="auto"
            />
          </D1GridItem>
          <D1GridItem v-if="liveProvider === MapProvider.twoGis" base="12" md="3">
            <D1Input
              v-model="liveTwoGisCatalogApiKey"
              label="2GIS Catalog API Key"
              placeholder="Optional separate Catalog key"
              type="password"
              cancel="auto"
            />
          </D1GridItem>
          <D1GridItem v-if="liveProvider === MapProvider.amap" base="12" md="3">
            <D1Input
              v-model="liveAmapSecurityJsCode"
              label="AMap Security JS Code"
              placeholder="Optional securityJsCode"
              type="password"
              cancel="auto"
            />
          </D1GridItem>
          <D1GridItem v-if="liveProvider === MapProvider.amap || liveProvider === MapProvider.baidu" base="12" md="3">
            <D1Input
              v-model="liveRestApiKey"
              label="REST API Key"
              placeholder="Optional Web Service key"
              type="password"
              cancel="auto"
            />
          </D1GridItem>
          <D1GridItem v-if="liveProvider === MapProvider.goong" base="12" md="3">
            <D1Input
              v-model="liveGoongMapTilesKey"
              label="Goong Map Tiles Key"
              placeholder="Optional mapTilesKey"
              type="password"
              cancel="auto"
            />
          </D1GridItem>
          <D1GridItem base="12">
            <DemoFlex>
              <D1Button :label="`Load ${liveProvider}`" size="sm" primary @click="loadLiveProviderMap"/>
              <D1Button v-if="liveProviderMounted" label="Unmount" size="sm" outline @click="unmountLiveProviderMap"/>
            </DemoFlex>
          </D1GridItem>
          <D1GridItem v-if="liveProviderMounted" base="12">
            <DemoFlex>
              <D1Button label="Da Nang" size="sm" outline @click="liveProviderMapRef?.flyTo(DANANG_CENTER, 13)"/>
              <D1Button label="Hanoi" size="sm" outline @click="liveProviderMapRef?.flyTo(HANOI_CENTER, 13)"/>
              <D1Button label="Ho Chi Minh City" size="sm" outline @click="liveProviderMapRef?.flyTo(SAIGON_CENTER, 13)"/>
              <D1Button label="Moscow" size="sm" outline @click="liveProviderMapRef?.flyTo(MOSCOW_CENTER, 12)"/>
              <D1Button label="Beijing" size="sm" outline @click="liveProviderMapRef?.flyTo(BEIJING_CENTER, 12)"/>
              <D1Button label="fitMarkers()" size="sm" outline @click="liveProviderMapRef?.fitMarkers(32)"/>
              <D1Button label="roadmap" size="sm" :primary="liveProviderMapType === 'roadmap'" :outline="liveProviderMapType !== 'roadmap'" @click="liveProviderMapType = 'roadmap'"/>
              <D1Button label="satellite" size="sm" :primary="liveProviderMapType === 'satellite'" :outline="liveProviderMapType !== 'satellite'" @click="liveProviderMapType = 'satellite'"/>
              <D1Button label="hybrid" size="sm" :primary="liveProviderMapType === 'hybrid'" :outline="liveProviderMapType !== 'hybrid'" @click="liveProviderMapType = 'hybrid'"/>
              <D1Button label="terrain" size="sm" :primary="liveProviderMapType === 'terrain'" :outline="liveProviderMapType !== 'terrain'" @click="liveProviderMapType = 'terrain'"/>
            </DemoFlex>
          </D1GridItem>
          <D1GridItem v-if="liveProviderError !== 'none'" base="12">
            <D1Alert :description="liveProviderError" palette="red"/>
          </D1GridItem>
          <D1GridItem v-if="liveProviderMounted" base="12" md="8">
            <D1Map
              :key="liveProviderRenderKey"
              ref="liveProviderMapRef"
              v-model:center="liveProviderCenter"
              v-model:zoom="liveProviderZoom"
              v-model:map-type="liveProviderMapType"
              :provider="liveProvider"
              :map-id="liveProvider === MapProvider.google ? (liveGoogleMapId || 'DEMO_MAP_ID') : undefined"
              :markers="liveProviderMarkers"
              :polylines="liveProviderPolylines"
              :circles="liveProviderCircles"
              show-zoom
              show-geolocation
              show-map-type
              show-scale
              show-search
              :map-control-search-attrs="{ onError: handleLiveProviderSearchError }"
              show-fullscreen
              show-fit-markers
              bordered
              @click="handleLiveProviderClick"
              @search-select="handleLiveProviderSearchSelect"
              @error="handleLiveProviderError"
            />
          </D1GridItem>
          <D1GridItem base="12" :md="liveProviderMounted ? '4' : '12'">
            <D1Block>
              <DemoValue label="provider" :value="liveProvider"/>
              <DemoValue label="status" :value="liveProviderMounted ? 'mounted' : 'waiting for API key'"/>
              <DemoValue label="center" :value="`${liveProviderCenter.latitude.toFixed(4)}, ${liveProviderCenter.longitude.toFixed(4)}`"/>
              <DemoValue label="zoom" :value="liveProviderZoom"/>
              <DemoValue label="mapType" :value="liveProviderMapType"/>
              <DemoValue label="Last search" :value="liveProviderLastSearch"/>
              <DemoValue label="Last click" :value="liveProviderLastClick"/>
              <DemoValue label="Error" :value="liveProviderError"/>
            </D1Block>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="0.2. Live OpenStreetMap (Leaflet — No API Key Required)">
        <D1Grid>
          <D1GridItem base="12">
            <DemoFlex>
              <D1Button label="Da Nang" size="sm" @click="liveOsmMapRef?.flyTo(DANANG_CENTER, 13)"/>
              <D1Button label="Hanoi" size="sm" outline @click="liveOsmMapRef?.flyTo(HANOI_CENTER, 13)"/>
              <D1Button label="Ho Chi Minh City" size="sm" outline @click="liveOsmMapRef?.flyTo(SAIGON_CENTER, 13)"/>
              <D1Button label="Moscow" size="sm" outline @click="liveOsmMapRef?.flyTo(MOSCOW_CENTER, 12)"/>
              <D1Button label="fitMarkers()" size="sm" outline @click="liveOsmMapRef?.fitMarkers(32)"/>
              <D1Button label="roadmap" size="sm" :primary="liveOsmMapType === 'roadmap'" :outline="liveOsmMapType !== 'roadmap'" @click="liveOsmMapType = 'roadmap'"/>
              <D1Button label="satellite" size="sm" :primary="liveOsmMapType === 'satellite'" :outline="liveOsmMapType !== 'satellite'" @click="liveOsmMapType = 'satellite'"/>
              <D1Button label="terrain" size="sm" :primary="liveOsmMapType === 'terrain'" :outline="liveOsmMapType !== 'terrain'" @click="liveOsmMapType = 'terrain'"/>
            </DemoFlex>
          </D1GridItem>
          <D1GridItem base="12" md="8">
            <D1Map
              ref="liveOsmMapRef"
              v-model:center="liveOsmCenter"
              v-model:zoom="liveOsmZoom"
              v-model:map-type="liveOsmMapType"
              provider="openStreetMap"
              :markers="liveOsmMarkers"
              :polylines="liveOsmPolylines"
              :circles="liveOsmCircles"
              show-zoom
              show-geolocation
              show-map-type
              show-scale
              show-search
              show-fullscreen
              show-fit-markers
              bordered
              @click="handleLiveOsmClick"
              @search-select="handleLiveOsmSearchSelect"
            />
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1Block>
              <DemoValue label="provider" value="openStreetMap (Leaflet)"/>
              <DemoValue label="center" :value="`${liveOsmCenter.latitude.toFixed(4)}, ${liveOsmCenter.longitude.toFixed(4)}`"/>
              <DemoValue label="zoom" :value="liveOsmZoom"/>
              <DemoValue label="mapType" :value="liveOsmMapType"/>
              <DemoValue label="Last search" :value="liveOsmLastSearch"/>
              <DemoValue label="Last click" :value="liveOsmLastClick"/>
            </D1Block>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="1. Interactive Declarative Map, v-model, Expose API & Event Log">
        <D1Grid>
          <D1GridItem base="12" md="8">
            <D1Map
              ref="mainMapRef"
              v-model:center="mainCenter"
              v-model:zoom="mainZoom"
              v-model:map-type="mainMapType"
              :map-view="mainMapView"
              :geolocation="mainGeolocation"
              :min-zoom="2"
              :max-zoom="19"
              show-controls
              show-zoom
              show-geolocation
              show-map-type
              show-scale
              show-search
              :map-control-search-attrs="{ placesService: mainPlacesService }"
              show-fullscreen
              show-fit-markers
              bordered
              elevated
              :markers="mainMarkers"
              :polylines="mainPolylines"
              :polygons="mainPolygons"
              :circles="mainCircles"
              @ready="() => pushMapEvent('ready')"
              @click="(event: MapClickEvent) => pushMapEvent('click', event.coordinates)"
              @search-select="(event: InputPlaceSelectEvent) => pushMapEvent('searchSelect', { value: event.value, coordinates: event.coordinates })"
              @move-end="(state: MapViewportState) => pushMapEvent('moveEnd', { zoom: state.zoom, center: state.center })"
              @zoom-change="(zoom: number) => pushMapEvent('zoomChange', zoom)"
              @map-type-change="(layer: MapType) => pushMapEvent('mapTypeChange', layer)"
              @marker-click="(event: MapMarkerEvent) => pushMapEvent('markerClick', { id: event.id, coordinates: event.coordinates })"
              @marker-drag-end="(event: MapMarkerEvent) => pushMapEvent('markerDragEnd', { id: event.id, coordinates: event.coordinates })"
              @locate="(event: MapGeolocationEvent) => pushMapEvent('locate', event.coordinates)"
              @fullscreen-change="(value: boolean) => pushMapEvent('fullscreenChange', value)"
              @error="(event: MapErrorEvent) => pushMapEvent('error', event.message)"
            />
          </D1GridItem>
          <D1GridItem base="12" md="4">
            <D1Block>
              <DemoFlex>
                <D1Button label="zoomIn()" size="sm" @click="mainMapRef?.zoomIn()"/>
                <D1Button label="zoomOut()" size="sm" @click="mainMapRef?.zoomOut()"/>
                <D1Button label="flyTo(Hanoi)" size="sm" @click="mainMapRef?.flyTo(HANOI_CENTER, 14)"/>
                <D1Button label="panTo(Da Nang)" size="sm" outline @click="mainMapRef?.panTo(DANANG_CENTER)"/>
                <D1Button label="fitMarkers()" size="sm" outline @click="mainMapRef?.fitMarkers()"/>
                <D1Button label="locateUser()" size="sm" outline @click="mainMapRef?.locateUser()"/>
                <D1Button label="Satellite" size="sm" outline @click="mainMapRef?.setMapType('satellite')"/>
                <D1Button label="Terrain" size="sm" outline @click="mainMapRef?.setMapType('terrain')"/>
                <D1Button label="Roadmap" size="sm" outline @click="mainMapRef?.setMapType('roadmap')"/>
                <D1Button label="+ Add Pin" size="sm" @click="addRandomMarker"/>
                <D1Button label="- Remove Pin" size="sm" outline @click="removeLastMarker"/>
                <D1Button label="reload()" size="sm" outline @click="mainMapRef?.reload()"/>
              </DemoFlex>
              <DemoValue label="Center" :value="`${mainCenter.latitude.toFixed(4)}, ${mainCenter.longitude.toFixed(4)}`"/>
              <DemoValue label="Zoom / Layer" :value="`z=${mainZoom} | ${mainMapType} | pins=${mainMarkers.length}`"/>
              <DemoValue v-if="mainEvents.length" label="Events" :value="mainEvents.join(' · ')"/>
            </D1Block>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="2. Modular Slot Composition (MapMarker, MapOverlay, MapControls, MapControl*)">
        <D1Map
          v-model:center="composedCenter"
          v-model:zoom="composedZoom"
          v-model:map-type="composedMapType"
          :map-view="composedMapView"
          :geolocation="mainGeolocation"
          :show-controls="false"
          bordered
        >
          <D1MapMarker
            id="saigon-hq"
            :coordinates="SAIGON_CENTER"
            title="Saigon HQ"
            label="HQ"
            color="#0284c7"
            open-popup
          />
          <D1MapMarker
            id="ben-thanh-draggable"
            v-model:coordinates="composedPin"
            title="Ben Thanh Market"
            description="Click Drag button to test v-model:coordinates"
            label="Drag Pin"
            color="#e11d48"
            draggable
          />
          <D1MapOverlay id="saigon-route" type="polyline" :points="composedRoute" color="#2563eb" :weight="3" dashed/>
          <D1MapOverlay id="saigon-radius" type="circle" :center="SAIGON_CENTER" :radius="1400" stroke-color="#059669" fill-color="#10b981" :fill-opacity="0.18"/>

          <D1MapControls position="topStart" direction="horizontal">
            <D1MapControlSearch :places-service="mainPlacesService" placeholder="Find Da Nang / Hanoi / Moscow..."/>
            <D1MapControlMapType mode="buttons"/>
          </D1MapControls>
          <D1MapControls position="topEnd" direction="vertical">
            <D1MapControlZoom show-level/>
            <D1MapControlGeolocation resolve-place :zoom="15"/>
          </D1MapControls>
          <D1MapControls position="bottomStart" direction="horizontal">
            <D1MapControlScale unit="metric"/>
            <D1MapControlScale unit="imperial"/>
          </D1MapControls>
        </D1Map>
        <DemoValue label="Composed state" :value="`zoom=${composedZoom} | layer=${composedMapType} | draggablePin=${composedPin.latitude}, ${composedPin.longitude}`"/>
      </D1Group>

      <D1Group label="3. Aspect Ratios (wide, standard, square, auto)">
        <D1Grid>
          <D1GridItem v-for="entry in aspectViews" :key="entry.ratio" base="12" sm="6" md="3">
            <D1TextLabel>aspectRatio="{{ entry.ratio }}"</D1TextLabel>
            <D1Map :map-view="entry.view" :center="DANANG_CENTER" :aspect-ratio="entry.ratio" bordered/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="4. D1 Visual Tokens (rounded, bordered, elevated, palette) & controlsMode='native'">
        <D1Grid>
          <D1GridItem v-for="entry in roundedViews" :key="entry.radius" base="12" sm="6" md="4">
            <D1TextLabel>rounded="{{ entry.radius }}" + elevated</D1TextLabel>
            <D1Map :map-view="entry.view" :center="DANANG_CENTER" :rounded="entry.radius" elevated/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>controlsMode="native" (hides custom controls)</D1TextLabel>
            <D1Map :map-view="nativeControlsView" :center="DANANG_CENTER" controls-mode="native" bordered/>
          </D1GridItem>
          <D1GridItem v-for="entry in paletteViews" :key="entry.color" base="12" sm="6" md="3">
            <D1TextLabel>palette="{{ entry.color }}"</D1TextLabel>
            <D1Map :map-view="entry.view" :center="DANANG_CENTER" :palette="entry.color" show-map-type bordered/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="5. States (empty, loading, error + Retry recovery, disabled, D1Skeleton)">
        <D1Grid>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>empty (no center or markers)</D1TextLabel>
            <D1Map bordered/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>loading</D1TextLabel>
            <D1Map :map-view="loadingView" :center="DANANG_CENTER" loading bordered/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>disabled</D1TextLabel>
            <D1Map :map-view="disabledView" :center="DANANG_CENTER" disabled bordered/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>D1Skeleton active</D1TextLabel>
            <D1Skeleton :active="true">
              <D1Map is-skeleton bordered/>
            </D1Skeleton>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>forced error prop</D1TextLabel>
            <D1Map error error-message="Map tile service unreachable" bordered/>
          </D1GridItem>
          <D1GridItem base="12" sm="6" md="4">
            <D1TextLabel>provider render failure + recovery</D1TextLabel>
            <D1Map ref="recoveryMapRef" :map-view="recoveryMapView" :center="HANOI_CENTER" bordered/>
            <DemoFlex>
              <D1Button label="Fix Provider & Reload" size="sm" @click="recoverProviderAndRetry"/>
              <D1Button label="Break Again" size="sm" outline @click="shouldFailProvider = true; recoveryMapRef?.reload()"/>
            </DemoFlex>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="6. Corner, Overlay, Loading, Error & Empty Slots">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Map :map-view="slotsView" :center="DANANG_CENTER" :show-controls="false" bordered>
              <template #topStart><D1Badge label="#topStart" overlap="static" primary/></template>
              <template #topEnd><D1Badge label="#topEnd" overlap="static"/></template>
              <template #bottomStart><D1Badge label="#bottomStart" overlap="static"/></template>
              <template #bottomEnd><D1Badge label="#bottomEnd" overlap="static"/></template>
              <template #overlay><D1Badge label="#overlay slot" overlap="static"/></template>
            </D1Map>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Map error bordered>
              <template #error="{ reload }">
                <D1Block>
                  <D1TextLabel>Custom #error slot</D1TextLabel>
                  <D1Button label="Custom Retry" size="sm" @click="reload"/>
                </D1Block>
              </template>
            </D1Map>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Map bordered>
              <template #empty>
                <D1TextLabel>Custom #empty slot: select a city to preview map</D1TextLabel>
              </template>
            </D1Map>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Map loading :center="DANANG_CENTER" :map-view="loadingView" bordered>
              <template #loading>
                <D1Badge label="Custom #loading slot" overlap="static" primary/>
              </template>
            </D1Map>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="7. Dark Mode, RTL, Localization, Narrow Container & Lifecycle">
        <D1Grid>
          <D1GridItem base="12" md="6">
            <D1Block class="d1-dark">
              <D1TextLabel>Dark Mode (.d1-dark)</D1TextLabel>
              <D1Map :map-view="darkView" :center="DANANG_CENTER" map-type="satellite" show-zoom show-map-type show-scale show-geolocation bordered/>
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Block dir="rtl">
              <D1TextLabel>RTL (dir="rtl") + custom text-*</D1TextLabel>
              <D1Map
                :map-view="rtlView"
                :center="DANANG_CENTER"
                show-zoom
                show-scale
                show-map-type
                show-fullscreen
                text-map="خريطة تفاعلية"
                bordered
              />
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1TextLabel>Narrow Container (320px)</D1TextLabel>
            <DemoBox style="width: 320px; max-width: 100%">
              <D1Map :map-view="narrowView" :center="DANANG_CENTER" show-zoom show-geolocation show-map-type show-scale bordered/>
            </DemoBox>
          </D1GridItem>
          <D1GridItem base="12" md="6">
            <D1Button :label="isLifecycleMounted ? 'Unmount Map (v-if)' : 'Mount Map (v-if)'" size="sm" outline @click="isLifecycleMounted = !isLifecycleMounted"/>
            <D1Map v-if="isLifecycleMounted" :map-view="lifecycleView" :center="HANOI_CENTER" show-zoom show-scale bordered/>
          </D1GridItem>
        </D1Grid>
      </D1Group>

      <D1Group label="8. Interactive Combination Playground">
        <D1Grid>
          <D1GridItem base="12" md="4">
            <D1Block>
              <D1Select v-model="playgroundControlsMode" label="controlsMode" :option="[{ label: 'custom', value: 'custom' }, { label: 'native', value: 'native' }]"/>
              <D1Select v-model="playgroundAspectRatio" label="aspectRatio" :option="aspectRatios.map(value => ({ label: value, value }))"/>
              <D1Select v-model="playgroundRounded" label="rounded" :option="roundings.map(value => ({ label: value, value }))"/>
              <D1Select v-model="playgroundPalette" label="palette" :option="palettes.map(value => ({ label: value, value }))"/>
              <D1Select v-model="playgroundControlsPosition" label="controlsPosition" :option="['topStart', 'topEnd', 'bottomStart', 'bottomEnd'].map(value => ({ label: value, value }))"/>
              <D1Select v-model="playgroundControlsDirection" label="controlsDirection" :option="[{ label: 'vertical', value: 'vertical' }, { label: 'horizontal', value: 'horizontal' }]"/>
              <D1Select v-model="playgroundScalePosition" label="scalePosition" :option="['topStart', 'topEnd', 'bottomStart', 'bottomEnd'].map(value => ({ label: value, value }))"/>
              <D1Select v-model="playgroundSearchPosition" label="searchPosition" :option="['topStart', 'topEnd', 'bottomStart', 'bottomEnd'].map(value => ({ label: value, value }))"/>
              <D1Checkbox v-model="playgroundBordered" label="bordered"/>
              <D1Checkbox v-model="playgroundElevated" label="elevated"/>
              <D1Checkbox v-model="playgroundShowControls" label="showControls"/>
              <D1Checkbox v-model="playgroundShowZoom" label="showZoom"/>
              <D1Checkbox v-model="playgroundShowGeolocation" label="showGeolocation"/>
              <D1Checkbox v-model="playgroundShowMapType" label="showMapType"/>
              <D1Checkbox v-model="playgroundShowScale" label="showScale"/>
              <D1Checkbox v-model="playgroundShowSearch" label="showSearch"/>
              <D1Checkbox v-model="playgroundShowFullscreen" label="showFullscreen"/>
              <D1Checkbox v-model="playgroundShowFitMarkers" label="showFitMarkers"/>
              <D1Checkbox v-model="playgroundDisabled" label="disabled"/>
              <D1Checkbox v-model="playgroundLoading" label="loading"/>
              <D1Checkbox v-model="playgroundError" label="error"/>
            </D1Block>
          </D1GridItem>
          <D1GridItem base="12" md="8">
            <D1Map
              :map-view="playgroundView"
              :geolocation="mainGeolocation"
              :center="DANANG_CENTER"
              :markers="mainMarkers"
              :controls-mode="playgroundControlsMode"
              :aspect-ratio="playgroundAspectRatio"
              :rounded="playgroundRounded"
              :palette="playgroundPalette"
              :controls-position="playgroundControlsPosition"
              :controls-direction="playgroundControlsDirection"
              :scale-position="playgroundScalePosition"
              :search-position="playgroundSearchPosition"
              :bordered="playgroundBordered"
              :elevated="playgroundElevated"
              :show-controls="playgroundShowControls"
              :show-zoom="playgroundShowZoom"
              :show-geolocation="playgroundShowGeolocation"
              :show-map-type="playgroundShowMapType"
              :show-scale="playgroundShowScale"
              :show-search="playgroundShowSearch"
              :map-control-search-attrs="{ placesService: mainPlacesService }"
              :show-fullscreen="playgroundShowFullscreen"
              :show-fit-markers="playgroundShowFitMarkers"
              :disabled="playgroundDisabled"
              :loading="playgroundLoading"
              :error="playgroundError"
            />
          </D1GridItem>
        </D1Grid>
      </D1Group>
    </D1Section>
  </D1Page>
</template>
