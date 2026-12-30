// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MapContextInclude } from '../../../classes/Map/MapContextInclude'
import { TextInclude } from '../../../classes/TextInclude'
import type { MapContext } from '../../../types/mapTypes'

import { MapControlScale } from '../MapControlScale'
import type { MapControlScalePropsBasic } from '../props'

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
    getCenter: () => ({ latitude: 16.0544, longitude: 108.2022 }),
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

describe('MapControlScale (Unit)', () => {
  it('computes geodesic scale, exposes ARIA live-status bindings and CSS width token, and lazily instantiates text', () => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<MapControlScalePropsBasic>({
      latitude: 0,
      zoom: 12,
      maxWidth: 100,
      unit: 'metric'
    })

    const control = scope.run(() => new MapControlScale(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControlScale')
    ))!

    expect(control.hasInstance('context')).toBe(true)
    expect(control.hasInstance('text')).toBe(false)

    const metricScale = control.expose.getScale()
    expect(metricScale.meters).toBeGreaterThan(0)
    expect(metricScale.widthPixels).toBeGreaterThan(0)
    expect(metricScale.widthPixels).toBeLessThanOrEqual(100)
    expect(metricScale.label).toContain('km')

    expect(control.styles).toEqual({
      '--d1-mapControlScale-sys-scale-width': `${metricScale.widthPixels}px`
    })

    expect(control.aria).toEqual({
      'role': 'status',
      'aria-live': 'polite',
      'aria-atomic': 'true',
      'aria-label': 'Map scale'
    })
    expect(control.binds).toEqual(control.aria)
    expect(control.hasInstance('text')).toBe(true)

    // Zooming in reduces represented ground distance; switching unit to imperial updates label
    props.zoom = 16
    const zoomedScale = control.expose.getScale()
    expect(zoomedScale.meters).toBeLessThan(metricScale.meters)

    props.unit = 'imperial'
    const imperialScale = control.expose.getScale()
    expect(imperialScale.label).toMatch(/ft|mi/)
  })

  it('reads latitude and zoom from injected MapContext with explicit prop precedence and DI overrides', () => {
    const scope = effectScope()
    scopes.push(scope)

    const zoomState = ref(10)
    const mockContext = createMockContext({
      getCenter: () => ({ latitude: 60, longitude: 30 }),
      getZoom: () => zoomState.value
    })

    class InjectedContext extends MapContextInclude {
      constructor(propsGetter: () => Readonly<MapControlScalePropsBasic>) {
        super(propsGetter, { contextOverride: mockContext })
      }
    }

    class CustomText extends TextInclude {}

    const props = reactive<MapControlScalePropsBasic>({
      textMapScale: 'Distance scale'
    })

    const control = scope.run(() => new MapControlScale(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControlScale'),
      undefined,
      undefined,
      undefined,
      {
        context: InjectedContext,
        text: CustomText
      }
    ))!

    expect(control.i('context')).toBeInstanceOf(InjectedContext)
    expect(control.aria['aria-label']).toBe('Distance scale')
    expect(control.i('text')).toBeInstanceOf(CustomText)

    const scaleAtZoom10 = control.expose.getScale()

    zoomState.value = 14
    const scaleAtZoom14 = control.expose.getScale()
    expect(scaleAtZoom14.meters).toBeLessThan(scaleAtZoom10.meters)

    // Explicit prop overrides context zoom including 0 boundary
    props.zoom = 0
    const scaleAtZoom0 = control.expose.getScale()
    expect(scaleAtZoom0.meters).toBeGreaterThan(scaleAtZoom10.meters)
  })
})
