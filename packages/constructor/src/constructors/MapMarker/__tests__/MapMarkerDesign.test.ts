// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, provide, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { MAP_CONTEXT_KEY, type MapContext, type MapMarkerItem } from '../../../types/mapTypes'
import { MapMarker } from '../MapMarker'
import { MapMarkerDesign } from '../MapMarkerDesign'
import type { MapMarkerProps } from '../props'
import type {
  MapMarkerClasses,
  MapMarkerComponents,
  MapMarkerExpose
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

describe('MapMarkerDesign', () => {
  it('renders no DOM elements, exposes getId(), and supports custom ItemConstructor injection', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const registered = new Map<string, MapMarkerItem>()
    const context = createMockContext({
      registerMarker: vi.fn((id: string, item: MapMarkerItem) => {
        registered.set(id, item)
      }),
      unregisterMarker: vi.fn((id: string) => {
        registered.delete(id)
      })
    })

    let constructedCustom = false

    class CustomMapMarker extends MapMarker {
      override get expose(): MapMarkerExpose {
        constructedCustom = true
        return super.expose
      }
    }

    const props = reactive<MapMarkerProps>({
      id: 'design-marker',
      coordinates: { latitude: 16.0544, longitude: 108.2022 },
      title: 'Da Nang'
    })
    let exposed!: MapMarkerExpose

    const Child = defineComponent({
      setup() {
        const design = new MapMarkerDesign<
          MapMarkerComponents,
          MapMarkerExpose,
          MapMarkerClasses,
          MapMarkerProps
        >(
          'd1.mapMarker',
          props,
          {
            classes: computed<ConstrClasses>(() => ({ main: {} }))
          },
          CustomMapMarker
        )

        exposed = design.expose() as MapMarkerExpose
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
    expect(exposed.getId()).toBe('design-marker')
    expect(registered.get('design-marker')).toEqual(expect.objectContaining({
      id: 'design-marker',
      title: 'Da Nang'
    }))

    props.id = undefined
    await nextTick()
    expect(exposed.getId()).toMatch(/^map-marker-/)
  })
})
