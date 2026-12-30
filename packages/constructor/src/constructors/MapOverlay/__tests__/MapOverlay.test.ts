// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, provide, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { MAP_CONTEXT_KEY, type MapContext, type MapOverlayItem } from '../../../types/mapTypes'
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

describe('MapOverlay (Integration)', () => {
  it('registers circle overlay in MapContext, reacts to radius changes, and unregisters on unmount', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const overlays = new Map<string, MapOverlayItem>()
    const registerOverlay = vi.fn((item: MapOverlayItem) => {
      overlays.set(item.id, item)
    })
    const unregisterOverlay = vi.fn((id: string) => {
      overlays.delete(id)
    })

    const context: MapContext = {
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
      registerOverlay,
      unregisterOverlay
    }

    const props = reactive<MapOverlayProps>({
      id: 'zone-1',
      type: 'circle',
      center: { latitude: 16.05, longitude: 108.2 },
      radius: 500
    })

    const OverlayChild = defineComponent({
      setup() {
        const design = new MapOverlayDesign<
          MapOverlayComponents,
          MapOverlayExpose,
          MapOverlayClasses,
          MapOverlayProps
        >('d1.mapOverlay', props, {
          classes: computed<ConstrClasses>(() => ({ main: {} }))
        })

        return design.render()
      }
    })

    const app = createApp(defineComponent({
      setup() {
        provide(MAP_CONTEXT_KEY, context)
        return () => h(OverlayChild)
      }
    }))

    app.mount(host)
    await nextTick()

    expect(registerOverlay).toHaveBeenCalledTimes(1)
    expect(overlays.get('zone-1')).toEqual(expect.objectContaining({
      id: 'zone-1',
      type: 'circle',
      radius: 500
    }))

    props.radius = 1200
    await nextTick()
    expect(overlays.get('zone-1')).toEqual(expect.objectContaining({ radius: 1200 }))

    app.unmount()
    expect(unregisterOverlay).toHaveBeenCalledWith('zone-1')
  })
})
