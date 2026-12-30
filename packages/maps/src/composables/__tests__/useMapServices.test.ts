import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  ErrorCenterError,
  ErrorCenterInstance,
  Geo,
  ServerStorage
} from '@dxtmisha/functional-basic'

import { MapConfig } from '../../classes/MapConfig'
import { MapGeolocation } from '../../classes/abstract/MapGeolocation'
import { MapLoaderAbstract } from '../../classes/abstract/MapLoaderAbstract'
import { MapMarkerAbstract } from '../../classes/abstract/MapMarkerAbstract'
import { MapMarkerCollectionAbstract } from '../../classes/abstract/MapMarkerCollectionAbstract'
import { MapViewAbstract } from '../../classes/abstract/MapViewAbstract'
import { PlaceAbstract } from '../../classes/abstract/PlaceAbstract'
import { PlaceRules } from '../../classes/abstract/PlaceRules'
import { PlacesServiceAbstract } from '../../classes/abstract/PlacesServiceAbstract'
import { AmapMapLoader } from '../../classes/amap/AmapMapLoader'
import { AmapMapView } from '../../classes/amap/AmapMapView'
import { AmapPlacesService } from '../../classes/amap/AmapPlacesService'
import { BaiduMapLoader } from '../../classes/baidu/BaiduMapLoader'
import { BaiduMapView } from '../../classes/baidu/BaiduMapView'
import { BaiduPlacesService } from '../../classes/baidu/BaiduPlacesService'
import { GoogleMapLoader } from '../../classes/google/GoogleMapLoader'
import { GoogleMapView } from '../../classes/google/GoogleMapView'
import { GooglePlacesService } from '../../classes/google/GooglePlacesService'
import { GoongMapLoader } from '../../classes/goong/GoongMapLoader'
import { GoongMapView } from '../../classes/goong/GoongMapView'
import { GoongPlacesService } from '../../classes/goong/GoongPlacesService'
import { MapboxMapLoader } from '../../classes/mapbox/MapboxMapLoader'
import { MapboxMapView } from '../../classes/mapbox/MapboxMapView'
import { MapboxPlacesService } from '../../classes/mapbox/MapboxPlacesService'
import { OpenStreetMapLoader } from '../../classes/osm/OpenStreetMapLoader'
import { OpenStreetMapPlace } from '../../classes/osm/OpenStreetMapPlace'
import { OpenStreetMapPlacesService } from '../../classes/osm/OpenStreetMapPlacesService'
import { OpenStreetMapView } from '../../classes/osm/OpenStreetMapView'
import { TwoGisMapLoader } from '../../classes/twogis/TwoGisMapLoader'
import { TwoGisMapView } from '../../classes/twogis/TwoGisMapView'
import { TwoGisPlacesService } from '../../classes/twogis/TwoGisPlacesService'
import { VietmapMapLoader } from '../../classes/vietmap/VietmapMapLoader'
import { VietmapMapView } from '../../classes/vietmap/VietmapMapView'
import { VietmapPlacesService } from '../../classes/vietmap/VietmapPlacesService'
import { YandexMapLoader } from '../../classes/yandex/YandexMapLoader'
import { YandexMapView } from '../../classes/yandex/YandexMapView'
import { YandexPlacesService } from '../../classes/yandex/YandexPlacesService'
import { initMaps } from '../../functions/initMaps'
import { useMapGeolocation } from '../useMapGeolocation'
import { useMapLoader } from '../useMapLoader'
import { useMapPlaceRules } from '../useMapPlaceRules'
import { useMapPlacesService } from '../useMapPlacesService'
import { useMapView } from '../useMapView'
import { MapProvider, MapZoomLevel } from '../../types/mapsTypes'
import type { PlaceRulesContract } from '../../types/mapsConfigTypes'

const PROVIDER_CLASS_MATRIX = [
  {
    provider: MapProvider.google,
    loaderClass: GoogleMapLoader,
    viewClass: GoogleMapView,
    placesClass: GooglePlacesService
  },
  {
    provider: MapProvider.openStreetMap,
    loaderClass: OpenStreetMapLoader,
    viewClass: OpenStreetMapView,
    placesClass: OpenStreetMapPlacesService
  },
  {
    provider: MapProvider.mapbox,
    loaderClass: MapboxMapLoader,
    viewClass: MapboxMapView,
    placesClass: MapboxPlacesService
  },
  {
    provider: MapProvider.yandex,
    loaderClass: YandexMapLoader,
    viewClass: YandexMapView,
    placesClass: YandexPlacesService
  },
  {
    provider: MapProvider.twoGis,
    loaderClass: TwoGisMapLoader,
    viewClass: TwoGisMapView,
    placesClass: TwoGisPlacesService
  },
  {
    provider: MapProvider.amap,
    loaderClass: AmapMapLoader,
    viewClass: AmapMapView,
    placesClass: AmapPlacesService
  },
  {
    provider: MapProvider.baidu,
    loaderClass: BaiduMapLoader,
    viewClass: BaiduMapView,
    placesClass: BaiduPlacesService
  },
  {
    provider: MapProvider.goong,
    loaderClass: GoongMapLoader,
    viewClass: GoongMapView,
    placesClass: GoongPlacesService
  },
  {
    provider: MapProvider.vietmap,
    loaderClass: VietmapMapLoader,
    viewClass: VietmapMapView,
    placesClass: VietmapPlacesService
  }
] as const

describe('map service composables', () => {
  beforeEach(() => {
    ServerStorage.setErrorStatus(true)
    MapConfig.reset()
  })

  afterEach(() => {
    MapConfig.reset()
    ServerStorage.reset()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it.each(PROVIDER_CLASS_MATRIX)(
    'returns the matching concrete classes for provider "$provider"',
    ({ provider, loaderClass, viewClass, placesClass }) => {
      initMaps({
        provider,
        providers: {
          google: { apiKey: 'GOOGLE_KEY', mapId: 'DEMO_MAP_ID' },
          openStreetMap: { email: 'maps@example.com' },
          mapbox: { apiKey: 'MAPBOX_KEY' },
          yandex: { apiKey: 'YANDEX_KEY' },
          twoGis: { apiKey: 'TWOGIS_KEY' },
          amap: { apiKey: 'AMAP_KEY' },
          baidu: { apiKey: 'BAIDU_KEY' },
          goong: { apiKey: 'GOONG_KEY' },
          vietmap: { apiKey: 'VIETMAP_KEY' }
        }
      })

      const loader = useMapLoader()
      const view = useMapView()
      const placesService = useMapPlacesService()
      const geolocation = useMapGeolocation()

      expect(loader).toBeInstanceOf(loaderClass)
      expect(loader.getProvider()).toBe(provider)
      expect(view).toBeInstanceOf(viewClass)
      expect(placesService).toBeInstanceOf(placesClass)
      expect(geolocation).toBeInstanceOf(MapGeolocation)
    }
  )

  it('switches returned service classes dynamically by user country and explicit overrides', () => {
    const countrySpy = vi.spyOn(Geo, 'getCountry')

    initMaps({
      provider: {
        VN: MapProvider.vietmap,
        RU: MapProvider.yandex,
        CN: MapProvider.amap,
        default: MapProvider.google
      },
      providers: {
        google: { apiKey: 'GOOGLE_KEY', mapId: 'GOOGLE_MAP_ID' },
        vietmap: { apiKey: 'VIETMAP_KEY' },
        yandex: { apiKey: 'YANDEX_KEY' },
        amap: { apiKey: 'AMAP_KEY' },
        goong: { apiKey: 'GOONG_KEY' }
      }
    })

    countrySpy.mockReturnValue('VN')
    expect(useMapLoader()).toBeInstanceOf(VietmapMapLoader)
    expect(useMapView()).toBeInstanceOf(VietmapMapView)
    expect(useMapPlacesService()).toBeInstanceOf(VietmapPlacesService)

    countrySpy.mockReturnValue('RU')
    expect(useMapLoader()).toBeInstanceOf(YandexMapLoader)
    expect(useMapView()).toBeInstanceOf(YandexMapView)
    expect(useMapPlacesService()).toBeInstanceOf(YandexPlacesService)

    countrySpy.mockReturnValue('CN')
    expect(useMapLoader()).toBeInstanceOf(AmapMapLoader)
    expect(useMapView()).toBeInstanceOf(AmapMapView)
    expect(useMapPlacesService()).toBeInstanceOf(AmapPlacesService)

    countrySpy.mockReturnValue('US')
    expect(useMapLoader()).toBeInstanceOf(GoogleMapLoader)
    expect(useMapView()).toBeInstanceOf(GoogleMapView)
    expect(useMapPlacesService()).toBeInstanceOf(GooglePlacesService)

    // Explicit countryCode override
    expect(useMapLoader({ countryCode: 'VN' })).toBeInstanceOf(VietmapMapLoader)
    expect(useMapView(undefined, { countryCode: 'RU' })).toBeInstanceOf(YandexMapView)
    expect(useMapPlacesService({ countryCode: 'CN' })).toBeInstanceOf(AmapPlacesService)

    // Explicit provider override with narrowed return types
    const goongLoader = useMapLoader({ provider: 'goong' })
    const goongView = useMapView(undefined, { provider: MapProvider.goong })
    const goongPlaces = useMapPlacesService({ provider: 'goong' })
    const goongGeolocation = useMapGeolocation({ provider: MapProvider.goong })

    expect(goongLoader).toBeInstanceOf(GoongMapLoader)
    expect(goongView).toBeInstanceOf(GoongMapView)
    expect(goongPlaces).toBeInstanceOf(GoongPlacesService)
    expect(goongGeolocation).toBeInstanceOf(MapGeolocation)
  })

  it('caches loader, places service, geolocation, and place rules per revision and invalidates on config change', () => {
    initMaps({
      provider: MapProvider.vietmap,
      providers: {
        vietmap: { apiKey: 'KEY_V1' }
      }
    })

    const loaderFirst = useMapLoader()
    const loaderSecond = useMapLoader()
    const placesFirst = useMapPlacesService()
    const placesSecond = useMapPlacesService()
    const geolocationFirst = useMapGeolocation()
    const geolocationSecond = useMapGeolocation()
    const rulesFirst = useMapPlaceRules()
    const rulesSecond = useMapPlaceRules()

    expect(loaderFirst).toBe(loaderSecond)
    expect(placesFirst).toBe(placesSecond)
    expect(geolocationFirst).toBe(geolocationSecond)
    expect(rulesFirst).toBe(rulesSecond)
    expect(loaderFirst.getOptions().apiKey).toBe('KEY_V1')

    // Updating MapConfig invalidates all cached service instances
    MapConfig.setProviderOptions(MapProvider.vietmap, { apiKey: 'KEY_V2' })

    const loaderNext = useMapLoader()
    const placesNext = useMapPlacesService()
    const geolocationNext = useMapGeolocation()
    const rulesNext = useMapPlaceRules()

    expect(loaderNext).not.toBe(loaderFirst)
    expect(loaderNext.getOptions().apiKey).toBe('KEY_V2')
    expect(placesNext).not.toBe(placesFirst)
    expect(geolocationNext).not.toBe(geolocationFirst)
    expect(rulesNext).not.toBe(rulesFirst)
  })

  it('creates a new map view on each call, merges view defaults and controls, and passes Google mapId', async () => {
    initMaps({
      provider: MapProvider.google,
      providers: {
        google: {
          apiKey: 'GOOGLE_KEY',
          mapId: 'CONFIGURED_MAP_ID'
        }
      },
      viewOptions: {
        center: { latitude: 16.0544, longitude: 108.2022 },
        zoom: MapZoomLevel.city,
        mapType: 'terrain',
        controls: { zoom: true, scale: true }
      }
    })

    const createdMapConfigs: Record<string, unknown>[] = []
    const fakeMapInstance = {
      addListener: vi.fn(() => ({ remove: vi.fn() })),
      getCenter: vi.fn(() => ({ lat: () => 16.0544, lng: () => 108.2022 })),
      getZoom: vi.fn(() => 15),
      getBounds: vi.fn(() => undefined)
    }

    const googleLoader = useMapLoader({ provider: MapProvider.google })
    vi.spyOn(googleLoader, 'importLibrary').mockResolvedValue({
      Map: class {
        constructor(_element: HTMLElement, mapOptions: Record<string, unknown>) {
          createdMapConfigs.push(mapOptions)
          return fakeMapInstance
        }
      }
    } as never)

    const fakeContainer = { replaceChildren: vi.fn() } as unknown as HTMLElement

    const viewFirst = useMapView(fakeContainer, {
      zoom: MapZoomLevel.street,
      controls: { fullscreen: true },
      showMainMarker: false
    })
    const viewSecond = useMapView(fakeContainer, {
      mapId: 'OVERRIDE_MAP_ID',
      showMainMarker: false
    })

    expect(viewFirst).toBeInstanceOf(GoogleMapView)
    expect(viewSecond).toBeInstanceOf(GoogleMapView)
    expect(viewFirst).not.toBe(viewSecond)
    expect(viewFirst.getCenter()).toEqual({ latitude: 16.0544, longitude: 108.2022 })
    expect(viewFirst.getZoom()).toBe(MapZoomLevel.street)
    expect(viewFirst.getMapType()).toBe('terrain')
    expect(viewSecond.getZoom()).toBe(MapZoomLevel.city)

    await viewFirst.render()
    await viewSecond.render()

    expect(createdMapConfigs[0]).toMatchObject({
      mapId: 'CONFIGURED_MAP_ID',
      zoomControl: true,
      scaleControl: true,
      fullscreenControl: true
    })
    expect(createdMapConfigs[1]).toMatchObject({
      mapId: 'OVERRIDE_MAP_ID',
      zoomControl: true,
      scaleControl: true,
      fullscreenControl: false
    })

    viewFirst.destroy()
    viewSecond.destroy()
  })

  it('wires configured PlaceRules into useMapPlaceRules and useMapPlacesService and attaches places to useMapGeolocation', async () => {
    vi.spyOn(Geo, 'getCountry').mockReturnValue('VN')

    initMaps({
      provider: MapProvider.openStreetMap,
      rules: [
        {
          userCountryCode: 'VN',
          rules: [
            {
              countryCode: 'VN',
              city: 'Ho Chi Minh City',
              override: { city: 'Saigon' }
            }
          ]
        }
      ]
    })

    const configuredRules = useMapPlaceRules()
    expect(configuredRules).toBeInstanceOf(PlaceRules)

    const samplePlace = new OpenStreetMapPlace({
      osm_type: 'relation',
      osm_id: 10,
      address: {
        country_code: 'vn',
        city: 'Ho Chi Minh City'
      }
    }, 'en')

    await configuredRules.apply(samplePlace)
    expect(samplePlace.getCity()).toBe('Saigon')

    // Custom rules bypass shared cache without overwriting MapConfig rules
    const customRules = useMapPlaceRules([
      {
        userCountryCode: 'VN',
        rules: [
          {
            countryCode: 'VN',
            city: 'Da Nang',
            override: { city: 'Danang' }
          }
        ]
      }
    ])
    expect(customRules).not.toBe(configuredRules)

    const customErrorCenter = new ErrorCenterInstance()
    const customLoader = useMapLoader({ errorCenter: customErrorCenter })
    expect(customLoader).not.toBe(useMapLoader())

    // Verify useMapGeolocation wires the resolved places service into getPlace()
    const placesService = useMapPlacesService({ provider: MapProvider.openStreetMap })
    const reverseGeocodeSpy = vi.spyOn(placesService, 'reverseGeocode').mockResolvedValue(samplePlace)
    vi.stubGlobal('window', { document: { getElementById: () => null } })
    vi.stubGlobal('navigator', {
      geolocation: {
        getCurrentPosition: (success: (position: GeolocationPosition) => void) => {
          success({
            coords: { latitude: 10.7769, longitude: 106.7009 }
          } as GeolocationPosition)
        }
      }
    })

    const geolocation = useMapGeolocation()
    const resolvedPlace = await geolocation.getPlace()
    expect(reverseGeocodeSpy).toHaveBeenCalledWith({ latitude: 10.7769, longitude: 106.7009 })
    expect(resolvedPlace?.getCity()).toBe('Saigon')

    const coordinatesOnlyFirst = useMapGeolocation({ withPlacesService: false })
    const coordinatesOnlySecond = useMapGeolocation({ withPlacesService: false })
    expect(coordinatesOnlyFirst).toBe(coordinatesOnlySecond)
    expect(coordinatesOnlyFirst).not.toBe(geolocation)
    expect(await coordinatesOnlyFirst.getPlace()).toBeUndefined()
  })

  it('isolates resolved providers and cached service instances across interleaved SSR requests', () => {
    let activeRequestContext: Record<string, unknown> | undefined
    ServerStorage.reset()
    ServerStorage.init(() => activeRequestContext)

    // Startup initialization outside any SSR request context
    initMaps({
      provider: {
        VN: MapProvider.vietmap,
        RU: MapProvider.yandex,
        default: MapProvider.google
      },
      providers: {
        vietmap: { apiKey: 'VIETMAP_SSR_KEY' },
        yandex: { apiKey: 'YANDEX_SSR_KEY' },
        google: { apiKey: 'GOOGLE_SSR_KEY', mapId: 'SSR_MAP_ID' }
      }
    })

    const vietnamContextA: Record<string, unknown> = {}
    const russiaContext: Record<string, unknown> = {}
    const vietnamContextB: Record<string, unknown> = {}

    // Step 1: Request A starts in Vietnam
    activeRequestContext = vietnamContextA
    Geo.set('vi-VN')
    const vietnamLoaderAFirst = useMapLoader()

    // Step 2: Interleaved Request B runs in Russia
    activeRequestContext = russiaContext
    Geo.set('ru-RU')
    const russiaLoaderFirst = useMapLoader()
    const russiaPlaces = useMapPlacesService()

    // Step 3: Interleaved Request C runs in Vietnam
    activeRequestContext = vietnamContextB
    Geo.set('vi-VN')
    const vietnamLoaderB = useMapLoader()
    const vietnamPlacesB = useMapPlacesService()
    const vietnamGeolocationB = useMapGeolocation()

    // Step 4: Resume Request A
    activeRequestContext = vietnamContextA
    const vietnamLoaderASecond = useMapLoader()
    const vietnamPlacesA = useMapPlacesService()
    const vietnamGeolocationA = useMapGeolocation()

    // Step 5: Resume Request B
    activeRequestContext = russiaContext
    const russiaLoaderSecond = useMapLoader()

    // Same request retains its cached loader
    expect(vietnamLoaderAFirst).toBe(vietnamLoaderASecond)
    expect(russiaLoaderFirst).toBe(russiaLoaderSecond)

    // Each request resolves its own country's provider classes
    expect(vietnamLoaderAFirst).toBeInstanceOf(VietmapMapLoader)
    expect(vietnamPlacesA).toBeInstanceOf(VietmapPlacesService)
    expect(russiaLoaderFirst).toBeInstanceOf(YandexMapLoader)
    expect(russiaPlaces).toBeInstanceOf(YandexPlacesService)

    // Separate SSR requests never share service instances even for the same country
    expect(vietnamLoaderAFirst).not.toBe(vietnamLoaderB)
    expect(vietnamPlacesA).not.toBe(vietnamPlacesB)
    expect(vietnamGeolocationA).not.toBe(vietnamGeolocationB)
  })

  it('supports custom providers in initMaps across all hooks, country routing, partial factories, and built-in overrides', async () => {
    class CustomMapLoader extends MapLoaderAbstract<{ readonly sdk: string }> {
      protected getProviderName(): string {
        return 'naver'
      }

      protected async initSdk(): Promise<{ readonly sdk: string }> {
        return { sdk: 'naver-v3' }
      }
    }

    class CustomMapMarker extends MapMarkerAbstract<Record<string, unknown>, Record<string, unknown>> {
      protected async createMarker(): Promise<Record<string, unknown>> {
        return {}
      }

      protected destroyMarker(): void {}
      protected updateMarker(): void {}
    }

    class CustomMarkerCollection extends MapMarkerCollectionAbstract<Record<string, unknown>, CustomMapMarker> {
      protected createItem(id: string, position: { readonly latitude: number, readonly longitude: number }): CustomMapMarker {
        return new CustomMapMarker(id, this.map, position)
      }
    }

    class CustomMapView extends MapViewAbstract<Record<string, unknown>, CustomMapMarker> {
      constructor(
        public readonly loader: CustomMapLoader | undefined,
        public readonly customProviderOptions: Record<string, unknown> | undefined,
        element?: HTMLElement,
        options?: { readonly zoom?: MapZoomLevel | number },
        errorCenter?: ErrorCenterInstance
      ) {
        super(element, options, errorCenter)
      }

      protected bindClick(): () => void {
        return () => {}
      }

      protected async createMap(): Promise<Record<string, unknown>> {
        return {}
      }

      protected createMarkers(map: Record<string, unknown>): CustomMarkerCollection {
        return new CustomMarkerCollection(map)
      }

      protected destroyMap(): void {}
      protected updateCenter(): void {}
      protected updateZoom(): void {}
    }

    class CustomPlace extends PlaceAbstract<{ readonly city: string, readonly id: string }> {
      protected readCity(): string {
        return this.item?.city ?? ''
      }

      protected readCoordinates(): undefined {
        return undefined
      }

      protected readCountry(): string {
        return 'South Korea'
      }

      protected readCountryCode(): string {
        return 'KR'
      }

      protected readFormattedAddress(): string {
        return this.item?.city ?? ''
      }

      protected readId(): string {
        return this.item?.id ?? ''
      }

      protected readName(): string {
        return this.item?.city ?? ''
      }

      protected readRegion(): string {
        return ''
      }
    }

    class CustomPlacesService extends PlacesServiceAbstract<{ readonly city: string, readonly id: string }, CustomPlace> {
      constructor(
        public readonly loader: CustomMapLoader | undefined,
        rules?: PlaceRules<{ readonly city: string, readonly id: string }, CustomPlace>,
        errorCenter?: ErrorCenterInstance
      ) {
        super(rules, errorCenter)
      }

      protected createEmptyPlace(): CustomPlace {
        return new CustomPlace()
      }

      protected async fetchAutocomplete(): Promise<[]> {
        return []
      }

      protected async fetchByCoordinates(): Promise<CustomPlace> {
        return new CustomPlace({ id: 'seoul-1', city: 'Seoul' })
      }

      protected async fetchById(): Promise<CustomPlace> {
        return new CustomPlace({ id: 'seoul-1', city: 'Seoul' })
      }

      protected async fetchPlaces(): Promise<CustomPlace[]> {
        return [new CustomPlace({ id: 'seoul-1', city: 'Seoul' })]
      }
    }

    const customErrorCenter = new ErrorCenterInstance()
    customErrorCenter.setIsConsole(false)
    const countrySpy = vi.spyOn(Geo, 'getCountry')

    initMaps({
      provider: {
        KR: 'naver',
        JP: 'placesOnly',
        default: MapProvider.google
      },
      providers: {
        google: { apiKey: 'GOOGLE_KEY', mapId: 'GOOGLE_MAP_ID' },
        naver: { apiKey: 'NAVER_KEY', clientSecret: 'NAVER_SECRET' }
      },
      customProviders: {
        naver: {
          createLoader: ({ options, errorCenter }) => new CustomMapLoader(options, errorCenter),
          createView: ({ loader, element, options, providerOptions, errorCenter }) => new CustomMapView(
            loader as CustomMapLoader | undefined,
            providerOptions,
            element,
            options,
            errorCenter
          ),
          createPlacesService: ({ loader, ruleSets, errorCenter }) => new CustomPlacesService(
            loader as CustomMapLoader | undefined,
            ruleSets.length > 0 ? new PlaceRules<{ readonly city: string, readonly id: string }, CustomPlace>(ruleSets) : undefined,
            errorCenter
          )
        },
        placesOnly: {
          createPlacesService: ({ loader, ruleSets, errorCenter }) => new CustomPlacesService(
            loader as CustomMapLoader | undefined,
            ruleSets.length > 0 ? new PlaceRules<{ readonly city: string, readonly id: string }, CustomPlace>(ruleSets) : undefined,
            errorCenter
          )
        },
        google: {
          createView: ({ loader, element, options, providerOptions, errorCenter }) => new CustomMapView(
            loader as unknown as CustomMapLoader | undefined,
            providerOptions,
            element,
            options,
            errorCenter
          )
        }
      },
      rules: [
        {
          userCountryCode: 'KR',
          rules: [
            {
              countryCode: 'KR',
              city: 'Seoul',
              override: { city: 'Seoul Metropolitan City' }
            }
          ]
        }
      ],
      viewOptions: {
        zoom: MapZoomLevel.district
      },
      errorCenter: customErrorCenter
    })

    // 1. Full custom provider ('naver') via country routing
    countrySpy.mockReturnValue('KR')
    const naverLoaderFirst = useMapLoader()
    const naverLoaderSecond = useMapLoader()
    const naverView = useMapView()
    const naverPlaces = useMapPlacesService()
    const naverGeolocation = useMapGeolocation()

    expect(naverLoaderFirst).toBeInstanceOf(CustomMapLoader)
    expect(naverLoaderFirst).toBe(naverLoaderSecond)
    expect(naverLoaderFirst.getProvider()).toBe('naver')
    expect(naverLoaderFirst.getOptions()).toMatchObject({
      apiKey: 'NAVER_KEY',
      clientSecret: 'NAVER_SECRET'
    })

    expect(naverView).toBeInstanceOf(CustomMapView)
    expect((naverView as CustomMapView).loader).toBe(naverLoaderFirst)
    expect((naverView as CustomMapView).customProviderOptions).toEqual({
      apiKey: 'NAVER_KEY',
      clientSecret: 'NAVER_SECRET'
    })
    expect(naverView.getZoom()).toBe(MapZoomLevel.district)

    expect(naverPlaces).toBeInstanceOf(CustomPlacesService)
    expect((naverPlaces as CustomPlacesService).loader).toBe(naverLoaderFirst)
    const resolvedSeoul = await naverPlaces.reverseGeocode({ latitude: 37.5665, longitude: 126.978 })
    expect(resolvedSeoul.getCity()).toBe('Seoul Metropolitan City')

    vi.stubGlobal('window', { document: { getElementById: () => null } })
    vi.stubGlobal('navigator', {
      geolocation: {
        getCurrentPosition: (success: (position: GeolocationPosition) => void) => {
          success({
            coords: { latitude: 37.5665, longitude: 126.978 }
          } as GeolocationPosition)
        }
      }
    })
    const geolocationPlace = await naverGeolocation.getPlace()
    expect(geolocationPlace?.getCity()).toBe('Seoul Metropolitan City')

    // 2. Partial custom provider ('placesOnly' without loader/view factories)
    countrySpy.mockReturnValue('JP')
    const placesOnlyService = useMapPlacesService()
    expect(placesOnlyService).toBeInstanceOf(CustomPlacesService)
    expect((placesOnlyService as CustomPlacesService).loader).toBeUndefined()
    expect(() => useMapLoader()).toThrow(ErrorCenterError)
    expect(() => useMapView()).toThrow(ErrorCenterError)

    // 3. Selective built-in override ('google' keeps built-in loader/places, uses custom view)
    countrySpy.mockReturnValue('US')
    const googleLoader = useMapLoader()
    const googlePlaces = useMapPlacesService()
    const overriddenGoogleView = useMapView()

    expect(googleLoader).toBeInstanceOf(GoogleMapLoader)
    expect(googlePlaces).toBeInstanceOf(GooglePlacesService)
    expect(overriddenGoogleView).toBeInstanceOf(CustomMapView)
    expect((overriddenGoogleView as CustomMapView).loader).toBe(googleLoader)
  })

  it('preserves custom PlaceRules instances and subclasses across initMaps, useMapPlaceRules, useMapPlacesService, and customProviders', async () => {
    vi.spyOn(Geo, 'getCountry').mockReturnValue('VN')

    class TaggedPlaceRules extends PlaceRules<unknown, PlaceAbstract<unknown>> {
      override async apply(
        place: PlaceAbstract<unknown>,
        resolveNeutralPlace?: (item: PlaceAbstract<unknown>) => Promise<PlaceAbstract<unknown>>
      ): Promise<PlaceAbstract<unknown>> {
        await super.apply(place, resolveNeutralPlace)
        if (place.getCity() === 'Saigon') {
          place.setDistrict('Custom Subclass District')
        }
        return place
      }
    }

    const customRulesInstance = new TaggedPlaceRules([
      {
        userCountryCode: 'VN',
        rules: [
          { countryCode: 'VN', city: 'Ho Chi Minh City', override: { city: 'Saigon' } }
        ]
      }
    ])

    let receivedContextRules: PlaceRulesContract<PlaceAbstract<unknown>> | undefined
    let receivedContextRuleSetsCount = 0

    class CustomPlaceForRules extends PlaceAbstract<{ readonly city: string }> {
      protected readCity(): string {
        return this.item?.city ?? ''
      }

      protected readCoordinates(): undefined {
        return undefined
      }

      protected readCountry(): string {
        return 'Vietnam'
      }

      protected readCountryCode(): string {
        return 'VN'
      }

      protected readFormattedAddress(): string {
        return this.item?.city ?? ''
      }

      protected readId(): string {
        return 'vn-1'
      }

      protected readName(): string {
        return this.item?.city ?? ''
      }

      protected readRegion(): string {
        return ''
      }
    }

    class CustomRulesPlacesService extends PlacesServiceAbstract<{ readonly city: string }, CustomPlaceForRules> {
      protected createEmptyPlace(): CustomPlaceForRules {
        return new CustomPlaceForRules()
      }

      protected async fetchAutocomplete(): Promise<[]> {
        return []
      }

      protected async fetchByCoordinates(): Promise<CustomPlaceForRules> {
        return new CustomPlaceForRules({ city: 'Ho Chi Minh City' })
      }

      protected async fetchById(): Promise<CustomPlaceForRules> {
        return new CustomPlaceForRules({ city: 'Ho Chi Minh City' })
      }

      protected async fetchPlaces(): Promise<CustomPlaceForRules[]> {
        return [new CustomPlaceForRules({ city: 'Ho Chi Minh City' })]
      }
    }

    initMaps({
      provider: {
        VN: 'customVn',
        default: MapProvider.openStreetMap
      },
      rules: customRulesInstance,
      customProviders: {
        customVn: {
          createPlacesService: ({ rules, ruleSets, errorCenter }) => {
            receivedContextRules = rules
            receivedContextRuleSetsCount = ruleSets.length
            return new CustomRulesPlacesService(
              rules as unknown as PlaceRules<{ readonly city: string }, CustomPlaceForRules> | undefined,
              errorCenter
            )
          }
        }
      }
    })

    // 1. useMapPlaceRules() returns the exact custom PlaceRules subclass instance
    expect(useMapPlaceRules()).toBe(customRulesInstance)

    // 2. Custom provider createPlacesService receives both ready-to-use `rules` and `ruleSets`
    const customPlaces = useMapPlacesService()
    expect(receivedContextRules).toBe(customRulesInstance)
    expect(receivedContextRuleSetsCount).toBe(1)

    const resolvedCustomPlace = await customPlaces.reverseGeocode({ latitude: 10.7769, longitude: 106.7009 })
    expect(resolvedCustomPlace.getCity()).toBe('Saigon')
    expect(resolvedCustomPlace.getDistrict()).toBe('Custom Subclass District')

    // 3. Built-in provider also receives the custom PlaceRules subclass
    const osmPlaces = useMapPlacesService({ provider: MapProvider.openStreetMap })
    const samplePlace = new OpenStreetMapPlace({
      osm_type: 'relation',
      osm_id: 99,
      address: { country_code: 'vn', city: 'Ho Chi Minh City' }
    }, 'en')
    vi.spyOn(osmPlaces as unknown as { fetchByCoordinates: () => Promise<OpenStreetMapPlace> }, 'fetchByCoordinates')
      .mockResolvedValue(samplePlace)
    vi.spyOn(osmPlaces as unknown as { fetchById: () => Promise<OpenStreetMapPlace> }, 'fetchById')
      .mockResolvedValue(samplePlace)

    const resolvedOsmPlace = await osmPlaces.reverseGeocode({ latitude: 10.7769, longitude: 106.7009 })
    expect(resolvedOsmPlace.getCity()).toBe('Saigon')
    expect(resolvedOsmPlace.getDistrict()).toBe('Custom Subclass District')

    // 4. Call-site override accepts a single PlaceRuleSet or PlaceRules instance directly
    const directOverrideRules = useMapPlaceRules({
      userCountryCode: 'VN',
      rules: [{ city: 'Da Nang', override: { city: 'Danang' } }]
    })
    expect(useMapPlaceRules(directOverrideRules)).toBe(directOverrideRules)
  })
})
