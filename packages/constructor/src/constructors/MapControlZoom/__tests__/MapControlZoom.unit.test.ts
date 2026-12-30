// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MapContextInclude } from '../../../classes/Map/MapContextInclude'
import type { MapContext } from '../../../types/mapTypes'
import { MapControlZoom } from '../MapControlZoom'
import type { MapControlZoomPropsBasic } from '../props'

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
    getCenter: () => ({ latitude: 10, longitude: 106 }),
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

describe('MapControlZoom (Unit)', () => {
  it('resolves ARIA, levelBinds, step guards, and minZoom/maxZoom boundaries including zero', () => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<MapControlZoomPropsBasic>({
      zoom: 0,
      minZoom: 0,
      maxZoom: 20,
      step: 0
    })
    const emits = vi.fn()

    const zoomControl = scope.run(() => new MapControlZoom(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControlZoom'),
      undefined,
      undefined,
      emits
    ))!

    expect(zoomControl.hasInstance('context')).toBe(true)
    expect(zoomControl.hasInstance('text')).toBe(false)

    expect(zoomControl.zoom).toBe(0)
    expect(zoomControl.step).toBe(1)
    expect(zoomControl.isZoomOutDisabled()).toBe(true)
    expect(zoomControl.isZoomInDisabled()).toBe(false)

    expect(zoomControl.aria).toEqual({
      'role': 'group',
      'aria-label': 'Map controls'
    })
    expect(zoomControl.levelBinds).toEqual({
      'aria-live': 'polite',
      'aria-atomic': 'true'
    })

    zoomControl.onZoomOut()
    expect(emits).not.toHaveBeenCalled()

    props.step = -5
    expect(zoomControl.step).toBe(1)

    props.step = Number.NaN
    expect(zoomControl.step).toBe(1)

    props.step = 2.5
    expect(zoomControl.step).toBe(2.5)

    props.zoom = 19
    zoomControl.onZoomIn()
    expect(emits).toHaveBeenCalledWith('zoomIn', 20)

    props.zoom = 20
    expect(zoomControl.isZoomInDisabled()).toBe(true)
    zoomControl.onZoomIn()
    expect(emits).toHaveBeenCalledTimes(1)

    props.disabled = true
    expect(zoomControl.isDisabled()).toBe(true)
    expect(zoomControl.isZoomInDisabled()).toBe(true)
    expect(zoomControl.isZoomOutDisabled()).toBe(true)
    expect(zoomControl.aria['aria-disabled']).toBe('true')
  })

  it('supports dependency injection for context override and clamps zoomOut against minZoom', () => {
    const scope = effectScope()
    scopes.push(scope)

    const zoomOutSpy = vi.fn()
    const mockContext = createMockContext({
      getZoom: () => 2,
      getMinZoom: () => 1,
      zoomOut: zoomOutSpy
    })

    class InjectedMapContext extends MapContextInclude {
      constructor(propsGetter: () => Readonly<MapControlZoomPropsBasic>) {
        super(propsGetter, { contextOverride: mockContext })
      }
    }

    const props = reactive<MapControlZoomPropsBasic>({ step: 3 })
    const emits = vi.fn()

    const zoomControl = scope.run(() => new MapControlZoom(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControlZoom'),
      undefined,
      undefined,
      emits,
      { context: InjectedMapContext }
    ))!

    zoomControl.expose.zoomOut()

    expect(zoomOutSpy).toHaveBeenCalledWith(3)
    expect(emits).toHaveBeenCalledWith('zoomOut', 1)
  })
})
