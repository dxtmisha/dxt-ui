// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { reactive } from 'vue'
import { ErrorCenter } from '@dxtmisha/functional'
import { PlaceAbstract, type MapPlaceData } from '@dxtmisha/maps'

import { MapContextInclude } from '../../../classes/Map/MapContextInclude'
import type { MapContext, MapGeolocationContract, MapGeolocationEvent } from '../../../types/mapTypes'
import { MapControlGeolocationAction } from '../MapControlGeolocationAction'
import type { MapControlGeolocationPropsBasic } from '../props'

class TestPlace extends PlaceAbstract<MapPlaceData> {
  protected readId(): string { return this.item?.id ?? '' }
  protected readName(): string { return this.item?.name ?? '' }
  protected readFormattedAddress(): string { return this.item?.formattedAddress ?? '' }
  protected readCountry(): string { return this.item?.country ?? '' }
  protected readCountryCode(): string { return this.item?.countryCode ?? '' }
  protected readRegion(): string { return this.item?.region ?? '' }
  protected readCity(): string { return this.item?.city ?? '' }
  protected readCoordinates() { return this.item?.coordinates }
}

function createDeferred<Value>() {
  let resolve!: (value: Value) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<Value>((resolvePromise, rejectPromise) => {
    resolve = resolvePromise
    reject = rejectPromise
  })

  return { promise, resolve, reject }
}

function createMockContext(overrides: Partial<MapContext> = {}): MapContext {
  return {
    isReady: () => true,
    isDisabled: () => false,
    isFullscreen: () => false,
    isLocating: () => false,
    hasMarkers: () => false,
    getCenter: () => undefined,
    getZoom: () => 12,
    getMinZoom: () => 0,
    getMaxZoom: () => 20,
    getMapType: () => 'roadmap',
    getBounds: () => undefined,
    getProvider: () => undefined,
    getProviderCountryCode: () => undefined,
    getMapView: () => undefined,
    zoomIn: vi.fn(),
    zoomOut: vi.fn(),
    setZoom: vi.fn(),
    setCenter: vi.fn(),
    setMapType: vi.fn(),
    flyTo: vi.fn(),
    panTo: vi.fn(),
    fitBounds: vi.fn(),
    fitMarkers: vi.fn(),
    toggleFullscreen: vi.fn(async () => {}),
    locateUser: vi.fn(async () => undefined),
    registerMarker: vi.fn(),
    unregisterMarker: vi.fn(),
    registerOverlay: vi.fn(),
    unregisterOverlay: vi.fn(),
    ...overrides
  }
}

afterEach(() => {
  ErrorCenter.setIsConsole(true)
  ErrorCenter.reset()
})

describe('MapControlGeolocationAction', () => {
  it('delegates to MapContext.locateUser when inside Map without explicit geolocation', async () => {
    const payload: MapGeolocationEvent = {
      coordinates: { latitude: 10.77, longitude: 106.7 }
    }
    const locateUserSpy = vi.fn(async () => payload)
    const mockContext = createMockContext({ locateUser: locateUserSpy })
    const props = reactive<MapControlGeolocationPropsBasic>({
      resolvePlace: true,
      flyTo: false,
      zoom: 15,
      geolocationOptions: { enableHighAccuracy: true }
    })
    const contextInclude = new MapContextInclude(
      () => ({
        disabled: props.disabled,
        provider: props.provider,
        providerCountryCode: props.providerCountryCode
      }),
      { contextOverride: mockContext }
    )
    const emits = vi.fn()
    const action = new MapControlGeolocationAction(props, () => contextInclude, emits)

    const result = await action.locate()

    expect(locateUserSpy).toHaveBeenCalledWith(
      { enableHighAccuracy: true },
      true,
      false,
      15
    )
    expect(result).toEqual(payload)
    expect(emits).toHaveBeenCalledWith('locate', payload)
    expect(action.loading.value).toBe(false)
  })

  it('prevents context.flyTo, emits, and secondary getCoordinates calls after unmount', async () => {
    const placeDeferred = createDeferred<PlaceAbstract<unknown> | undefined>()
    const getCoordinatesSpy = vi.fn(async () => ({ latitude: 10, longitude: 106 }))
    const geolocation: MapGeolocationContract = {
      getCoordinates: getCoordinatesSpy,
      getPlace: vi.fn(() => placeDeferred.promise)
    }

    const flyToSpy = vi.fn()
    const mockContext = createMockContext({ flyTo: flyToSpy })
    const props = reactive<MapControlGeolocationPropsBasic>({
      geolocation,
      resolvePlace: true,
      flyTo: true,
      zoom: 16
    })
    const contextInclude = new MapContextInclude(
      () => ({
        disabled: props.disabled,
        provider: props.provider,
        providerCountryCode: props.providerCountryCode
      }),
      { contextOverride: mockContext }
    )
    const emits = vi.fn()
    const action = new MapControlGeolocationAction(props, () => contextInclude, emits)

    action.onMounted()
    const pending = action.locate()
    expect(action.loading.value).toBe(true)

    action.onUnmounted()
    expect(action.loading.value).toBe(false)

    placeDeferred.resolve(undefined)
    const result = await pending

    expect(result).toBeUndefined()
    expect(getCoordinatesSpy).not.toHaveBeenCalled()
    expect(flyToSpy).not.toHaveBeenCalled()
    expect(emits).not.toHaveBeenCalled()
  })

  it('prevents context.flyTo when standalone getCoordinates resolves after unmount', async () => {
    const coordinatesDeferred = createDeferred<{ latitude: number, longitude: number } | undefined>()
    const geolocation: MapGeolocationContract = {
      getCoordinates: vi.fn(() => coordinatesDeferred.promise),
      getPlace: vi.fn(async () => undefined)
    }
    const flyToSpy = vi.fn()
    const mockContext = createMockContext({ flyTo: flyToSpy })
    const props = reactive<MapControlGeolocationPropsBasic>({
      geolocation,
      flyTo: true,
      zoom: 14
    })
    const contextInclude = new MapContextInclude(
      () => ({
        disabled: props.disabled,
        provider: props.provider,
        providerCountryCode: props.providerCountryCode
      }),
      { contextOverride: mockContext }
    )
    const emits = vi.fn()
    const action = new MapControlGeolocationAction(props, () => contextInclude, emits)

    action.onMounted()
    const pending = action.locate()
    action.onUnmounted()

    coordinatesDeferred.resolve({ latitude: 21.02, longitude: 105.85 })
    const result = await pending

    expect(result).toBeUndefined()
    expect(flyToSpy).not.toHaveBeenCalled()
    expect(emits).not.toHaveBeenCalled()
  })

  it('ignores locate() calls after unmount without locking loading state', async () => {
    const geolocation: MapGeolocationContract = {
      getCoordinates: vi.fn(async () => ({ latitude: 10, longitude: 106 })),
      getPlace: vi.fn(async () => undefined)
    }
    const props = reactive<MapControlGeolocationPropsBasic>({ geolocation })
    const contextInclude = new MapContextInclude(() => ({
      disabled: props.disabled,
      provider: props.provider,
      providerCountryCode: props.providerCountryCode
    }))
    const action = new MapControlGeolocationAction(props, () => contextInclude)

    action.onMounted()
    action.onUnmounted()

    const result = await action.locate()

    expect(result).toBeUndefined()
    expect(action.loading.value).toBe(false)
    expect(geolocation.getCoordinates).not.toHaveBeenCalled()
  })

  it('ignores stale completion from a previous mount after unmount and remount', async () => {
    const firstRequest = createDeferred<{ latitude: number, longitude: number } | undefined>()
    const secondRequest = createDeferred<{ latitude: number, longitude: number } | undefined>()
    let callCount = 0

    const geolocation: MapGeolocationContract = {
      getCoordinates: vi.fn(() => {
        callCount += 1
        return callCount === 1 ? firstRequest.promise : secondRequest.promise
      }),
      getPlace: vi.fn(async () => undefined)
    }

    const props = reactive<MapControlGeolocationPropsBasic>({ geolocation })
    const contextInclude = new MapContextInclude(() => ({
      disabled: props.disabled,
      provider: props.provider,
      providerCountryCode: props.providerCountryCode
    }))
    const emits = vi.fn()
    const action = new MapControlGeolocationAction(props, () => contextInclude, emits)

    action.onMounted()
    const pendingFirst = action.locate()
    action.onUnmounted()

    action.onMounted()
    const pendingSecond = action.locate()
    expect(action.loading.value).toBe(true)

    firstRequest.resolve({ latitude: 1, longitude: 1 })
    expect(await pendingFirst).toBeUndefined()
    expect(action.loading.value).toBe(true)
    expect(emits).not.toHaveBeenCalled()

    secondRequest.resolve({ latitude: 2, longitude: 2 })
    expect(await pendingSecond).toEqual({ coordinates: { latitude: 2, longitude: 2 } })
    expect(action.loading.value).toBe(false)
    expect(emits).toHaveBeenCalledTimes(1)
    expect(emits).toHaveBeenCalledWith('locate', { coordinates: { latitude: 2, longitude: 2 } })
  })

  it('does not call getCoordinates twice when place lacks coordinates and fallback returns undefined', async () => {
    const placeWithoutCoordinates = new TestPlace({
      id: 'place-1',
      name: 'No coordinates',
      formattedAddress: 'Address',
      country: 'VN',
      countryCode: 'VN',
      region: '',
      city: '',
      district: '',
      street: '',
      houseNumber: '',
      postalCode: '',
      types: []
    })
    const getCoordinatesSpy = vi.fn(async () => undefined)
    const geolocation: MapGeolocationContract = {
      getCoordinates: getCoordinatesSpy,
      getPlace: vi.fn(async () => placeWithoutCoordinates)
    }
    const props = reactive<MapControlGeolocationPropsBasic>({
      geolocation,
      resolvePlace: true
    })
    const contextInclude = new MapContextInclude(() => ({
      disabled: props.disabled,
      provider: props.provider,
      providerCountryCode: props.providerCountryCode
    }))
    const action = new MapControlGeolocationAction(props, () => contextInclude)

    const result = await action.locate()

    expect(result).toBeUndefined()
    expect(getCoordinatesSpy).toHaveBeenCalledTimes(1)
  })

  it('reports errors via ErrorCenter and emits error payload when geolocation rejects', async () => {
    ErrorCenter.setIsConsole(false)
    const errorCallback = vi.fn()
    ErrorCenter.addCallback(errorCallback)

    const failure = new Error('Permission denied')
    const geolocation: MapGeolocationContract = {
      getCoordinates: vi.fn(async () => {
        throw failure
      }),
      getPlace: vi.fn(async () => undefined)
    }
    const props = reactive<MapControlGeolocationPropsBasic>({ geolocation })
    const contextInclude = new MapContextInclude(() => ({
      disabled: props.disabled,
      provider: props.provider,
      providerCountryCode: props.providerCountryCode
    }))
    const emits = vi.fn()
    const action = new MapControlGeolocationAction(props, () => contextInclude, emits)

    const result = await action.locate()

    expect(result).toBeUndefined()
    expect(action.loading.value).toBe(false)
    expect(errorCallback).toHaveBeenCalledWith(expect.objectContaining({
      group: 'maps',
      code: 'mapControlGeolocation',
      details: failure
    }))
    expect(emits).toHaveBeenCalledWith('error', {
      message: 'Permission denied',
      error: failure
    })
  })
})
