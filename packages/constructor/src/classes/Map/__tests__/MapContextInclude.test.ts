// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { createApp, defineComponent, effectScope, h, provide, reactive } from 'vue'
import type { MapBounds, MapCoordinates, MapViewAny } from '@dxtmisha/maps'

import {
  MAP_CONTEXT_KEY,
  type MapContext,
  type MapGeolocationEvent,
  type MapMarkerItem,
  type MapOverlayItem
} from '../../../types/mapTypes'
import { MapContextInclude, type MapContextProps } from '../MapContextInclude'

const cleanups: Array<() => void> = []
let warnings: unknown[][] = []
let errors: unknown[][] = []

beforeEach(() => {
  warnings = []
  errors = []
  vi.spyOn(console, 'warn').mockImplementation((...values: unknown[]) => {
    warnings.push(values)
  })
  vi.spyOn(console, 'error').mockImplementation((...values: unknown[]) => {
    errors.push(values)
  })
})

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
  try {
    expect(warnings, 'Unexpected framework or infrastructure warnings').toEqual([])
    expect(errors, 'Unexpected framework or infrastructure errors').toEqual([])
  } finally {
    vi.restoreAllMocks()
  }
})

function createMockContext(overrides: Partial<MapContext> = {}): MapContext {
  return {
    isReady: () => true,
    isDisabled: () => false,
    isFullscreen: () => false,
    isLocating: () => false,
    hasMarkers: () => true,
    getCenter: () => ({ latitude: 16.0544, longitude: 108.2022 }),
    getZoom: () => 14,
    getMinZoom: () => 2,
    getMaxZoom: () => 18,
    getMapType: () => 'satellite',
    getBounds: () => ({
      northeast: { latitude: 16.2, longitude: 108.4 },
      southwest: { latitude: 15.9, longitude: 108.0 }
    }),
    getProvider: () => 'openStreetMap',
    getProviderCountryCode: () => 'VN',
    getMapView: () => ({ id: 'stub-view' } as unknown as MapViewAny),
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
    locateUser: vi.fn(async (): Promise<MapGeolocationEvent | undefined> => ({
      coordinates: { latitude: 16.05, longitude: 108.2 }
    })),
    registerMarker: vi.fn(),
    unregisterMarker: vi.fn(),
    registerOverlay: vi.fn(),
    unregisterOverlay: vi.fn(),
    ...overrides
  }
}

describe('MapContextInclude', () => {
  it('returns sensible defaults and safely no-ops all actions when no ancestor context exists', async () => {
    const props = reactive<MapContextProps>({})
    const resolver = new MapContextInclude(() => props)

    expect(resolver.hasContext()).toBe(false)
    expect(resolver.isDisabled()).toBe(false)
    expect(resolver.isFullscreen()).toBe(false)
    expect(resolver.isLocating()).toBe(false)
    expect(resolver.isReady()).toBe(false)
    expect(resolver.hasMarkers()).toBe(false)
    expect(resolver.getBounds()).toBeUndefined()
    expect(resolver.getCenter()).toBeUndefined()
    expect(resolver.getLatitude()).toBe(0)
    expect(resolver.getMapType()).toBe('roadmap')
    expect(resolver.getMapView()).toBeUndefined()
    expect(resolver.getMinZoom()).toBe(0)
    expect(resolver.getMaxZoom()).toBe(20)
    expect(resolver.getProvider()).toBeUndefined()
    expect(resolver.getProviderCountryCode()).toBeUndefined()
    expect(resolver.getZoom()).toBe(12)

    const coordinates: MapCoordinates = { latitude: 10, longitude: 106 }
    resolver.zoomIn(2)
    resolver.zoomOut(1)
    resolver.setZoom(15)
    resolver.setCenter(coordinates)
    resolver.setMapType('hybrid')
    resolver.flyTo(coordinates, 14)
    resolver.panTo(coordinates)
    resolver.fitBounds([coordinates], 16)
    resolver.fitMarkers(20)
    resolver.registerMarker('marker-1', { id: 'marker-1', coordinates })
    resolver.unregisterMarker()
    resolver.registerOverlay({
      type: 'circle',
      id: 'overlay-1',
      center: coordinates,
      radius: 100
    })
    resolver.unregisterOverlay()
    await expect(resolver.toggleFullscreen()).resolves.toBeUndefined()
    await expect(resolver.locateUser()).resolves.toBeUndefined()
  })

  it('enforces explicit prop precedence over injected context and respects 0, NaN, and Infinity boundaries', () => {
    const mockContext = createMockContext({
      isDisabled: () => true,
      getCenter: () => ({ latitude: 21.0285, longitude: 105.8542 }),
      getZoom: () => 14,
      getMinZoom: () => 3,
      getMaxZoom: () => 19,
      getMapType: () => 'satellite',
      getProvider: () => 'google',
      getProviderCountryCode: () => 'US'
    })

    const props = reactive<MapContextProps>({})
    const resolver = new MapContextInclude(() => props, { contextOverride: mockContext })

    // Fallback to context when props are omitted
    expect(resolver.hasContext()).toBe(true)
    expect(resolver.isDisabled()).toBe(true)
    expect(resolver.getLatitude()).toBe(21.0285)
    expect(resolver.getZoom()).toBe(14)
    expect(resolver.getMinZoom()).toBe(3)
    expect(resolver.getMaxZoom()).toBe(19)
    expect(resolver.getMapType()).toBe('satellite')
    expect(resolver.getProvider()).toBe('google')
    expect(resolver.getProviderCountryCode()).toBe('US')

    // Explicit false and 0 values must override context
    props.disabled = false
    props.latitude = 0
    props.zoom = 0
    props.minZoom = 0
    props.maxZoom = 0
    props.mapType = 'terrain'
    props.provider = 'mapbox'
    props.providerCountryCode = 'VN'

    expect(resolver.isDisabled()).toBe(false)
    expect(resolver.getLatitude()).toBe(0)
    expect(resolver.getZoom()).toBe(0)
    expect(resolver.getMinZoom()).toBe(0)
    expect(resolver.getMaxZoom()).toBe(0)
    expect(resolver.getMapType()).toBe('terrain')
    expect(resolver.getProvider()).toBe('mapbox')
    expect(resolver.getProviderCountryCode()).toBe('VN')

    // Non-finite numeric props (NaN, Infinity, -Infinity) must fall back to context
    props.latitude = Number.NaN
    props.zoom = Number.POSITIVE_INFINITY
    props.minZoom = Number.NEGATIVE_INFINITY
    props.maxZoom = Number.NaN

    expect(resolver.getLatitude()).toBe(21.0285)
    expect(resolver.getZoom()).toBe(14)
    expect(resolver.getMinZoom()).toBe(3)
    expect(resolver.getMaxZoom()).toBe(19)
  })

  it('delegates all state queries and imperative actions to injected context', async () => {
    const mockContext = createMockContext({
      isFullscreen: () => true,
      isLocating: () => true
    })
    const resolver = new MapContextInclude(() => ({}), { contextOverride: mockContext })

    const target: MapCoordinates = { latitude: 16.07, longitude: 108.22 }
    const bounds: MapBounds = {
      northeast: { latitude: 16.3, longitude: 108.5 },
      southwest: { latitude: 15.8, longitude: 108.0 }
    }

    expect(resolver.isReady()).toBe(true)
    expect(resolver.isFullscreen()).toBe(true)
    expect(resolver.isLocating()).toBe(true)
    expect(resolver.hasMarkers()).toBe(true)
    expect(resolver.getCenter()).toEqual({ latitude: 16.0544, longitude: 108.2022 })
    expect(resolver.getBounds()).toEqual({
      northeast: { latitude: 16.2, longitude: 108.4 },
      southwest: { latitude: 15.9, longitude: 108.0 }
    })
    expect(resolver.getMapView()).toBeDefined()

    resolver.zoomIn(2)
    resolver.zoomOut(1)
    resolver.setZoom(15)
    resolver.setCenter(target)
    resolver.setMapType('hybrid')
    resolver.flyTo(target, 16)
    resolver.panTo(target)
    resolver.fitBounds(bounds, 24)
    resolver.fitMarkers(32)
    await resolver.toggleFullscreen()
    const located = await resolver.locateUser({ force: true }, true, false, 15)

    expect(mockContext.zoomIn).toHaveBeenCalledWith(2)
    expect(mockContext.zoomOut).toHaveBeenCalledWith(1)
    expect(mockContext.setZoom).toHaveBeenCalledWith(15)
    expect(mockContext.setCenter).toHaveBeenCalledWith(target)
    expect(mockContext.setMapType).toHaveBeenCalledWith('hybrid')
    expect(mockContext.flyTo).toHaveBeenCalledWith(target, 16)
    expect(mockContext.panTo).toHaveBeenCalledWith(target)
    expect(mockContext.fitBounds).toHaveBeenCalledWith(bounds, 24)
    expect(mockContext.fitMarkers).toHaveBeenCalledWith(32)
    expect(mockContext.toggleFullscreen).toHaveBeenCalledTimes(1)
    expect(mockContext.locateUser).toHaveBeenCalledWith({ force: true }, true, false, 15)
    expect(located).toEqual({ coordinates: { latitude: 16.05, longitude: 108.2 } })
  })

  it('auto-unregisters markers and overlays via captured scope when registered asynchronously outside setup()', async () => {
    const mockContext = createMockContext()
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const resolver = scope.run(() => new MapContextInclude(() => ({}), { contextOverride: mockContext }))!

    // Register from an async microtask outside synchronous scope.run() / setup()
    await Promise.resolve()

    const firstMarker: MapMarkerItem = {
      id: 'marker-a',
      coordinates: { latitude: 16.05, longitude: 108.2 }
    }
    const secondMarker: MapMarkerItem = {
      id: 'marker-b',
      coordinates: { latitude: 16.06, longitude: 108.21 }
    }
    const firstOverlay: MapOverlayItem = {
      type: 'circle',
      id: 'overlay-a',
      center: { latitude: 16.05, longitude: 108.2 },
      radius: 250
    }
    const secondOverlay: MapOverlayItem = {
      type: 'circle',
      id: 'overlay-b',
      center: { latitude: 16.06, longitude: 108.21 },
      radius: 400
    }

    resolver.registerMarker('marker-a', firstMarker)
    expect(mockContext.registerMarker).toHaveBeenCalledWith('marker-a', firstMarker)

    // Re-registering under a new ID must unregister the previous ID first
    resolver.registerMarker('marker-b', secondMarker)
    expect(mockContext.unregisterMarker).toHaveBeenCalledWith('marker-a')
    expect(mockContext.registerMarker).toHaveBeenCalledWith('marker-b', secondMarker)

    resolver.registerOverlay(firstOverlay)
    resolver.registerOverlay(secondOverlay)
    expect(mockContext.unregisterOverlay).toHaveBeenCalledWith('overlay-a')
    expect(mockContext.registerOverlay).toHaveBeenCalledWith(secondOverlay)

    // Stopping the captured scope triggers onScopeDispose cleanup for active IDs
    scope.stop()

    expect(mockContext.unregisterMarker).toHaveBeenCalledWith('marker-b')
    expect(mockContext.unregisterOverlay).toHaveBeenCalledWith('overlay-b')

    // Subsequent manual unregister calls are idempotent no-ops
    const markerUnregisterCalls = (mockContext.unregisterMarker as ReturnType<typeof vi.fn>).mock.calls.length
    const overlayUnregisterCalls = (mockContext.unregisterOverlay as ReturnType<typeof vi.fn>).mock.calls.length
    resolver.unregisterMarker()
    resolver.unregisterOverlay()
    expect(mockContext.unregisterMarker).toHaveBeenCalledTimes(markerUnregisterCalls)
    expect(mockContext.unregisterOverlay).toHaveBeenCalledTimes(overlayUnregisterCalls)
  })

  it('injects MAP_CONTEXT_KEY automatically when instantiated inside a Vue component setup()', () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const mockContext = createMockContext({
      getZoom: () => 17,
      getMapType: () => 'hybrid'
    })
    let injectedResolver: MapContextInclude | undefined

    const Child = defineComponent({
      setup() {
        injectedResolver = new MapContextInclude(() => ({}))
        return () => h('div', { class: 'child' })
      }
    })

    const app = createApp(defineComponent({
      setup() {
        provide(MAP_CONTEXT_KEY, mockContext)
        return () => h(Child)
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())

    expect(injectedResolver?.hasContext()).toBe(true)
    expect(injectedResolver?.getZoom()).toBe(17)
    expect(injectedResolver?.getMapType()).toBe('hybrid')
  })
})
