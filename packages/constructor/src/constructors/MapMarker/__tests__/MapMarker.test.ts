// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, provide, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { MAP_CONTEXT_KEY, type MapContext, type MapMarkerItem } from '../../../types/mapTypes'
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

describe('MapMarker (Integration)', () => {
  it('registers, updates reactively, emits click/dragEnd, and unregisters on unmount', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const registered = new Map<string, MapMarkerItem>()
    const registerMarker = vi.fn((id: string, item: MapMarkerItem) => {
      registered.set(id, item)
    })
    const unregisterMarker = vi.fn((id: string) => {
      registered.delete(id)
    })
    const emits = vi.fn()

    const context: MapContext = {
      isReady: () => true,
      isDisabled: () => false,
      isFullscreen: () => false,
      isLocating: () => false,
      hasMarkers: () => registered.size > 0,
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
      registerMarker,
      unregisterMarker,
      registerOverlay: vi.fn(),
      unregisterOverlay: vi.fn()
    }

    const props = reactive<MapMarkerProps>({
      id: 'office',
      coordinates: { latitude: 16.05, longitude: 108.2 },
      title: 'Office',
      draggable: true
    })

    const MarkerChild = defineComponent({
      setup() {
        const design = new MapMarkerDesign<
          MapMarkerComponents,
          MapMarkerExpose,
          MapMarkerClasses,
          MapMarkerProps
        >('d1.mapMarker', props, {
          emits,
          classes: computed<ConstrClasses>(() => ({ main: {} }))
        })

        return design.render()
      }
    })

    const app = createApp(defineComponent({
      setup() {
        provide(MAP_CONTEXT_KEY, context)
        return () => h(MarkerChild)
      }
    }))

    app.mount(host)
    await nextTick()

    expect(registerMarker).toHaveBeenCalledTimes(1)
    expect(registered.get('office')?.title).toBe('Office')

    registered.get('office')?.onClick?.()
    registered.get('office')?.onDragEnd?.({ latitude: 16.1, longitude: 108.25 })

    expect(emits).toHaveBeenCalledWith('click', expect.objectContaining({ id: 'office' }))
    expect(emits).toHaveBeenCalledWith('update:coordinates', { latitude: 16.1, longitude: 108.25 })
    expect(emits).toHaveBeenCalledWith('dragEnd', expect.objectContaining({
      id: 'office',
      coordinates: { latitude: 16.1, longitude: 108.25 }
    }))

    props.title = 'HQ'
    await nextTick()
    expect(registered.get('office')?.title).toBe('HQ')

    app.unmount()
    expect(unregisterMarker).toHaveBeenCalledWith('office')
  })
})
