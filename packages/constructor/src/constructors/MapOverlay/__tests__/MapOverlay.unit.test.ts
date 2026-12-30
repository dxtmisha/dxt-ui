// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MapContextInclude } from '../../../classes/Map/MapContextInclude'
import type { MapContext, MapOverlayItem } from '../../../types/mapTypes'

import { MapOverlay } from '../MapOverlay'
import { MapOverlayRegistration } from '../MapOverlayRegistration'
import type { MapOverlayPropsBasic } from '../props'

const scopes: Array<ReturnType<typeof effectScope>> = []

afterEach(() => {
  scopes.splice(0).reverse().forEach(scope => scope.stop())
})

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

describe('MapOverlay (Unit)', () => {
  it('supports polyline, polygon, and circle branches with style fallbacks and DI overrides in effectScope()', async () => {
    const scope = effectScope()
    scopes.push(scope)

    const overlays = new Map<string, MapOverlayItem>()
    const mockContext = createMockContext({
      registerOverlay: vi.fn((item: MapOverlayItem) => {
        overlays.set(item.id, item)
      }),
      unregisterOverlay: vi.fn((id: string) => {
        overlays.delete(id)
      })
    })

    class InjectedContext extends MapContextInclude {
      constructor(propsGetter: () => Readonly<Record<string, never>>) {
        super(propsGetter, { contextOverride: mockContext })
      }
    }

    class CustomRegistration extends MapOverlayRegistration {}

    const props = reactive<MapOverlayPropsBasic>({
      id: 'route-1',
      type: 'polyline',
      points: [
        { latitude: 16.05, longitude: 108.2 },
        { latitude: 16.08, longitude: 108.24 }
      ],
      strokeColor: '#2563eb',
      strokeWeight: 4,
      strokeOpacity: 0.9,
      dashed: true
    })

    const overlay = scope.run(() => new MapOverlay(
      props,
      ref<HTMLElement | undefined>(),
      new DesignName('d1.mapOverlay'),
      undefined,
      undefined,
      undefined,
      {
        context: InjectedContext,
        registration: CustomRegistration
      }
    ))!

    expect(overlay.hasInstance('context')).toBe(true)
    expect(overlay.hasInstance('registration')).toBe(true)
    expect(overlay.i('context')).toBeInstanceOf(InjectedContext)
    expect(overlay.i('registration')).toBeInstanceOf(CustomRegistration)
    expect(overlay.expose.getId()).toBe('route-1')

    overlay.i('registration').onMounted()
    expect(overlays.get('route-1')).toEqual({
      type: 'polyline',
      id: 'route-1',
      points: [
        { latitude: 16.05, longitude: 108.2 },
        { latitude: 16.08, longitude: 108.24 }
      ],
      color: '#2563eb',
      weight: 4,
      opacity: 0.9,
      dashed: true
    })

    // Switch to polygon with 3 vertices and color/weight/opacity fallback to stroke*
    props.type = 'polygon'
    props.strokeColor = undefined
    props.strokeWeight = undefined
    props.strokeOpacity = undefined
    props.color = '#16a34a'
    props.weight = 2
    props.opacity = 0.8
    props.fillColor = '#bbf7d0'
    props.fillOpacity = 0.35
    props.points = [
      { latitude: 16.05, longitude: 108.2 },
      { latitude: 16.08, longitude: 108.24 },
      { latitude: 16.04, longitude: 108.26 }
    ]
    await nextTick()

    expect(overlays.get('route-1')).toEqual({
      type: 'polygon',
      id: 'route-1',
      points: props.points,
      strokeColor: '#16a34a',
      strokeWeight: 2,
      strokeOpacity: 0.8,
      fillColor: '#bbf7d0',
      fillOpacity: 0.35
    })

    // Switch to circle
    props.type = 'circle'
    props.center = { latitude: 16.06, longitude: 108.22 }
    props.radius = 750
    await nextTick()

    expect(overlays.get('route-1')).toEqual({
      type: 'circle',
      id: 'route-1',
      center: { latitude: 16.06, longitude: 108.22 },
      radius: 750,
      strokeColor: '#16a34a',
      strokeWeight: 2,
      strokeOpacity: 0.8,
      fillColor: '#bbf7d0',
      fillOpacity: 0.35
    })

    overlay.i('registration').onUnmounted()
    expect(mockContext.unregisterOverlay).toHaveBeenCalledWith('route-1')
    expect(overlays.size).toBe(0)
  })

  it('guards against invalid geometry across polyline, polygon, and circle and uses fallback ID when id is empty', () => {
    const scope = effectScope()
    scopes.push(scope)

    const mockContext = createMockContext()

    class InjectedContext extends MapContextInclude {
      constructor(propsGetter: () => Readonly<Record<string, never>>) {
        super(propsGetter, { contextOverride: mockContext })
      }
    }

    const props = reactive<MapOverlayPropsBasic>({
      id: '',
      type: 'polyline',
      points: [{ latitude: 16.05, longitude: 108.2 }]
    })

    const overlay = scope.run(() => new MapOverlay(
      props,
      ref<HTMLElement | undefined>(),
      new DesignName('d1.mapOverlay'),
      undefined,
      undefined,
      undefined,
      { context: InjectedContext }
    ))!

    const registration = overlay.i('registration')
    expect(overlay.expose.getId()).toMatch(/^map-overlay-/)

    // Polyline with < 2 points -> rejected
    registration.sync()
    expect(mockContext.registerOverlay).not.toHaveBeenCalled()

    // Polyline with NaN coordinate -> rejected
    props.points = [
      { latitude: 16.05, longitude: 108.2 },
      { latitude: Number.NaN, longitude: 108.25 }
    ]
    registration.sync()
    expect(mockContext.registerOverlay).not.toHaveBeenCalled()

    // Polygon with only 2 valid points -> rejected
    props.type = 'polygon'
    props.points = [
      { latitude: 16.05, longitude: 108.2 },
      { latitude: 16.08, longitude: 108.24 }
    ]
    registration.sync()
    expect(mockContext.registerOverlay).not.toHaveBeenCalled()

    // Circle with radius <= 0, NaN, Infinity, or invalid center -> rejected
    props.type = 'circle'
    props.center = { latitude: 16.05, longitude: 108.2 }
    props.radius = 0
    registration.sync()
    props.radius = -100
    registration.sync()
    props.radius = Number.NaN
    registration.sync()
    props.radius = Number.POSITIVE_INFINITY
    registration.sync()
    props.radius = 300
    props.center = { latitude: Number.POSITIVE_INFINITY, longitude: 108.2 }
    registration.sync()
    expect(mockContext.registerOverlay).not.toHaveBeenCalled()

    // Valid circle registers, then invalid radius unregisters it
    props.center = { latitude: 16.05, longitude: 108.2 }
    props.radius = 300
    registration.sync()
    expect(mockContext.registerOverlay).toHaveBeenCalledTimes(1)

    props.radius = 0
    registration.sync()
    expect(mockContext.unregisterOverlay).toHaveBeenCalledWith(overlay.expose.getId())
  })
})
