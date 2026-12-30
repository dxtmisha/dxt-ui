// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, provide, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { MAP_CONTEXT_KEY, type MapContext, type MapOverlayItem } from '../../../types/mapTypes'
import { MapOverlay } from '../MapOverlay'
import { MapOverlayDesign } from '../MapOverlayDesign'
import type { MapOverlayProps } from '../props'
import type {
  MapOverlayClasses,
  MapOverlayComponents,
  MapOverlayExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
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

describe('MapOverlayDesign', () => {
  it('renders no DOM elements, exposes getId(), and registers overlay through custom ItemConstructor', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const overlays = new Map<string, MapOverlayItem>()
    const context = createMockContext({
      registerOverlay: vi.fn((item: MapOverlayItem) => {
        overlays.set(item.id, item)
      }),
      unregisterOverlay: vi.fn((id: string) => {
        overlays.delete(id)
      })
    })

    let constructedCustom = false

    class CustomMapOverlay extends MapOverlay {
      override get expose(): MapOverlayExpose {
        constructedCustom = true
        return super.expose
      }
    }

    const props = reactive<MapOverlayProps>({
      id: 'design-polyline',
      type: 'polyline',
      points: [
        { latitude: 16.05, longitude: 108.2 },
        { latitude: 16.09, longitude: 108.25 }
      ],
      color: '#ef4444'
    })
    let exposed!: MapOverlayExpose

    const Child = defineComponent({
      setup() {
        const design = new MapOverlayDesign<
          MapOverlayComponents,
          MapOverlayExpose,
          MapOverlayClasses,
          MapOverlayProps
        >(
          'd1.mapOverlay',
          props,
          {
            classes: computed<ConstrClasses>(() => ({ main: {} }))
          },
          CustomMapOverlay
        )

        exposed = design.expose() as MapOverlayExpose
        return design.render()
      }
    })

    const app = createApp(defineComponent({
      setup() {
        provide(MAP_CONTEXT_KEY, context)
        return () => h(Child)
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(constructedCustom).toBe(true)
    expect(host.children).toHaveLength(0)
    expect(exposed.getId()).toBe('design-polyline')
    expect(overlays.get('design-polyline')).toEqual(expect.objectContaining({
      id: 'design-polyline',
      type: 'polyline',
      color: '#ef4444'
    }))

    props.id = undefined
    await nextTick()
    expect(exposed.getId()).toMatch(/^map-overlay-/)
  })
})
