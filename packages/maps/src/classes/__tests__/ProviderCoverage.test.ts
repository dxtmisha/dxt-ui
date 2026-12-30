/// <reference types="google.maps" />

import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiInstance, ErrorCenter, ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { AmapMapLoader } from '../amap/AmapMapLoader'
import { AmapMapView } from '../amap/AmapMapView'
import { BaiduMapLoader } from '../baidu/BaiduMapLoader'
import { BaiduMapMarker } from '../baidu/BaiduMapMarker'
import { DEFAULT_GOONG_REST_URL, GoongMapLoader } from '../goong/GoongMapLoader'
import { GoongMapView } from '../goong/GoongMapView'
import { GoongPlace } from '../goong/GoongPlace'
import { GoongPlacesService } from '../goong/GoongPlacesService'
import { GoogleMapLoader } from '../google/GoogleMapLoader'
import { GoogleMapView } from '../google/GoogleMapView'
import { GooglePlace } from '../google/GooglePlace'
import { GooglePlacesService } from '../google/GooglePlacesService'
import { OpenStreetMapPlace } from '../osm/OpenStreetMapPlace'
import { TwoGisMapLoader } from '../twogis/TwoGisMapLoader'
import { TwoGisPlace } from '../twogis/TwoGisPlace'
import { TwoGisPlacesService } from '../twogis/TwoGisPlacesService'
import { DEFAULT_VIETMAP_REST_URL, VietmapMapLoader } from '../vietmap/VietmapMapLoader'
import { VietmapMapView } from '../vietmap/VietmapMapView'
import { VietmapPlace } from '../vietmap/VietmapPlace'
import { VietmapPlacesService } from '../vietmap/VietmapPlacesService'
import { YandexMapLoader } from '../yandex/YandexMapLoader'
import { YandexMapMarker } from '../yandex/YandexMapMarker'
import { YandexMapView } from '../yandex/YandexMapView'
import { YandexPlace } from '../yandex/YandexPlace'
import { YandexPlacesService } from '../yandex/YandexPlacesService'
import { resetExternalScriptCache } from '../../functions/loadExternalScript'
import { resetExternalStylesheetCache } from '../../functions/loadExternalStylesheet'
import type { AmapMapInstance, AmapSdk } from '../../types/amapTypes'
import type { BaiduMapInstance, BaiduMapsSdk, BaiduMarkerInstance } from '../../types/baiduMapsTypes'
import type { MapTheme, MapType } from '../../types/mapsTypes'
import type { VectorMapInstance, VectorMapSdk } from '../../types/vectorMapTypes'
import type { YandexMapInstance, YandexMapsSdk, YandexMarkerInstance } from '../../types/yandexMapsTypes'

interface FakeDomElement {
  tagName: string
  style: Record<string, string>
  dataset: Record<string, string>
  attributes: Record<string, string>
  children: FakeDomElement[]
  listeners: Record<string, ((event: unknown) => void)[]>
  src: string
  href: string
  rel: string
  alt: string
  title: string
  textContent: string
  width: number
  height: number
  async: boolean
  defer: boolean
  nonce: string
  removed: boolean
  appendChild: (child: FakeDomElement) => FakeDomElement
  addEventListener: (event: string, listener: (payload: unknown) => void) => void
  removeEventListener: (event: string, listener: (payload: unknown) => void) => void
  setAttribute: (name: string, value: string) => void
  getAttribute: (name: string) => string | null
  remove: () => void
  replaceChildren: () => void
}

function createFakeElement(tagName: string): FakeDomElement {
  const element: FakeDomElement = {
    tagName,
    style: {},
    dataset: {},
    attributes: {},
    children: [],
    listeners: {},
    src: '',
    href: '',
    rel: '',
    alt: '',
    title: '',
    textContent: '',
    width: 0,
    height: 0,
    async: false,
    defer: false,
    nonce: '',
    removed: false,
    appendChild(child: FakeDomElement): FakeDomElement {
      this.children.push(child)
      return child
    },
    addEventListener(event: string, listener: (payload: unknown) => void): void {
      if (!this.listeners[event]) {
        this.listeners[event] = []
      }

      this.listeners[event].push(listener)
    },
    removeEventListener(event: string, listener: (payload: unknown) => void): void {
      const list = this.listeners[event]

      if (!list) {
        return
      }

      this.listeners[event] = list.filter(item => item !== listener)
    },
    setAttribute(name: string, value: string): void {
      this.attributes[name] = value
    },
    getAttribute(name: string): string | null {
      return this.attributes[name] ?? null
    },
    remove(): void {
      this.removed = true
    },
    replaceChildren(): void {
      this.children = []
    }
  }

  return element
}

function createFakeDocument(autoLoadTags = false): {
  head: FakeDomElement
  createElement: (tagName: string) => FakeDomElement
  querySelectorAll: () => FakeDomElement[]
} {
  const head = createFakeElement('head')
  const originalAppendChild = head.appendChild.bind(head)

  head.appendChild = (child: FakeDomElement): FakeDomElement => {
    originalAppendChild(child)

    if (autoLoadTags) {
      queueMicrotask(() => {
        for (const listener of [...(child.listeners.load ?? [])]) {
          listener({})
        }
      })
    }

    return child
  }

  return {
    head,
    createElement: (tagName: string): FakeDomElement => createFakeElement(tagName),
    querySelectorAll: (): FakeDomElement[] => []
  }
}

function createFakeVectorSdk(): {
  sdk: VectorMapSdk
  mapOptionsLog: Record<string, unknown>[]
} {
  const mapOptionsLog: Record<string, unknown>[] = []

  class FakeVectorMap implements VectorMapInstance {
    getCenter = (): { lat: number, lng: number } => ({ lat: 16.0544, lng: 108.2022 })
    getZoom = (): number => 12

    getBounds = (): {
      getNorthEast: () => { lat: number, lng: number }
      getSouthWest: () => { lat: number, lng: number }
    } => ({
      getNorthEast: () => ({ lat: 16.1, lng: 108.3 }),
      getSouthWest: () => ({ lat: 16.0, lng: 108.1 })
    })

    setCenter = vi.fn()
    setZoom = vi.fn()
    panTo = vi.fn()
    flyTo = vi.fn()
    fitBounds = vi.fn()
    setStyle = vi.fn()
    resize = vi.fn()
    remove = vi.fn()
    isStyleLoaded = (): boolean => true
    addControl = vi.fn()
    addSource = vi.fn()
    getSource = (): undefined => undefined
    removeSource = vi.fn()
    addLayer = vi.fn()
    getLayer = (): undefined => undefined
    removeLayer = vi.fn()
    on = vi.fn()
    off = vi.fn()

    constructor(options: Record<string, unknown>) {
      mapOptionsLog.push(options)
    }
  }

  const sdk: VectorMapSdk = {
    Map: FakeVectorMap as unknown as VectorMapSdk['Map'],
    Marker: vi.fn() as unknown as VectorMapSdk['Marker'],
    Popup: vi.fn() as unknown as VectorMapSdk['Popup']
  }

  return { sdk, mapOptionsLog }
}

describe('provider comprehensive coverage', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
    resetExternalScriptCache()
    resetExternalStylesheetCache()
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
    resetExternalScriptCache()
    resetExternalStylesheetCache()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  describe('Google provider', () => {
    it('parses GooglePlace components, viewport bounds, and empty states', () => {
      const fullGooglePlace = new GooglePlace({
        id: 'ChIJ-test-1',
        displayName: 'Buckingham Palace',
        formattedAddress: 'London SW1A 1AA, UK',
        types: ['tourist_attraction', 'point_of_interest'],
        location: { lat: () => 51.5014, lng: () => -0.1419 },
        viewport: {
          isEmpty: () => false,
          getNorthEast: () => ({ lat: () => 51.503, lng: () => -0.14 }),
          getSouthWest: () => ({ lat: () => 51.5, lng: () => -0.144 })
        },
        addressComponents: [
          { longText: 'United Kingdom', shortText: 'GB', types: ['country'] },
          { longText: 'England', shortText: 'England', types: ['administrative_area_level_1'] },
          { longText: 'London', shortText: 'London', types: ['postal_town'] },
          { longText: 'Westminster', shortText: 'Westminster', types: ['sublocality_level_1'] },
          { longText: 'The Mall', shortText: 'The Mall', types: ['route'] },
          { longText: '1', shortText: '1', types: ['street_number'] },
          { longText: 'SW1A 1AA', shortText: 'SW1A 1AA', types: ['postal_code'] }
        ]
      } as unknown as google.maps.places.Place, 'en')

      expect(fullGooglePlace.hasData()).toBe(true)
      expect(fullGooglePlace.getId()).toBe('ChIJ-test-1')
      expect(fullGooglePlace.getName()).toBe('Buckingham Palace')
      expect(fullGooglePlace.getFormattedAddress()).toBe('London SW1A 1AA, UK')
      expect(fullGooglePlace.getCountry()).toBe('United Kingdom')
      expect(fullGooglePlace.getCountryCode()).toBe('GB')
      expect(fullGooglePlace.getRegion()).toBe('England')
      expect(fullGooglePlace.getCity()).toBe('London')
      expect(fullGooglePlace.getDistrict()).toBe('Westminster')
      expect(fullGooglePlace.getStreet()).toBe('The Mall')
      expect(fullGooglePlace.getHouseNumber()).toBe('1')
      expect(fullGooglePlace.getPostalCode()).toBe('SW1A 1AA')
      expect(fullGooglePlace.getCoordinates()).toEqual({ latitude: 51.5014, longitude: -0.1419 })
      expect(fullGooglePlace.getBounds()).toEqual({
        northeast: { latitude: 51.503, longitude: -0.14 },
        southwest: { latitude: 51.5, longitude: -0.144 }
      })
      expect(fullGooglePlace.getTypes()).toEqual(['tourist_attraction', 'point_of_interest'])

      const emptyViewportPlace = new GooglePlace({
        id: 'ChIJ-empty-viewport',
        viewport: {
          isEmpty: () => true,
          getNorthEast: () => ({ lat: () => 0, lng: () => 0 }),
          getSouthWest: () => ({ lat: () => 0, lng: () => 0 })
        }
      } as unknown as google.maps.places.Place, 'en')
      expect(emptyViewportPlace.getBounds()).toBeUndefined()

      const emptyPlace = new GooglePlace(undefined, 'en')
      expect(emptyPlace.hasData()).toBe(false)
      expect(emptyPlace.getId()).toBe('')
      expect(emptyPlace.getCountry()).toBe('')
      expect(emptyPlace.getCountryCode()).toBe('')
      expect(emptyPlace.getCity()).toBe('')
      expect(emptyPlace.getCoordinates()).toBeUndefined()
      expect(emptyPlace.getBounds()).toBeUndefined()
      expect(emptyPlace.getTypes()).toEqual([])
    })

    it('slices predictions before fetchFields, maps GB to uk, and executes fetchNearby variants', async () => {
      const fetchFieldsSpy = vi.fn().mockResolvedValue(undefined)
      const fetchAutocompleteSuggestions = vi.fn().mockResolvedValue({
        suggestions: [1, 2, 3].map(number => ({
          placePrediction: {
            placeId: `place-${number}`,
            toPlace: () => ({
              id: `place-${number}`,
              displayName: `Place ${number}`,
              addressComponents: [
                { longText: 'United Kingdom', shortText: 'GB', types: ['country'] }
              ],
              fetchFields: fetchFieldsSpy
            })
          }
        }))
      })
      const searchNearbySpy = vi.fn().mockResolvedValue({
        places: [{ id: 'nearby-1', displayName: 'Cafe One' }]
      })
      const searchByTextSpy = vi.fn().mockResolvedValue({
        places: [{ id: 'text-1', displayName: 'Coffee Shop' }]
      })

      const loader = new GoogleMapLoader({ apiKey: 'google-key', language: 'en', region: 'GB' })
      const importLibrarySpy = vi.spyOn(loader, 'importLibrary').mockResolvedValue({
        AutocompleteSuggestion: { fetchAutocompleteSuggestions },
        Place: {
          searchNearby: searchNearbySpy,
          searchByText: searchByTextSpy
        }
      } as unknown as google.maps.PlacesLibrary)

      const service = new GooglePlacesService(loader)
      const places = await service.searchPlaces('London', { countryCode: 'gb', limit: 2 })

      expect(places).toHaveLength(2)
      expect(fetchFieldsSpy).toHaveBeenCalledTimes(2)
      expect(fetchAutocompleteSuggestions).toHaveBeenCalledWith(
        expect.objectContaining({
          input: 'London',
          includedRegionCodes: ['uk']
        })
      )

      const nearbyPlaces = await service.searchNearby(
        { latitude: 51.5014, longitude: -0.1419 },
        { radius: 90_000, limit: 25 }
      )
      expect(nearbyPlaces).toHaveLength(1)
      expect(nearbyPlaces[0].getId()).toBe('nearby-1')
      expect(searchNearbySpy).toHaveBeenCalledWith(
        expect.objectContaining({
          maxResultCount: 20,
          locationRestriction: {
            center: { lat: 51.5014, lng: -0.1419 },
            radius: 50_000
          }
        })
      )

      const queryNearby = await service.searchNearby(
        { latitude: 51.5014, longitude: -0.1419 },
        { query: 'coffee', radius: 1500, limit: 5 }
      )
      expect(queryNearby).toHaveLength(1)
      expect(queryNearby[0].getId()).toBe('text-1')
      expect(searchByTextSpy).toHaveBeenCalledWith(
        expect.objectContaining({
          textQuery: 'coffee',
          maxResultCount: 5,
          locationBias: {
            center: { lat: 51.5014, lng: -0.1419 },
            radius: 1500
          }
        })
      )

      importLibrarySpy.mockClear()
      const zeroLimitNearby = await service.searchNearby(
        { latitude: 51.5014, longitude: -0.1419 },
        { limit: 0 }
      )
      expect(zeroLimitNearby).toEqual([])
      expect(importLibrarySpy).not.toHaveBeenCalled()
    })

    it('renders GoogleMapView with colorScheme, dashed polyline, applyFlyTo, and destroyMap', async () => {
      const mapConstructorCalls: Record<string, unknown>[] = []
      const polylineConstructorCalls: Record<string, unknown>[] = []
      const panToSpy = vi.fn()
      const setZoomSpy = vi.fn()
      const polylineSetMapSpy = vi.fn()

      class FakeGoogleMap {
        panTo = panToSpy
        setZoom = setZoomSpy
        setCenter = vi.fn()
        setMapTypeId = vi.fn()
        fitBounds = vi.fn()
        getBounds = (): undefined => undefined
        addListener = (): { remove: () => void } => ({ remove: vi.fn() })

        constructor(_element: HTMLElement, options: Record<string, unknown>) {
          mapConstructorCalls.push(options)
        }
      }

      class FakeGooglePolyline {
        setMap = polylineSetMapSpy

        constructor(options: Record<string, unknown>) {
          polylineConstructorCalls.push(options)
        }
      }

      const loader = new GoogleMapLoader({ apiKey: 'google-key' })
      vi.spyOn(loader, 'importLibrary').mockResolvedValue({
        Map: FakeGoogleMap,
        Polyline: FakeGooglePolyline,
        Polygon: vi.fn(),
        Circle: vi.fn()
      } as unknown as google.maps.MapsLibrary)

      const container = createFakeElement('div') as unknown as HTMLElement
      const view = new GoogleMapView(loader, container, {
        mapId: 'DEMO_MAP_ID',
        theme: 'dark',
        showMainMarker: false
      })

      await view.render()
      expect(mapConstructorCalls[0]).toMatchObject({
        mapId: 'DEMO_MAP_ID',
        colorScheme: 'DARK'
      })

      const dashedLine = view.addPolyline(
        [
          { latitude: 16.05, longitude: 108.2 },
          { latitude: 16.06, longitude: 108.22 }
        ],
        { id: 'dash-1', color: '#ff0000', weight: 4, opacity: 0.8, dashed: true }
      )
      expect(dashedLine?.id).toBe('dash-1')
      expect(polylineConstructorCalls[0]).toMatchObject({
        strokeColor: '#ff0000',
        strokeWeight: 4,
        strokeOpacity: 0,
        icons: [
          expect.objectContaining({
            offset: '0',
            repeat: '20px',
            icon: expect.objectContaining({
              path: 'M 0,-1 0,1',
              strokeColor: '#ff0000',
              strokeOpacity: 0.8,
              strokeWeight: 4,
              scale: 4
            })
          })
        ]
      })

      view.flyTo({ latitude: 21.0285, longitude: 105.8542 }, 14)
      expect(panToSpy).toHaveBeenCalledWith({ lat: 21.0285, lng: 105.8542 })
      expect(setZoomSpy).toHaveBeenCalledWith(14)

      setZoomSpy.mockClear()
      view.flyTo({ latitude: 10.7769, longitude: 106.7009 })
      expect(panToSpy).toHaveBeenCalledWith({ lat: 10.7769, lng: 106.7009 })
      expect(setZoomSpy).not.toHaveBeenCalled()

      view.destroy()
      expect(polylineSetMapSpy).toHaveBeenCalledWith(null)
      expect(view.isReady()).toBe(false)
    })
  })

  describe('Yandex provider', () => {
    it('suppresses spurious onZoomChange on pan, normalizes [NW, SE] bounds, and cleans up on destroyMap', async () => {
      let capturedListenerOptions: {
        onClick?: (target: unknown, event?: { coordinates?: readonly [number, number] }) => void
        onActionEnd?: () => void
      } | undefined
      const destroySpy = vi.fn()

      let currentZoom = 12
      const fakeMap: YandexMapInstance = {
        center: [37.62, 55.75],
        get zoom(): number {
          return currentZoom
        },
        bounds: [[37.5, 55.9], [37.8, 55.6]],
        setLocation: vi.fn(),
        update: vi.fn(),
        addChild: vi.fn(),
        removeChild: vi.fn(),
        destroy: destroySpy
      }

      const fakeSdk: YandexMapsSdk = {
        ready: Promise.resolve(),
        YMap: vi.fn(function FakeYMap() {
          return fakeMap
        }) as unknown as YandexMapsSdk['YMap'],
        YMapDefaultSchemeLayer: vi.fn() as unknown as YandexMapsSdk['YMapDefaultSchemeLayer'],
        YMapDefaultFeaturesLayer: vi.fn() as unknown as YandexMapsSdk['YMapDefaultFeaturesLayer'],
        YMapListener: vi.fn(function FakeYMapListener(options: typeof capturedListenerOptions) {
          capturedListenerOptions = options
          return {}
        }) as unknown as YandexMapsSdk['YMapListener'],
        YMapMarker: vi.fn() as unknown as YandexMapsSdk['YMapMarker'],
        YMapFeature: vi.fn() as unknown as YandexMapsSdk['YMapFeature']
      }

      const loader = new YandexMapLoader({ apiKey: 'yandex-key' })
      vi.spyOn(loader, 'load').mockResolvedValue(fakeSdk)

      const container = createFakeElement('div') as unknown as HTMLElement
      const view = new YandexMapView(loader, container, {
        center: { latitude: 55.75, longitude: 37.62 },
        zoom: 12,
        showMainMarker: false
      })
      await view.render()

      const moveListener = vi.fn()
      const zoomListener = vi.fn()
      view.onMoveEnd(moveListener)
      view.onZoomChange(zoomListener)

      capturedListenerOptions?.onActionEnd?.()
      expect(moveListener).toHaveBeenCalledTimes(1)
      expect(moveListener).toHaveBeenCalledWith({
        center: { latitude: 55.75, longitude: 37.62 },
        zoom: 12,
        bounds: {
          southwest: { latitude: 55.6, longitude: 37.5 },
          northeast: { latitude: 55.9, longitude: 37.8 }
        }
      })
      expect(zoomListener).not.toHaveBeenCalled()

      currentZoom = 15
      capturedListenerOptions?.onActionEnd?.()
      expect(zoomListener).toHaveBeenCalledTimes(1)
      expect(zoomListener).toHaveBeenCalledWith(15)

      capturedListenerOptions?.onActionEnd?.()
      expect(zoomListener).toHaveBeenCalledTimes(1)

      view.destroy()
      expect(destroySpy).toHaveBeenCalledTimes(1)

      currentZoom = 16
      capturedListenerOptions?.onActionEnd?.()
      expect(moveListener).toHaveBeenCalledTimes(3)
      expect(zoomListener).toHaveBeenCalledTimes(1)
    })

    it('applies anchorX/anchorY, calls stopPropagation on click, and releases DOM resources in YandexMapMarker', async () => {
      const fakeDocument = createFakeDocument()
      vi.stubGlobal('window', { document: fakeDocument })
      vi.stubGlobal('document', fakeDocument)

      let mountedElement: FakeDomElement | undefined
      const nativeMarker: YandexMarkerInstance = { update: vi.fn() }
      const removeChildSpy = vi.fn()
      const fakeMap: YandexMapInstance = {
        center: [37.62, 55.75],
        zoom: 12,
        setLocation: vi.fn(),
        update: vi.fn(),
        addChild: vi.fn(),
        removeChild: removeChildSpy,
        destroy: vi.fn()
      }

      const fakeSdk = {
        YMapMarker: vi.fn(function FakeYMapMarker(_props: unknown, element: FakeDomElement) {
          mountedElement = element
          return nativeMarker
        })
      } as unknown as YandexMapsSdk

      const onClick = vi.fn()
      const marker = new YandexMapMarker(
        fakeSdk,
        'ya-pin',
        fakeMap,
        { latitude: 55.75, longitude: 37.62 },
        {
          title: 'Office',
          description: 'Main entrance',
          icon: {
            url: 'https://example.com/pin.png',
            width: 40,
            height: 48,
            anchorX: 12,
            anchorY: 36
          },
          onClick
        }
      )

      await marker.create()
      expect(mountedElement).toBeDefined()
      expect(mountedElement?.style.transform).toBe('translate(-12px, -36px)')

      const stopPropagation = vi.fn()
      const clickHandler = mountedElement?.listeners.click?.[0]
      expect(clickHandler).toBeDefined()
      clickHandler?.({ stopPropagation })

      expect(stopPropagation).toHaveBeenCalledTimes(1)
      expect(onClick).toHaveBeenCalledTimes(1)

      marker.remove()
      expect(mountedElement?.removed).toBe(true)
      expect(mountedElement?.listeners.click).toHaveLength(0)
      expect(removeChildSpy).toHaveBeenCalledWith(nativeMarker)
    })

    it('resolves duplicate Yandex provinces and formats BCP-47 locales with isolated ErrorCenterInstance', async () => {
      const place = new YandexPlace({
        metaDataProperty: {
          GeocoderMetaData: {
            Address: {
              country_code: 'RU',
              Components: [
                { kind: 'country', name: 'Russia' },
                { kind: 'province', name: 'Northwestern Federal District' },
                { kind: 'province', name: 'Leningrad Oblast' },
                { kind: 'area', name: 'Vsevolozhsky District' }
              ]
            }
          }
        }
      }, 'ru')
      expect(place.getRegion()).toBe('Leningrad Oblast')
      expect(place.getDistrict()).toBe('Vsevolozhsky District')

      const customErrors = new ErrorCenterInstance()
      customErrors.setIsConsole(false)
      const customHandler = vi.fn()
      const globalHandler = vi.fn()
      customErrors.addHandler('maps', customHandler)
      ErrorCenter.addHandler('maps', globalHandler)

      const getSpy = vi.spyOn(ApiInstance.prototype, 'get')
        .mockResolvedValueOnce({ response: { GeoObjectCollection: { featureMember: [] } } })
        .mockResolvedValueOnce({ results: [] })
        .mockRejectedValueOnce(new Error('Yandex timeout'))

      const service = new YandexPlacesService(
        new YandexMapLoader({ apiKey: 'yandex-key', language: 'ru-UA' }),
        undefined,
        customErrors
      )

      await service.searchPlaces('Kyiv', { language: 'en-RU' })
      expect((getSpy.mock.calls[0]?.[0]?.request as Record<string, unknown>).lang).toBe('en_RU')

      await service.autocomplete('Kyiv', { language: 'ru-UA' })
      expect((getSpy.mock.calls[1]?.[0]?.request as Record<string, unknown>).lang).toBe('ru')

      const failed = await service.reverseGeocode({ latitude: 55.75, longitude: 37.62 })
      expect(failed.hasData()).toBe(false)
      expect(customHandler).toHaveBeenCalledTimes(1)
      expect(globalHandler).not.toHaveBeenCalled()
    })
  })

  describe('2GIS provider', () => {
    it('reads explicit country_code, full_address_name, and rejects invalid point coordinates', () => {
      const place = new TwoGisPlace({
        id: 'dg-2',
        country_code: 'kz',
        full_address_name: 'Almaty, Abay Avenue, 10',
        point: { lat: 95, lon: 76.9 },
        adm_div: [
          { type: 'country', name: 'Russia' },
          { type: 'city', name: 'Almaty' }
        ]
      }, 'en')

      expect(place.getCountryCode()).toBe('KZ')
      expect(place.getFormattedAddress()).toBe('Almaty, Abay Avenue, 10')
      expect(place.getCoordinates()).toBeUndefined()
    })

    it('treats 2GIS 404 itemNotFound as empty and routes meta.error failures to custom ErrorCenterInstance', async () => {
      const customErrors = new ErrorCenterInstance()
      customErrors.setIsConsole(false)
      const customHandler = vi.fn()
      const globalHandler = vi.fn()
      customErrors.addHandler('maps', customHandler)
      ErrorCenter.addHandler('maps', globalHandler)

      vi.spyOn(ApiInstance.prototype, 'get')
        .mockResolvedValueOnce({
          meta: { code: 404, error: { type: 'itemNotFound', message: 'Not found' } }
        })
        .mockResolvedValueOnce({
          meta: { code: 403, error: { type: 'forbidden', message: 'Key denied' } }
        })

      const service = new TwoGisPlacesService(
        new TwoGisMapLoader({ apiKey: 'dg-key' }),
        undefined,
        customErrors
      )

      const notFound = await service.getPlaceById('missing')
      expect(notFound.hasData()).toBe(false)
      expect(customHandler).not.toHaveBeenCalled()

      const forbidden = await service.searchPlaces('Moscow')
      expect(forbidden).toEqual([])
      expect(customHandler).toHaveBeenCalledTimes(1)
      expect(globalHandler).not.toHaveBeenCalled()
    })
  })

  describe('Goong provider', () => {
    it('supports GoongMapLoader fallbacks, sets window.goongjs.accessToken, and rejects with sdkUnavailable', async () => {
      const defaultLoader = new GoongMapLoader({ apiKey: '  goong-rest-key  ' })
      expect(defaultLoader.getApiKey()).toBe('goong-rest-key')
      expect(defaultLoader.getMapTilesKey()).toBe('goong-rest-key')
      expect(defaultLoader.getRestUrl()).toBe(DEFAULT_GOONG_REST_URL)

      const customLoader = new GoongMapLoader({
        apiKey: 'rest-key',
        mapTilesKey: '  tiles-key  ',
        restUrl: '  https://custom.goong.local/  '
      })
      expect(customLoader.getMapTilesKey()).toBe('tiles-key')
      expect(customLoader.getRestUrl()).toBe('https://custom.goong.local/')

      const fakeDocument = createFakeDocument(true)
      const fakeGoongSdk: VectorMapSdk = {
        Map: vi.fn() as unknown as VectorMapSdk['Map'],
        Marker: vi.fn() as unknown as VectorMapSdk['Marker'],
        Popup: vi.fn() as unknown as VectorMapSdk['Popup']
      }
      vi.stubGlobal('window', { document: fakeDocument, goongjs: fakeGoongSdk })
      vi.stubGlobal('document', fakeDocument)

      const loadedSdk = await customLoader.load()
      expect(loadedSdk).toBe(fakeGoongSdk)
      expect(fakeGoongSdk.accessToken).toBe('tiles-key')

      vi.stubGlobal('window', { document: fakeDocument })
      const missingGlobalLoader = new GoongMapLoader({
        apiKey: 'rest-key',
        scriptUrl: 'https://cdn.example.com/goong-empty.js',
        styleUrl: 'https://cdn.example.com/goong-empty.css'
      })

      await expect(missingGlobalLoader.load()).rejects.toMatchObject({
        name: 'ErrorCenterError',
        message: 'Goong JS global "goongjs" was not found after loading the script'
      })
    })

    it('resolves GoongMapView styles across mapType x theme and URL-encodes mapTilesKey', async () => {
      const cases: readonly { mapType: MapType, theme: MapTheme, expectedPath: string }[] = [
        { mapType: 'roadmap', theme: 'light', expectedPath: 'goong_map_web.json' },
        { mapType: 'roadmap', theme: 'dark', expectedPath: 'goong_map_dark.json' },
        { mapType: 'terrain', theme: 'light', expectedPath: 'goong_map_web.json' },
        { mapType: 'terrain', theme: 'dark', expectedPath: 'goong_map_dark.json' },
        { mapType: 'satellite', theme: 'light', expectedPath: 'goong_satellite.json' },
        { mapType: 'satellite', theme: 'dark', expectedPath: 'goong_satellite.json' },
        { mapType: 'hybrid', theme: 'light', expectedPath: 'goong_satellite.json' },
        { mapType: 'hybrid', theme: 'dark', expectedPath: 'goong_satellite.json' }
      ]

      for (const testCase of cases) {
        const { sdk, mapOptionsLog } = createFakeVectorSdk()
        const loader = new GoongMapLoader({
          apiKey: 'rest-key',
          mapTilesKey: 'tile+key&part=1'
        })
        vi.spyOn(loader, 'load').mockResolvedValue(sdk)

        const container = createFakeElement('div') as unknown as HTMLElement
        const view = new GoongMapView(loader, container, {
          mapType: testCase.mapType,
          theme: testCase.theme,
          showMainMarker: false
        })
        await view.render()

        expect(mapOptionsLog[0].style).toBe(
          `https://tiles.goong.io/assets/${testCase.expectedPath}?api_key=tile%2Bkey%26part%3D1`
        )
      }
    })

    it('handles undefined, invalid coordinates, and whitespace strings in GoongPlace', () => {
      const empty = new GoongPlace(undefined, 'vi')
      expect(empty.hasData()).toBe(false)
      expect(empty.getCountry()).toBe('')
      expect(empty.getCountryCode()).toBe('')
      expect(empty.getCoordinates()).toBeUndefined()

      const malformed = new GoongPlace({
        place_id: '   ',
        name: '  ',
        formatted_address: '  ',
        compound: { province: '  ', district: '   ', commune: '  Phuoc My  ' },
        address_components: [{ long_name: '   ', short_name: '  Vo Nguyen Giap  ' }],
        geometry: { location: { lat: 120, lng: 108.2 } }
      }, 'vi')

      expect(malformed.getId()).toBe('')
      expect(malformed.getName()).toBe('')
      expect(malformed.getCity()).toBe('')
      expect(malformed.getDistrict()).toBe('Phuoc My')
      expect(malformed.getStreet()).toBe('Vo Nguyen Giap')
      expect(malformed.getCoordinates()).toBeUndefined()
    })

    it('covers GoongPlacesService fetchByCoordinates, fetchById, fetchPlaces, radius conversion, statuses, and custom ErrorCenter', async () => {
      const customErrors = new ErrorCenterInstance()
      customErrors.setIsConsole(false)
      const customHandler = vi.fn()
      const globalHandler = vi.fn()
      customErrors.addHandler('maps', customHandler)
      ErrorCenter.addHandler('maps', globalHandler)

      const getSpy = vi.spyOn(ApiInstance.prototype, 'get')
        .mockResolvedValueOnce({
          status: 'OK',
          results: [{
            place_id: 'rev-1',
            name: 'Dragon Bridge',
            geometry: { location: { lat: 16.061, lng: 108.227 } }
          }]
        })
        .mockResolvedValueOnce({
          status: 'OK',
          result: {
            place_id: 'det-1',
            name: 'My Khe Beach',
            geometry: { location: { lat: 16.059, lng: 108.248 } }
          }
        })
        .mockResolvedValueOnce({
          status: 'OK',
          results: [
            {},
            { place_id: 'srch-1', name: 'Da Nang', geometry: { location: { lat: 16.0544, lng: 108.2022 } } }
          ]
        })
        .mockResolvedValueOnce({ status: 'ZERO_RESULTS', predictions: [] })
        .mockResolvedValueOnce({ status: 'OK', predictions: [] })
        .mockResolvedValueOnce({ status: 'REQUEST_DENIED', error_message: 'Bad key' })

      const service = new GoongPlacesService(
        new GoongMapLoader({ apiKey: 'goong-key' }),
        undefined,
        customErrors
      )

      const reversed = await service.reverseGeocode({ latitude: 16.061, longitude: 108.227 })
      expect(reversed.getId()).toBe('rev-1')

      const details = await service.getPlaceById('det-1')
      expect(details.getName()).toBe('My Khe Beach')

      const searched = await service.searchPlaces('Da Nang')
      expect(searched).toHaveLength(1)
      expect(searched[0].getId()).toBe('srch-1')

      const zeroResults = await service.autocomplete('Nowhere', {
        near: { latitude: 16.05, longitude: 108.2 },
        radius: 400
      })
      expect(zeroResults).toEqual([])
      expect((getSpy.mock.calls[3]?.[0]?.request as Record<string, unknown>).radius).toBe(1)
      expect(customHandler).not.toHaveBeenCalled()

      await service.autocomplete('DefaultRadius', {
        near: { latitude: 16.05, longitude: 108.2 }
      })
      expect((getSpy.mock.calls[4]?.[0]?.request as Record<string, unknown>).radius).toBe(50)

      const denied = await service.autocomplete('Blocked')
      expect(denied).toEqual([])
      expect(customHandler).toHaveBeenCalledTimes(1)
      expect(globalHandler).not.toHaveBeenCalled()
    })
  })

  describe('Vietmap provider', () => {
    it('supports VietmapMapLoader fallbacks, window.vietmapgl reuse, and sdkUnavailable', async () => {
      const defaultLoader = new VietmapMapLoader({ apiKey: '  vm-key  ' })
      expect(defaultLoader.getApiKey()).toBe('vm-key')
      expect(defaultLoader.getRestUrl()).toBe(DEFAULT_VIETMAP_REST_URL)

      const customLoader = new VietmapMapLoader({
        apiKey: 'vm-key',
        restUrl: '  https://custom.vietmap.local/  '
      })
      expect(customLoader.getRestUrl()).toBe('https://custom.vietmap.local/')

      const fakeDocument = createFakeDocument(true)
      const fakeVietmapSdk: VectorMapSdk = {
        Map: vi.fn() as unknown as VectorMapSdk['Map'],
        Marker: vi.fn() as unknown as VectorMapSdk['Marker'],
        Popup: vi.fn() as unknown as VectorMapSdk['Popup']
      }
      vi.stubGlobal('window', { document: fakeDocument, vietmapgl: fakeVietmapSdk })
      vi.stubGlobal('document', fakeDocument)

      expect(await customLoader.load()).toBe(fakeVietmapSdk)

      vi.stubGlobal('window', { document: fakeDocument })
      const missingGlobalLoader = new VietmapMapLoader({
        apiKey: 'vm-key',
        scriptUrl: 'https://cdn.example.com/vietmap-empty.js',
        styleUrl: 'https://cdn.example.com/vietmap-empty.css'
      })

      await expect(missingGlobalLoader.load()).rejects.toMatchObject({
        name: 'ErrorCenterError',
        message: 'Vietmap GL global "vietmapgl" was not found after loading the script'
      })
    })

    it('resolves VietmapMapView styles across mapType x theme (tm/dm/hm) and URL-encodes apikey', async () => {
      const cases: readonly { mapType: MapType, theme: MapTheme, expectedCode: string }[] = [
        { mapType: 'roadmap', theme: 'light', expectedCode: 'tm' },
        { mapType: 'roadmap', theme: 'dark', expectedCode: 'dm' },
        { mapType: 'terrain', theme: 'light', expectedCode: 'tm' },
        { mapType: 'terrain', theme: 'dark', expectedCode: 'dm' },
        { mapType: 'satellite', theme: 'light', expectedCode: 'hm' },
        { mapType: 'satellite', theme: 'dark', expectedCode: 'hm' },
        { mapType: 'hybrid', theme: 'light', expectedCode: 'hm' },
        { mapType: 'hybrid', theme: 'dark', expectedCode: 'hm' }
      ]

      for (const testCase of cases) {
        const { sdk, mapOptionsLog } = createFakeVectorSdk()
        const loader = new VietmapMapLoader({ apiKey: 'vm+key&v=1' })
        vi.spyOn(loader, 'load').mockResolvedValue(sdk)

        const container = createFakeElement('div') as unknown as HTMLElement
        const view = new VietmapMapView(loader, container, {
          mapType: testCase.mapType,
          theme: testCase.theme,
          showMainMarker: false
        })
        await view.render()

        expect(mapOptionsLog[0].style).toBe(
          `https://maps.vietmap.vn/maps/styles/${testCase.expectedCode}/style.json?apikey=vm%2Bkey%26v%3D1`
        )
      }
    })

    it('handles undefined, boundaries level 0/1/2 fallbacks, and invalid coords in VietmapPlace', () => {
      const empty = new VietmapPlace(undefined, 'vi')
      expect(empty.hasData()).toBe(false)
      expect(empty.getCountry()).toBe('')
      expect(empty.getCountryCode()).toBe('')

      const withDistrictBoundary = new VietmapPlace({
        ref_id: 'vm-b1',
        lat: 91,
        lng: 106.7,
        boundaries: [
          { type: 0, full_name: 'Ho Chi Minh City' },
          { type: 1, name: 'District 3' },
          { type: 2, full_name: 'Ward 6' }
        ]
      }, 'vi')
      expect(withDistrictBoundary.getCity()).toBe('Ho Chi Minh City')
      expect(withDistrictBoundary.getRegion()).toBe('Ho Chi Minh City')
      expect(withDistrictBoundary.getDistrict()).toBe('District 3')
      expect(withDistrictBoundary.getCoordinates()).toBeUndefined()

      const withWardFallback = new VietmapPlace({
        ref_id: 'vm-b2',
        boundaries: [
          { type: 0, name: 'Da Nang' },
          { type: 2, full_name: 'An Hai Bac Ward' }
        ]
      }, 'vi')
      expect(withWardFallback.getCity()).toBe('Da Nang')
      expect(withWardFallback.getDistrict()).toBe('An Hai Bac Ward')
    })

    it('covers VietmapPlacesService fetchByCoordinates, fetchById empty/null, fetchPlaces, null coords in autocomplete, and custom ErrorCenter', async () => {
      const customErrors = new ErrorCenterInstance()
      customErrors.setIsConsole(false)
      const customHandler = vi.fn()
      const globalHandler = vi.fn()
      customErrors.addHandler('maps', customHandler)
      ErrorCenter.addHandler('maps', globalHandler)

      vi.spyOn(ApiInstance.prototype, 'get')
        .mockResolvedValueOnce([{ ref_id: 'rev-vm', name: 'Hanoi Opera House', lat: 21.0245, lng: 105.8575 }])
        .mockResolvedValueOnce({})
        .mockResolvedValueOnce(null)
        .mockResolvedValueOnce([
          {},
          { ref_id: 'srch-vm', name: 'Hoan Kiem', lat: 21.0285, lng: 105.8542 }
        ])
        .mockResolvedValueOnce([
          {
            ref_id: 'auto-null-coords',
            name: 'Null Coords Place',
            lat: null as unknown as number,
            lng: null as unknown as number
          }
        ])
        .mockRejectedValueOnce(new Error('Vietmap offline'))

      const service = new VietmapPlacesService(
        new VietmapMapLoader({ apiKey: 'vm-key' }),
        undefined,
        customErrors
      )

      const reversed = await service.reverseGeocode({ latitude: 21.0245, longitude: 105.8575 })
      expect(reversed.getId()).toBe('rev-vm')

      const emptyById = await service.getPlaceById('empty-ref')
      expect(emptyById.hasData()).toBe(false)

      const nullById = await service.getPlaceById('null-ref')
      expect(nullById.hasData()).toBe(false)

      const searched = await service.searchPlaces('Hoan Kiem', {
        near: { latitude: 21.0285, longitude: 105.8542 }
      })
      expect(searched).toHaveLength(1)
      expect(searched[0].getId()).toBe('srch-vm')

      const suggestions = await service.autocomplete('Null')
      expect(suggestions).toHaveLength(1)
      expect(suggestions[0].coordinates).toBeUndefined()

      const failed = await service.searchPlaces('Offline')
      expect(failed).toEqual([])
      expect(customHandler).toHaveBeenCalledTimes(1)
      expect(globalHandler).not.toHaveBeenCalled()
    })
  })

  describe('OpenStreetMap rural fallbacks', () => {
    it('resolves hamlet, isolated_dwelling, borough, quarter, and state_district fallbacks', () => {
      const ruralHamlet = new OpenStreetMapPlace({
        osm_type: 'node',
        osm_id: 901,
        address: {
          country: 'Germany',
          country_code: 'de',
          state_district: 'Upper Bavaria',
          hamlet: 'Oberdorf',
          quarter: 'Altstadt'
        }
      }, 'en')

      expect(ruralHamlet.getRegion()).toBe('Upper Bavaria')
      expect(ruralHamlet.getCity()).toBe('Oberdorf')
      expect(ruralHamlet.getDistrict()).toBe('Altstadt')

      const isolatedDwelling = new OpenStreetMapPlace({
        osm_type: 'node',
        osm_id: 902,
        address: {
          isolated_dwelling: 'Mountain Cabin',
          borough: 'North Borough'
        }
      }, 'en')

      expect(isolatedDwelling.getCity()).toBe('Mountain Cabin')
      expect(isolatedDwelling.getDistrict()).toBe('North Borough')
    })
  })

  describe('AMap and Baidu enhancements', () => {
    it('prefers AmapMapView setBounds with sdk.Bounds and falls back to Polygon + setFitView otherwise', async () => {
      const boundsConstructorSpy = vi.fn(function FakeBounds(
        southWest: readonly [number, number],
        northEast: readonly [number, number]
      ) {
        return { southWest, northEast }
      })
      const setBoundsSpy = vi.fn()
      const setFitViewSpy = vi.fn()
      const polygonSetMapSpy = vi.fn()
      const polygonConstructorSpy = vi.fn(function FakePolygon() {
        return { setMap: polygonSetMapSpy }
      })

      const createFakeAmap = (withSetBounds: boolean): AmapMapInstance => ({
        getCenter: () => ({ getLat: () => 39.9, getLng: () => 116.4 }),
        getZoom: () => 12,
        getBounds: () => ({
          getNorthEast: () => ({ getLat: () => 40, getLng: () => 116.5 }),
          getSouthWest: () => ({ getLat: () => 39.8, getLng: () => 116.3 })
        }),
        setCenter: vi.fn(),
        setZoom: vi.fn(),
        setZoomAndCenter: vi.fn(),
        panTo: vi.fn(),
        setMapStyle: vi.fn(),
        ...(withSetBounds && { setBounds: setBoundsSpy }),
        setFitView: setFitViewSpy,
        add: vi.fn(),
        remove: vi.fn(),
        resize: vi.fn(),
        destroy: vi.fn(),
        on: vi.fn(),
        off: vi.fn()
      })

      const sdkWithBounds: AmapSdk = {
        Map: vi.fn(function FakeMap() {
          return createFakeAmap(true)
        }) as unknown as AmapSdk['Map'],
        Marker: vi.fn() as unknown as AmapSdk['Marker'],
        InfoWindow: vi.fn() as unknown as AmapSdk['InfoWindow'],
        Polyline: vi.fn() as unknown as AmapSdk['Polyline'],
        Polygon: polygonConstructorSpy as unknown as AmapSdk['Polygon'],
        Circle: vi.fn() as unknown as AmapSdk['Circle'],
        Bounds: boundsConstructorSpy as unknown as AmapSdk['Bounds']
      }

      const loaderWithBounds = new AmapMapLoader({ apiKey: 'amap-key', coordinateSystem: 'gcj02' })
      vi.spyOn(loaderWithBounds, 'load').mockResolvedValue(sdkWithBounds)

      const viewWithBounds = new AmapMapView(
        loaderWithBounds,
        createFakeElement('div') as unknown as HTMLElement,
        { showMainMarker: false }
      )
      await viewWithBounds.render()
      viewWithBounds.fitBounds(
        {
          southwest: { latitude: 39.8, longitude: 116.3 },
          northeast: { latitude: 40.0, longitude: 116.5 }
        },
        { top: 10, right: 20, bottom: 30, left: 40 }
      )

      expect(boundsConstructorSpy).toHaveBeenCalledWith([116.3, 39.8], [116.5, 40.0])
      expect(setBoundsSpy).toHaveBeenCalledWith(
        { southWest: [116.3, 39.8], northEast: [116.5, 40.0] },
        true,
        [10, 30, 40, 20]
      )
      expect(polygonConstructorSpy).not.toHaveBeenCalled()
      expect(setFitViewSpy).not.toHaveBeenCalled()

      const sdkWithoutSetBounds: AmapSdk = {
        ...sdkWithBounds,
        Map: vi.fn(function FakeMapFallback() {
          return createFakeAmap(false)
        }) as unknown as AmapSdk['Map']
      }
      const loaderFallback = new AmapMapLoader({ apiKey: 'amap-key', coordinateSystem: 'gcj02' })
      vi.spyOn(loaderFallback, 'load').mockResolvedValue(sdkWithoutSetBounds)

      const viewFallback = new AmapMapView(
        loaderFallback,
        createFakeElement('div') as unknown as HTMLElement,
        { showMainMarker: false }
      )
      await viewFallback.render()
      viewFallback.fitBounds(
        {
          southwest: { latitude: 39.8, longitude: 116.3 },
          northeast: { latitude: 40.0, longitude: 116.5 }
        },
        { top: 5, right: 6, bottom: 7, left: 8 }
      )

      expect(polygonConstructorSpy).toHaveBeenCalledTimes(1)
      expect(setFitViewSpy).toHaveBeenCalledWith(
        [expect.objectContaining({ setMap: polygonSetMapSpy })],
        true,
        [5, 7, 8, 6]
      )
      expect(polygonSetMapSpy).toHaveBeenCalledWith(null)
    })

    it('attaches sdk.Label via marker.setLabel in BaiduMapMarker when options.label is filled', async () => {
      const setLabelSpy = vi.fn()
      const labelConstructorSpy = vi.fn(function FakeBaiduLabel(text: string) {
        return { text }
      })

      const createFakeBaiduMarker = (): BaiduMarkerInstance => ({
        setPosition: vi.fn(),
        getPosition: () => ({ lat: 39.9, lng: 116.4 }),
        enableDragging: vi.fn(),
        disableDragging: vi.fn(),
        setLabel: setLabelSpy,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn()
      })

      const fakeSdk: BaiduMapsSdk = {
        Map: vi.fn() as unknown as BaiduMapsSdk['Map'],
        Point: vi.fn(function FakePoint(longitude: number, latitude: number) {
          return { lng: longitude, lat: latitude }
        }) as unknown as BaiduMapsSdk['Point'],
        Marker: vi.fn(function FakeMarker() {
          return createFakeBaiduMarker()
        }) as unknown as BaiduMapsSdk['Marker'],
        InfoWindow: vi.fn() as unknown as BaiduMapsSdk['InfoWindow'],
        Polyline: vi.fn() as unknown as BaiduMapsSdk['Polyline'],
        Polygon: vi.fn() as unknown as BaiduMapsSdk['Polygon'],
        Circle: vi.fn() as unknown as BaiduMapsSdk['Circle'],
        Label: labelConstructorSpy as unknown as BaiduMapsSdk['Label']
      }

      const fakeMap = {
        addOverlay: vi.fn(),
        removeOverlay: vi.fn(),
        openInfoWindow: vi.fn(),
        closeInfoWindow: vi.fn()
      } as unknown as BaiduMapInstance

      const loader = new BaiduMapLoader({ apiKey: 'baidu-key', coordinateSystem: 'bd09' })

      const labeledMarker = new BaiduMapMarker(
        loader,
        fakeSdk,
        'bd-label',
        fakeMap,
        { latitude: 39.9, longitude: 116.4 },
        { label: '  Gate A  ' }
      )
      await labeledMarker.create()

      expect(labelConstructorSpy).toHaveBeenCalledWith('Gate A')
      expect(setLabelSpy).toHaveBeenCalledWith({ text: 'Gate A' })

      labelConstructorSpy.mockClear()
      setLabelSpy.mockClear()

      const blankLabelMarker = new BaiduMapMarker(
        loader,
        fakeSdk,
        'bd-blank',
        fakeMap,
        { latitude: 39.9, longitude: 116.4 },
        { label: '   ' }
      )
      await blankLabelMarker.create()

      expect(labelConstructorSpy).not.toHaveBeenCalled()
      expect(setLabelSpy).not.toHaveBeenCalled()
    })
  })
})
