// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import type { MapCoordinates } from '@dxtmisha/maps'

import { MapContextInclude } from '../../../classes/Map/MapContextInclude'
import { ModelInclude } from '../../../classes/ModelInclude'
import type { MapContext, MapMarkerItem } from '../../../types/mapTypes'

import { MapMarker } from '../MapMarker'
import { MapMarkerRegistration } from '../MapMarkerRegistration'
import type { MapMarkerPropsBasic } from '../props'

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

describe('MapMarker (Unit)', () => {
  it('lazily defers ModelInclude instantiation until dragEnd fires and supports DI overrides in effectScope()', async () => {
    const scope = effectScope()
    scopes.push(scope)

    const registered = new Map<string, MapMarkerItem>()
    const mockContext = createMockContext({
      registerMarker: vi.fn((id: string, item: MapMarkerItem) => {
        registered.set(id, item)
      }),
      unregisterMarker: vi.fn((id: string) => {
        registered.delete(id)
      })
    })

    class InjectedContext extends MapContextInclude {
      constructor(propsGetter: () => Readonly<Record<string, never>>) {
        super(propsGetter, { contextOverride: mockContext })
      }
    }

    class CustomModel extends ModelInclude<MapCoordinates | undefined> {}
    class CustomRegistration extends MapMarkerRegistration {}

    const props = reactive<MapMarkerPropsBasic>({
      id: 'hq',
      coordinates: { latitude: 16.05, longitude: 108.2 },
      title: 'HQ',
      draggable: true
    })
    const emits = vi.fn()

    const marker = scope.run(() => new MapMarker(
      props,
      ref<HTMLElement | undefined>(),
      new DesignName('d1.mapMarker'),
      undefined,
      undefined,
      emits,
      {
        context: InjectedContext,
        model: CustomModel,
        registration: CustomRegistration
      }
    ))!

    // context and registration are eager; model remains lazy until dragEnd
    expect(marker.hasInstance('context')).toBe(true)
    expect(marker.hasInstance('registration')).toBe(true)
    expect(marker.hasInstance('model')).toBe(false)
    expect(marker.i('context')).toBeInstanceOf(InjectedContext)
    expect(marker.i('registration')).toBeInstanceOf(CustomRegistration)
    expect(marker.expose.getId()).toBe('hq')

    marker.i('registration').onMounted()
    expect(registered.get('hq')?.title).toBe('HQ')

    // Click does not allocate ModelInclude
    registered.get('hq')?.onClick?.()
    expect(marker.hasInstance('model')).toBe(false)
    expect(emits).toHaveBeenCalledWith('click', expect.objectContaining({
      id: 'hq',
      coordinates: { latitude: 16.05, longitude: 108.2 }
    }))

    // Drag end allocates ModelInclude lazily and emits update:coordinates + dragEnd
    const nextCoordinates: MapCoordinates = { latitude: 16.09, longitude: 108.24 }
    registered.get('hq')?.onDragEnd?.(nextCoordinates)

    expect(marker.hasInstance('model')).toBe(true)
    expect(marker.i('model')).toBeInstanceOf(CustomModel)
    expect(emits).toHaveBeenCalledWith('update:coordinates', nextCoordinates)
    expect(emits).toHaveBeenCalledWith('dragEnd', expect.objectContaining({
      id: 'hq',
      coordinates: nextCoordinates
    }))

    // Reactive prop change re-syncs marker; invalid coordinates unregister it
    props.coordinates = { latitude: Number.NaN, longitude: 108.2 }
    await nextTick()
    expect(mockContext.unregisterMarker).toHaveBeenCalledWith('hq')
    expect(registered.size).toBe(0)

    marker.i('registration').onUnmounted()
  })

  it('uses fallback ID when id prop is empty or omitted and reads modelCoordinates when coordinates is absent', () => {
    const scope = effectScope()
    scopes.push(scope)

    const mockContext = createMockContext()

    class InjectedContext extends MapContextInclude {
      constructor(propsGetter: () => Readonly<Record<string, never>>) {
        super(propsGetter, { contextOverride: mockContext })
      }
    }

    const props = reactive<MapMarkerPropsBasic>({
      id: '',
      modelCoordinates: { latitude: 21.0285, longitude: 105.8542 },
      label: 'A'
    })

    const marker = scope.run(() => new MapMarker(
      props,
      ref<HTMLElement | undefined>(),
      new DesignName('d1.mapMarker'),
      undefined,
      undefined,
      undefined,
      { context: InjectedContext }
    ))!

    const fallbackId = marker.expose.getId()
    expect(fallbackId).toMatch(/^map-marker-/)

    marker.i('registration').sync()
    expect(mockContext.registerMarker).toHaveBeenCalledWith(
      fallbackId,
      expect.objectContaining({
        id: fallbackId,
        coordinates: { latitude: 21.0285, longitude: 105.8542 },
        label: 'A'
      })
    )

    // Explicit non-empty id replaces the previous fallback registration
    props.id = 'custom-pin'
    expect(marker.expose.getId()).toBe('custom-pin')
    marker.i('registration').sync()
    expect(mockContext.unregisterMarker).toHaveBeenCalledWith(fallbackId)
    expect(mockContext.registerMarker).toHaveBeenCalledWith(
      'custom-pin',
      expect.objectContaining({ id: 'custom-pin' })
    )
  })
})
