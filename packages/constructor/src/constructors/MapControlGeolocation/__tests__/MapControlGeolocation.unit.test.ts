// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'

import { MapContextInclude } from '../../../classes/Map/MapContextInclude'
import type { MapContext } from '../../../types/mapTypes'
import { MapControlGeolocation } from '../MapControlGeolocation'
import type { MapControlGeolocationPropsBasic } from '../props'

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

describe('MapControlGeolocation (Unit)', () => {
  it('resolves loading state from both action and MapContext and exposes aria-busy when locating', () => {
    const scope = effectScope()
    scopes.push(scope)

    const locatingState = ref(false)
    const mockContext = createMockContext({
      isLocating: () => locatingState.value
    })

    class InjectedMapContext extends MapContextInclude {
      constructor(propsGetter: () => Readonly<MapControlGeolocationPropsBasic>) {
        super(
          () => ({
            disabled: propsGetter().disabled,
            provider: propsGetter().provider,
            providerCountryCode: propsGetter().providerCountryCode
          }),
          { contextOverride: mockContext }
        )
      }
    }

    const props = reactive<MapControlGeolocationPropsBasic>({
      iconGeolocation: 'my_location'
    })

    const control = scope.run(() => new MapControlGeolocation(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControlGeolocation'),
      undefined,
      undefined,
      undefined,
      { context: InjectedMapContext }
    ))!

    expect(control.hasInstance('context')).toBe(true)
    expect(control.hasInstance('action')).toBe(false)
    expect(control.hasInstance('text')).toBe(false)

    expect(control.isLoading()).toBe(false)
    expect(control.buttonBinds).toMatchObject({
      'aria-label': 'My location',
      'type': 'button',
      'icon': 'my_location',
      'loading': false,
      'disabled': false
    })
    expect(control.buttonBinds['aria-busy']).toBeUndefined()

    locatingState.value = true
    expect(control.isLoading()).toBe(true)
    expect(control.buttonBinds['aria-busy']).toBe('true')
    expect(control.buttonBinds.disabled).toBe(true)
  })
})
