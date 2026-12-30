// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref } from 'vue'
import { ErrorCenter } from '@dxtmisha/functional'
import type { MapCoordinates, MapViewContract, MapViewportState, PlaceAbstract } from '@dxtmisha/maps'

import type { MapGeolocationContract } from '../../../types/mapTypes'
import { MapEngine } from '../MapEngine'
import { MapMarkersManager } from '../MapMarkersManager'
import type { MapPropsBasic } from '../props'

function createSimpleView(options: {
  readyAfterRender?: boolean
  renderPromise?: Promise<void>
} = {}) {
  let ready = false
  let element: HTMLElement | undefined
  let center: MapCoordinates = { latitude: 16.05, longitude: 108.2 }
  let zoom = 12
  const moveEndListeners = new Set<(state: MapViewportState) => void>()

  const view = {
    isReady: () => ready,
    getBounds: () => ({
      northeast: { latitude: 16.2, longitude: 108.3 },
      southwest: { latitude: 15.9, longitude: 108.1 }
    }),
    getCenter: () => center,
    getElement: () => element,
    getMapType: () => 'roadmap' as const,
    getZoomNumber: () => zoom,
    setCenter: vi.fn((nextCenter: MapCoordinates) => {
      center = nextCenter
      return view
    }),
    setElement: vi.fn(async (nextElement: HTMLElement) => {
      element = nextElement
    }),
    setMapType: vi.fn(() => view),
    setZoom: vi.fn((nextZoom: number) => {
      zoom = nextZoom
      return view
    }),
    zoomIn: vi.fn((step: number = 1) => {
      zoom += step
      return view
    }),
    zoomOut: vi.fn((step: number = 1) => {
      zoom -= step
      return view
    }),
    flyTo: vi.fn((nextCenter: MapCoordinates) => {
      center = nextCenter
      return view
    }),
    panTo: vi.fn((nextCenter: MapCoordinates) => {
      center = nextCenter
      return view
    }),
    fitBounds: vi.fn(() => view),
    fitMarkers: vi.fn(() => view),
    resize: vi.fn(() => view),
    destroy: vi.fn(() => {
      ready = false
      return view
    }),
    onClick: () => () => {},
    onMoveEnd: (listener: (state: MapViewportState) => void) => {
      moveEndListeners.add(listener)
      return () => moveEndListeners.delete(listener)
    },
    onZoomChange: () => () => {},
    render: vi.fn(async () => {
      if (options.renderPromise) {
        await options.renderPromise
      }
      if (options.readyAfterRender !== false) {
        ready = true
      }
    }),
    addMarker: vi.fn(async (_position, markerOptions) => markerOptions?.id ?? 'm1'),
    getMarker: vi.fn(() => undefined),
    removeMarker: vi.fn(() => view),
    updateMarker: vi.fn(() => view)
  } as unknown as MapViewContract

  return {
    view,
    emitMoveEnd: (state: MapViewportState) => moveEndListeners.forEach(listener => listener(state))
  }
}

afterEach(() => {
  ErrorCenter.reset()
  ErrorCenter.setIsConsole(true)
})

describe('MapEngine', () => {
  it('transitions to error state and does not emit ready when view.render() resolves with isReady() === false', async () => {
    const scope = effectScope()
    const failedMock = createSimpleView({ readyAfterRender: false })
    const props = reactive<MapPropsBasic>({
      mapView: failedMock.view,
      center: { latitude: 16.05, longitude: 108.2 }
    })
    const rootElement = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const canvasElement = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const emits = vi.fn()
    let engine!: MapEngine

    scope.run(() => {
      engine = new MapEngine(props, rootElement, canvasElement, () => undefined, () => undefined, emits)
    })

    engine.onMounted()
    await nextTick()
    await Promise.resolve()
    await Promise.resolve()

    expect(engine.status.value).toBe('error')
    expect(engine.isReady.value).toBe(false)
    expect(emits).toHaveBeenCalledWith('error', { message: '' })
    expect(emits).not.toHaveBeenCalledWith('ready', expect.anything())

    engine.onUnmounted()
    scope.stop()
  })

  it('mounts map automatically when props.center arrives asynchronously after empty initial mount and resets status/bounds on empty reload', async () => {
    const scope = effectScope()
    const mock = createSimpleView()
    const props = reactive<MapPropsBasic>({})
    const rootElement = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const canvasElement = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const emits = vi.fn()
    let engine!: MapEngine

    scope.run(() => {
      engine = new MapEngine(props, rootElement, canvasElement, () => undefined, () => undefined, emits)
    })

    engine.onMounted()
    await nextTick()
    expect(engine.status.value).toBe('idle')
    expect(engine.hasLocationSource()).toBe(false)

    // Supply external mapView & center asynchronously
    props.mapView = mock.view
    props.center = { latitude: 16.05, longitude: 108.2 }
    await nextTick()
    await Promise.resolve()
    await Promise.resolve()
    await nextTick()

    expect(engine.status.value).toBe('ready')
    expect(engine.isReady.value).toBe(true)
    expect(engine.bounds.value).toBeDefined()

    // Clear location sources and reload -> must reset to idle and clear stale bounds
    props.mapView = undefined
    props.center = undefined
    engine.center.value = undefined
    await engine.reload()

    expect(engine.status.value).toBe('idle')
    expect(engine.isReady.value).toBe(false)
    expect(engine.bounds.value).toBeUndefined()

    engine.onUnmounted()
    scope.stop()
  })

  it('does not restart in-flight mountView when additional markers register during loading', async () => {
    const scope = effectScope()
    let finishRender!: () => void
    const renderPromise = new Promise<void>((resolve) => {
      finishRender = resolve
    })
    const mock = createSimpleView({ renderPromise })
    const props = reactive<MapPropsBasic>({
      mapView: mock.view
    })
    const rootElement = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const canvasElement = ref<HTMLDivElement | undefined>(document.createElement('div'))
    let markers!: MapMarkersManager
    let engine!: MapEngine

    scope.run(() => {
      markers = new MapMarkersManager(props, () => engine.mapView.value)
      engine = new MapEngine(props, rootElement, canvasElement, () => markers, () => undefined)
    })

    engine.onMounted()
    await nextTick()
    expect(engine.status.value).toBe('loading')

    // Register multiple markers while render is still pending
    markers.register('m1', { id: 'm1', coordinates: { latitude: 16.01, longitude: 108.01 } })
    markers.register('m2', { id: 'm2', coordinates: { latitude: 16.02, longitude: 108.02 } })
    await nextTick()

    expect(mock.view.render).toHaveBeenCalledTimes(1)

    finishRender()
    await Promise.resolve()
    await Promise.resolve()
    await nextTick()

    expect(engine.status.value).toBe('ready')
    expect(mock.view.render).toHaveBeenCalledTimes(1)

    engine.onUnmounted()
    scope.stop()
  })

  it('does not emit locate or flyTo if unmounted while awaiting geolocation coordinates fallback', async () => {
    const scope = effectScope()
    let resolveCoordinates!: (coords: MapCoordinates) => void
    const geolocation: MapGeolocationContract = {
      getPlace: vi.fn(async () => ({
        hasData: () => true,
        toJSON: () => ({
          id: 'p1',
          name: 'Da Nang',
          formattedAddress: 'Da Nang',
          country: 'VN',
          countryCode: 'VN',
          region: '',
          city: 'Da Nang',
          district: '',
          street: '',
          houseNumber: '',
          postalCode: '',
          types: []
        })
      }) as unknown as PlaceAbstract<unknown>),
      getCoordinates: vi.fn(() => new Promise<MapCoordinates>((resolve) => {
        resolveCoordinates = resolve
      }))
    }
    const props = reactive<MapPropsBasic>({
      geolocation
    })
    const rootElement = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const canvasElement = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const emits = vi.fn()
    let engine!: MapEngine

    scope.run(() => {
      engine = new MapEngine(props, rootElement, canvasElement, () => undefined, () => undefined, emits)
    })

    const locatePromise = engine.locateUser(undefined, true, true)
    await Promise.resolve()

    // Unmount while getCoordinates fallback is still pending
    engine.onUnmounted()
    resolveCoordinates({ latitude: 16.05, longitude: 108.2 })

    const result = await locatePromise
    expect(result).toBeUndefined()
    expect(emits).not.toHaveBeenCalledWith('locate', expect.anything())

    scope.stop()
  })

  it('clamps initial zoom, ignores out-of-bounds zoomIn/zoomOut, survives throwing moveEnd listener, and toggles fallback fullscreen', async () => {
    const scope = effectScope()
    const mock = createSimpleView()
    const props = reactive<MapPropsBasic>({
      mapView: mock.view,
      center: { latitude: 16.05, longitude: 108.2 },
      minZoom: 10,
      maxZoom: 12,
      zoom: 18
    })
    const rootElement = ref<HTMLDivElement | undefined>(document.createElement('div'))
    const canvasElement = ref<HTMLDivElement | undefined>(document.createElement('div'))
    let shouldThrow = false
    const emits = vi.fn((event: string) => {
      if (shouldThrow && event === 'update:center') {
        throw new Error('Listener failure')
      }
    })
    let engine!: MapEngine

    scope.run(() => {
      engine = new MapEngine(props, rootElement, canvasElement, () => undefined, () => undefined, emits)
    })

    // Initial zoom clamped to maxZoom (12)
    expect(engine.zoom.value).toBe(12)

    engine.onMounted()
    await nextTick()
    await Promise.resolve()
    await Promise.resolve()

    // zoomIn at maxZoom is a no-op
    engine.zoomIn(1)
    expect(mock.view.zoomIn).not.toHaveBeenCalled()

    // zoomOut steps down until minZoom, then stops
    engine.zoomOut(2)
    expect(engine.zoom.value).toBe(10)
    engine.zoomOut(1)
    expect(engine.zoom.value).toBe(10)
    expect(mock.view.zoomOut).toHaveBeenCalledTimes(1)

    // Throwing listener during moveEnd must not leave isSyncingFromView stuck true
    shouldThrow = true
    expect(() => {
      mock.emitMoveEnd({ center: { latitude: 16.1, longitude: 108.3 }, zoom: 11 })
    }).toThrow('Listener failure')
    shouldThrow = false

    props.center = { latitude: 16.2, longitude: 108.4 }
    await nextTick()
    expect(engine.center.value).toEqual({ latitude: 16.2, longitude: 108.4 })

    // Fallback fullscreen toggle (jsdom element has no requestFullscreen)
    await engine.toggleFullscreen()
    expect(engine.isFullscreen.value).toBe(true)
    expect(emits).toHaveBeenCalledWith('fullscreenChange', true)

    await engine.toggleFullscreen()
    expect(engine.isFullscreen.value).toBe(false)
    expect(emits).toHaveBeenCalledWith('fullscreenChange', false)

    engine.onUnmounted()
    scope.stop()
  })
})
