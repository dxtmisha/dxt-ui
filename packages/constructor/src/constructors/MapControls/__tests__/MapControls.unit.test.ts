// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignComponents, DesignName, ErrorCenter, type ErrorCenterCauseItem } from '@dxtmisha/functional'

import { MapContextInclude } from '../../../classes/Map/MapContextInclude'
import type { MapContext } from '../../../types/mapTypes'
import { MapControls } from '../MapControls'
import type { MapControlsPropsBasic } from '../props'

const scopes: Array<ReturnType<typeof effectScope>> = []

afterEach(() => {
  scopes.splice(0).reverse().forEach(scope => scope.stop())
  ErrorCenter.setIsConsole(true)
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

describe('MapControls (Unit)', () => {
  it('resolves ARIA, standalone state, visibility predicates, and lazy instantiation', () => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<MapControlsPropsBasic>({
      iconFitMarkers: 'fit_screen',
      iconFullscreen: 'fullscreen',
      iconFullscreenExit: 'fullscreen_exit'
    })
    const emits = vi.fn()

    const controls = scope.run(() => new MapControls(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControls'),
      new DesignComponents({}),
      undefined,
      emits
    ))!

    // Context is eagerly initialized during setup; all other dependencies remain lazy
    expect(controls.hasInstance('context')).toBe(true)
    expect(controls.hasInstance('text')).toBe(false)
    expect(controls.hasInstance('mapControlZoom')).toBe(false)
    expect(controls.hasInstance('mapControlGeolocation')).toBe(false)
    expect(controls.hasInstance('mapControlMapType')).toBe(false)
    expect(controls.hasInstance('mapControlScale')).toBe(false)

    // Default visibility predicates
    expect(controls.isZoomShown()).toBe(true)
    expect(controls.isGeolocationShown()).toBe(false)
    expect(controls.isMapTypeShown()).toBe(false)
    expect(controls.isScaleShown()).toBe(false)

    // Default ARIA and orientation
    expect(controls.aria).toEqual({
      'role': 'toolbar',
      'aria-label': 'Map controls',
      'aria-orientation': 'vertical'
    })
    expect(controls.binds).toEqual(controls.aria)

    // Standalone fitMarkers is enabled when not disabled (no ancestor context)
    expect(controls.isDisabled()).toBe(false)
    expect(controls.isFitMarkersDisabled()).toBe(false)
    expect(controls.fitMarkersButtonBinds).toMatchObject({
      'aria-label': 'Fit all markers',
      'type': 'button',
      'icon': 'fit_screen',
      'disabled': false
    })

    controls.onFitMarkers()
    expect(emits).toHaveBeenCalledWith('fitMarkers')

    // Fullscreen standalone binds and emit
    expect(controls.fullscreenButtonBinds).toMatchObject({
      'aria-label': 'Fullscreen',
      'aria-pressed': 'false',
      'type': 'button',
      'icon': 'fullscreen',
      'selected': false,
      'disabled': false
    })

    controls.onToggleFullscreen()
    expect(emits).toHaveBeenCalledWith('fullscreenToggle', true)

    // Reactive updates to direction, visibility flags, and disabled state
    props.direction = 'horizontal'
    props.showZoom = false
    props.showGeolocation = true
    props.showMapType = true
    props.showScale = true
    props.disabled = true

    expect(controls.isZoomShown()).toBe(false)
    expect(controls.isGeolocationShown()).toBe(true)
    expect(controls.isMapTypeShown()).toBe(true)
    expect(controls.isScaleShown()).toBe(true)
    expect(controls.isDisabled()).toBe(true)
    expect(controls.isFitMarkersDisabled()).toBe(true)
    expect(controls.aria).toEqual({
      'role': 'toolbar',
      'aria-label': 'Map controls',
      'aria-orientation': 'horizontal',
      'aria-disabled': 'true'
    })

    // Disabled blocks action handlers
    emits.mockClear()
    controls.onFitMarkers()
    controls.onToggleFullscreen()
    expect(emits).not.toHaveBeenCalled()
  })

  it('guards onFitMarkers when MapContext has no markers and routes rejected toggleFullscreen through ErrorCenter', async () => {
    const scope = effectScope()
    scopes.push(scope)

    const fitMarkersSpy = vi.fn()
    const fullscreenError = new Error('Fullscreen denied')
    const toggleFullscreenSpy = vi.fn(async () => {
      throw fullscreenError
    })
    const state = reactive({
      hasMarkers: false,
      isFullscreen: true
    })

    const mockContext = createMockContext({
      hasMarkers: () => state.hasMarkers,
      isFullscreen: () => state.isFullscreen,
      fitMarkers: fitMarkersSpy,
      toggleFullscreen: toggleFullscreenSpy
    })

    class InjectedMapContext extends MapContextInclude {
      constructor(propsGetter: () => Readonly<MapControlsPropsBasic>) {
        super(propsGetter, { contextOverride: mockContext })
      }
    }

    const props = reactive<MapControlsPropsBasic>({
      iconFullscreen: 'fullscreen',
      iconFullscreenExit: 'fullscreen_exit'
    })
    const emits = vi.fn()

    const controls = scope.run(() => new MapControls(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControls'),
      undefined,
      undefined,
      emits,
      { context: InjectedMapContext }
    ))!

    // No markers in MapContext -> disabled both in binds and in handler guard
    expect(controls.isFitMarkersDisabled()).toBe(true)
    expect(controls.fitMarkersButtonBinds.disabled).toBe(true)

    controls.onFitMarkers()
    expect(fitMarkersSpy).not.toHaveBeenCalled()
    expect(emits).not.toHaveBeenCalled()

    // Markers appear -> enabled and fires normally
    state.hasMarkers = true
    expect(controls.isFitMarkersDisabled()).toBe(false)
    controls.onFitMarkers()
    expect(fitMarkersSpy).toHaveBeenCalledTimes(1)
    expect(emits).toHaveBeenCalledWith('fitMarkers')

    // Fullscreen active binds (exit label, exit icon fallback, aria-pressed="true", selected=true)
    expect(controls.fullscreenButtonBinds).toMatchObject({
      'aria-label': 'Exit fullscreen',
      'aria-pressed': 'true',
      'icon': 'fullscreen_exit',
      'selected': true
    })

    props.iconFullscreenExit = undefined
    expect(controls.fullscreenButtonBinds.icon).toBe('fullscreen')

    // Rejected toggleFullscreen reports via ErrorCenter without unhandled rejection
    const reportedErrors: ErrorCenterCauseItem[] = []
    const errorCallback = (cause: ErrorCenterCauseItem): void => {
      reportedErrors.push(cause)
    }

    ErrorCenter.setIsConsole(false)
    ErrorCenter.addCallback(errorCallback)

    try {
      controls.onToggleFullscreen()
      expect(toggleFullscreenSpy).toHaveBeenCalledTimes(1)
      expect(emits).toHaveBeenCalledWith('fullscreenToggle', false)

      await Promise.resolve()
      await Promise.resolve()

      expect(reportedErrors).toHaveLength(1)
      expect(reportedErrors[0]).toMatchObject({
        group: 'maps',
        code: 'mapFullscreen',
        details: fullscreenError
      })
    } finally {
      ErrorCenter.removeCallback(errorCallback)
      ErrorCenter.setIsConsole(true)
    }
  })
})
