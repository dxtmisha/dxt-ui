// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'
import type {
  MapClickEvent,
  MapCoordinates,
  MapMarkerContract,
  MapMarkerOptions,
  MapOverlayHandle,
  MapType,
  MapViewContract,
  MapViewportState,
  MapZoom
} from '@dxtmisha/maps'

import { MapControlMapTypeDesign } from '../../MapControlMapType'
import { MapControlScaleDesign } from '../../MapControlScale'
import { MapControlZoomDesign } from '../../MapControlZoom'
import { MapControlsDesign } from '../../MapControls'
import { MapMarkerDesign } from '../../MapMarker'
import { MapOverlayDesign } from '../../MapOverlay'
import { MapDesign } from '../MapDesign'
import type { MapProps } from '../props'
import type {
  MapClasses,
  MapComponents,
  MapExpose
} from '../types'

function createMockMapView(initialCenter: MapCoordinates, initialZoom: number = 12) {
  let ready = false
  let element: HTMLElement | undefined
  let center: MapCoordinates = initialCenter
  let zoom = initialZoom
  let mapType: MapType = 'roadmap'

  const markers = new Map<string, { position: MapCoordinates, options: MapMarkerOptions }>()
  const polylines = new Map<string, MapOverlayHandle>()
  const circles = new Map<string, MapOverlayHandle>()
  const clickListeners = new Set<(event: MapClickEvent) => void>()
  const moveEndListeners = new Set<(state: MapViewportState) => void>()
  const zoomListeners = new Set<(nextZoom: number) => void>()

  const view: MapViewContract = {
    isReady: () => ready,
    getBounds: () => undefined,
    getCenter: () => center,
    getElement: () => element,
    getMainMarker: () => undefined,
    getMap: () => ({}),
    getMapType: () => mapType,
    getMarker: (id: string): MapMarkerContract | undefined => {
      const record = markers.get(id)
      if (!record) return undefined
      return {
        isCreated: () => true,
        getId: () => id,
        getNativeMarker: () => ({}),
        getOptions: () => record.options,
        getPosition: () => record.position,
        setDraggable: () => view.getMarker(id)!,
        setPosition: (position) => {
          record.position = position
          return view.getMarker(id)!
        },
        remove: () => {
          markers.delete(id)
          return view.getMarker(id)!
        },
        closePopup: () => view.getMarker(id)!,
        create: async () => ({}),
        onClick: () => () => {},
        onDragEnd: () => () => {},
        openPopup: () => view.getMarker(id)!
      }
    },
    getMarkers: () => [],
    getZoom: () => zoom,
    getZoomNumber: () => zoom,
    setCenter: (nextCenter) => {
      center = nextCenter
      return view
    },
    setElement: async (nextElement) => {
      element = nextElement
    },
    setMapType: (nextType) => {
      mapType = nextType
      return view
    },
    setZoom: (nextZoom: MapZoom) => {
      zoom = typeof nextZoom === 'number' ? nextZoom : 12
      return view
    },
    addCircle: (_center, _radius, options) => {
      const id = options?.id ?? `circle-${circles.size}`
      const handle: MapOverlayHandle = {
        id,
        remove: vi.fn(() => {
          circles.delete(id)
        })
      }
      circles.set(id, handle)
      return handle
    },
    addMarker: async (position, options = {}) => {
      const id = options.id ?? `marker-${markers.size}`
      markers.set(id, { position, options })
      return id
    },
    addPolygon: () => undefined,
    addPolyline: (_points, options) => {
      const id = options?.id ?? `poly-${polylines.size}`
      const handle: MapOverlayHandle = {
        id,
        remove: vi.fn(() => {
          polylines.delete(id)
        })
      }
      polylines.set(id, handle)
      return handle
    },
    removeCircle: (id) => {
      circles.delete(id)
      return view
    },
    removeMarker: (id) => {
      markers.delete(id)
      return view
    },
    removePolygon: () => view,
    removePolyline: (id) => {
      polylines.delete(id)
      return view
    },
    updateMarker: (id, changes) => {
      const record = markers.get(id)
      if (record && changes.position) {
        record.position = changes.position
      }
      return view
    },
    clearCircles: () => {
      circles.clear()
      return view
    },
    clearMarkers: () => {
      markers.clear()
      return view
    },
    clearPolygons: () => view,
    clearPolylines: () => {
      polylines.clear()
      return view
    },
    destroy: () => {
      ready = false
      return view
    },
    fitBounds: vi.fn(() => view),
    fitMarkers: vi.fn(() => view),
    flyTo: vi.fn((nextCenter, nextZoom) => {
      center = nextCenter
      if (typeof nextZoom === 'number') {
        zoom = nextZoom
      }
      return view
    }),
    onClick: (listener) => {
      clickListeners.add(listener)
      return () => clickListeners.delete(listener)
    },
    onMoveEnd: (listener) => {
      moveEndListeners.add(listener)
      return () => moveEndListeners.delete(listener)
    },
    onZoomChange: (listener) => {
      zoomListeners.add(listener)
      return () => zoomListeners.delete(listener)
    },
    panTo: vi.fn((nextCenter) => {
      center = nextCenter
      return view
    }),
    render: vi.fn(async () => {
      ready = true
    }),
    resize: vi.fn(() => view),
    zoomIn: vi.fn((step: number = 1) => {
      zoom += step
      return view
    }),
    zoomOut: vi.fn((step: number = 1) => {
      zoom -= step
      return view
    })
  }

  return {
    view,
    markers,
    circles,
    emitClick: (coordinates: MapCoordinates) => clickListeners.forEach(fn => fn({ coordinates })),
    emitMoveEnd: (state: MapViewportState) => moveEndListeners.forEach(fn => fn(state))
  }
}

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('Map (Integration)', () => {
  it('orchestrates modular MapMarker, MapOverlay, MapControls, MapControlZoom, MapControlMapType, and MapControlScale via MapContext', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const center = { latitude: 16.0544, longitude: 108.2022 }
    const mock = createMockMapView(center, 12)
    const emits = vi.fn()
    const props = reactive<MapProps>({
      mapView: mock.view,
      center,
      zoom: 12,
      showControls: false
    })

    const MarkerComponent = defineComponent({
      setup() {
        const design = new MapMarkerDesign('d1.mapMarker', reactive({
          id: 'da-nang-office',
          coordinates: center,
          title: 'Da Nang Office'
        }), { classes: computed<ConstrClasses>(() => ({ main: {} })) })
        return design.render()
      }
    })

    const OverlayComponent = defineComponent({
      setup() {
        const design = new MapOverlayDesign('d1.mapOverlay', reactive({
          id: 'delivery-radius',
          type: 'circle' as const,
          center,
          radius: 1000
        }), { classes: computed<ConstrClasses>(() => ({ main: {} })) })
        return design.render()
      }
    })

    const ZoomComponent = defineComponent({
      setup() {
        const design = new MapControlZoomDesign('d1.mapControlZoom', reactive({ showLevel: true }), {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlZoom': true } }))
        })
        return design.render()
      }
    })

    const LayerComponent = defineComponent({
      setup() {
        const design = new MapControlMapTypeDesign('d1.mapControlMapType', reactive({
          mode: 'buttons' as const,
          types: ['roadmap', 'satellite'] as const
        }), {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlMapType': true } }))
        })
        return design.render()
      }
    })

    const ScaleComponent = defineComponent({
      setup() {
        const design = new MapControlScaleDesign('d1.mapControlScale', reactive({}), {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlScale': true } }))
        })
        return design.render()
      }
    })

    const ControlsComponent = defineComponent({
      setup() {
        const design = new MapControlsDesign('d1.mapControls', reactive({ position: 'topEnd' as const }), {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControls': true } }))
        })
        return design.render()
      }
    })

    const MapComponent = defineComponent({
      setup() {
        const design = new MapDesign<
          MapComponents,
          MapExpose,
          MapClasses,
          MapProps
        >('d1.map', props, {
          emits,
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-map': true } }))
        })

        return design.render()
      }
    })

    const app = createApp(defineComponent({
      setup() {
        return () => h(MapComponent, null, {
          default: () => [
            h(MarkerComponent),
            h(OverlayComponent),
            h(ControlsComponent, null, {
              default: () => [h(ZoomComponent), h(LayerComponent)]
            })
          ],
          bottomStart: () => [h(ScaleComponent)]
        })
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()
    await Promise.resolve()
    await Promise.resolve()
    await nextTick()

    expect(mock.view.render).toHaveBeenCalledTimes(1)
    expect(emits).toHaveBeenCalledWith('ready', mock.view)
    expect(mock.markers.has('da-nang-office')).toBe(true)
    expect(mock.circles.has('delivery-radius')).toBe(true)

    // Clicking Zoom In inside composed MapControlZoom updates parent Map & MapView
    const zoomButtons = host.querySelectorAll('.d1-mapControlZoom button')
    expect(zoomButtons).toHaveLength(2)
    ;(zoomButtons[0] as HTMLButtonElement).click()
    await nextTick()

    expect(mock.view.zoomIn).toHaveBeenCalledWith(1)
    expect(emits).toHaveBeenCalledWith('update:zoom', 13)
    expect(host.querySelector('.d1-mapControlZoom__level')?.textContent).toBe('13')

    // Clicking Satellite inside composed MapControlMapType updates parent Map & MapView
    const layerButtons = host.querySelectorAll('.d1-mapControlMapType button')
    ;(layerButtons[1] as HTMLButtonElement).click()
    await nextTick()

    expect(mock.view.getMapType()).toBe('satellite')
    expect(emits).toHaveBeenCalledWith('update:mapType', 'satellite')
    expect(emits).toHaveBeenCalledWith('mapTypeChange', 'satellite')

    // Scale bar is rendered and synced with MapContext zoom/latitude
    const scaleLabel = host.querySelector('.d1-mapControlScale__label')
    expect(scaleLabel?.textContent).toBeTruthy()

    // Provider click & moveEnd events propagate out through Map emits
    mock.emitClick({ latitude: 16.06, longitude: 108.21 })
    expect(emits).toHaveBeenCalledWith('click', { coordinates: { latitude: 16.06, longitude: 108.21 } })

    mock.emitMoveEnd({ center: { latitude: 16.08, longitude: 108.22 }, zoom: 14 })
    expect(emits).toHaveBeenCalledWith('update:center', { latitude: 16.08, longitude: 108.22 })
    expect(emits).toHaveBeenCalledWith('update:zoom', 14)
  })

  it('renders accessible loading/error/empty fallbacks when progress and button components are not connected and respects iconAttrs', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const MockIcon = defineComponent({
      name: 'MockIcon',
      props: ['icon', 'size'],
      setup(iconProps, { attrs }) {
        return () => h('span', {
          'class': 'mock-icon',
          'data-icon': iconProps.icon,
          'data-size': iconProps.size,
          'aria-hidden': attrs['aria-hidden']
        })
      }
    })

    const props = reactive<MapProps>({
      center: { latitude: 16.0544, longitude: 108.2022 },
      loading: true,
      error: true,
      iconError: 'error_outline',
      iconAttrs: { size: 'lg' } as MapProps['iconAttrs']
    })

    const MapComponent = defineComponent({
      setup() {
        const design = new MapDesign<
          MapComponents,
          MapExpose,
          MapClasses,
          MapProps
        >('d1.map', props, {
          components: {
            icon: MockIcon
          },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-map': true } }))
        })

        return design.render()
      }
    })

    const app = createApp(MapComponent)
    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    // Loading fallback renders text with status/live semantics when Progress is unregistered
    const loadingElement = host.querySelector('.d1-map__loading')
    expect(loadingElement?.getAttribute('role')).toBe('status')
    expect(loadingElement?.getAttribute('aria-live')).toBe('polite')
    expect(loadingElement?.textContent).toBe('Loading')

    // Error fallback renders native button without leaking component-only `label` attribute
    const errorElement = host.querySelector('.d1-map__error')
    expect(errorElement?.getAttribute('role')).toBe('alert')
    const retryButton = errorElement?.querySelector('button')
    expect(retryButton?.textContent).toBe('Retry')
    expect(retryButton?.hasAttribute('label')).toBe(false)

    // Decorative icon receives iconAttrs and aria-hidden="true"
    const errorIcon = errorElement?.querySelector('.mock-icon')
    expect(errorIcon?.getAttribute('data-icon')).toBe('error_outline')
    expect(errorIcon?.getAttribute('data-size')).toBe('lg')
    expect(errorIcon?.getAttribute('aria-hidden')).toBe('true')
  })
})
