// @vitest-environment jsdom
import './testWarnings'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  computed,
  createApp,
  defineComponent,
  h,
  nextTick,
  provide,
  reactive,
  ref
} from 'vue'
import {
  DesignComponents,
  DesignName,
  GeoRef,
  ServerStorage,
  type ConstrClasses
} from '@dxtmisha/functional'

import { MapScaleMath } from '../../../classes/Map/MapScaleMath'
import { MAP_CONTEXT_KEY, type MapContext } from '../../../types/mapTypes'
import { MapControlScaleDesign } from '../MapControlScaleDesign'
import { MapControlScaleInclude } from '../MapControlScaleInclude'
import type { MapControlScaleProps } from '../props'
import type {
  MapControlScaleClasses,
  MapControlScaleComponents,
  MapControlScaleExpose
} from '../types'

const cleanups: Array<() => void> = []

beforeEach(() => {
  ServerStorage.reset()
  GeoRef.set('en-US')
})

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
  ServerStorage.reset()
})

describe('MapControlScale (Integration)', () => {
  it('computes geodesic metric and imperial scale bars, binds ARIA live region and --*-sys-scale-width CSS variable', async () => {
    const metric = MapScaleMath.calculate(0, 12, 100, 'metric')
    expect(metric.meters).toBe(2000)
    expect(metric.widthPixels).toBeGreaterThan(40)
    expect(metric.widthPixels).toBeLessThanOrEqual(100)

    const imperial = MapScaleMath.calculate(0, 12, 100, 'imperial')
    expect(imperial.widthPixels).toBeGreaterThan(30)
    expect(imperial.widthPixels).toBeLessThanOrEqual(100)

    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<MapControlScaleProps>({
      latitude: 0,
      zoom: 12,
      unit: 'metric',
      maxWidth: 100
    })
    let exposedApi: MapControlScaleExpose | undefined

    const app = createApp(defineComponent({
      setup() {
        const design = new MapControlScaleDesign<
          MapControlScaleComponents,
          MapControlScaleExpose,
          MapControlScaleClasses,
          MapControlScaleProps
        >('d1.mapControlScale', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlScale': true } }))
        })

        exposedApi = design.expose()
        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const root = host.querySelector('.d1-mapControlScale') as HTMLDivElement
    const label = host.querySelector('.d1-mapControlScale__label')
    expect(root.getAttribute('role')).toBe('status')
    expect(root.getAttribute('aria-live')).toBe('polite')
    expect(root.getAttribute('aria-atomic')).toBe('true')
    expect(root.getAttribute('aria-label')).toBe('Map scale')
    expect(root.style.getPropertyValue('--d1-mapControlScale-sys-scale-width')).toBe(`${metric.widthPixels}px`)
    expect(label?.textContent).toBe(metric.label)
    expect(exposedApi?.getScale()).toEqual(metric)

    // Reactive locale update via GeoRef
    GeoRef.set('ru-RU')
    await nextTick()
    expect(label?.textContent).toContain('км')
  })

  it.each([
    { name: 'NaN latitude and zoom', latitude: Number.NaN, zoom: Number.NaN, maxWidth: Number.NaN },
    { name: 'Infinity latitude and zoom', latitude: Number.POSITIVE_INFINITY, zoom: Number.POSITIVE_INFINITY, maxWidth: Number.POSITIVE_INFINITY },
    { name: 'Negative Infinity inputs', latitude: Number.NEGATIVE_INFINITY, zoom: Number.NEGATIVE_INFINITY, maxWidth: -50 },
    { name: 'North pole +90 at zoom 24', latitude: 90, zoom: 24, maxWidth: 100 },
    { name: 'South pole -90 at zoom 0', latitude: -90, zoom: 0, maxWidth: 100 },
    { name: 'Zero maxWidth and zoom > 24', latitude: 45, zoom: 30, maxWidth: 0 },
    { name: 'Negative zoom', latitude: 16.05, zoom: -5, maxWidth: 120 }
  ])('safely handles geodesic edge case: $name', async ({ latitude, zoom, maxWidth }) => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<MapControlScaleProps>({
      latitude,
      zoom,
      maxWidth,
      unit: 'metric'
    })
    let exposedApi: MapControlScaleExpose | undefined

    const app = createApp(defineComponent({
      setup() {
        const design = new MapControlScaleDesign<
          MapControlScaleComponents,
          MapControlScaleExpose,
          MapControlScaleClasses,
          MapControlScaleProps
        >('d1.mapControlScale', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlScale': true } }))
        })

        exposedApi = design.expose()
        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const scale = exposedApi?.getScale()
    expect(scale).toBeDefined()
    expect(Number.isFinite(scale!.meters)).toBe(true)
    expect(scale!.meters).toBeGreaterThan(0)
    expect(Number.isFinite(scale!.widthPixels)).toBe(true)
    expect(scale!.widthPixels).toBeGreaterThanOrEqual(1)
    expect(scale!.label.length).toBeGreaterThan(0)

    const root = host.querySelector('.d1-mapControlScale') as HTMLDivElement
    expect(root.style.getPropertyValue('--d1-mapControlScale-sys-scale-width')).toBe(`${scale!.widthPixels}px`)
  })

  it('syncs reactively with injected MapContext and prioritizes explicit props', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const contextZoom = ref(10)
    const contextLatitude = ref(50)
    const context: MapContext = {
      isReady: () => true,
      isDisabled: () => false,
      isFullscreen: () => false,
      isLocating: () => false,
      hasMarkers: () => false,
      getCenter: () => ({ latitude: contextLatitude.value, longitude: 10 }),
      getZoom: () => contextZoom.value,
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
      unregisterOverlay: vi.fn()
    }

    const props = reactive<MapControlScaleProps>({})
    let exposedApi: MapControlScaleExpose | undefined

    const Child = defineComponent({
      setup() {
        const design = new MapControlScaleDesign<
          MapControlScaleComponents,
          MapControlScaleExpose,
          MapControlScaleClasses,
          MapControlScaleProps
        >('d1.mapControlScale', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlScale': true } }))
        })

        exposedApi = design.expose()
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

    const initialMeters = exposedApi!.getScale().meters
    contextZoom.value = 14
    await nextTick()
    expect(exposedApi!.getScale().meters).toBeLessThan(initialMeters)

    // Explicit prop overrides injected context
    props.zoom = 6
    await nextTick()
    expect(exposedApi!.getScale().meters).toBeGreaterThan(initialMeters)
  })

  it('MapControlScaleInclude checks component registration and resolves binds', () => {
    const naming = new DesignName('d1.mapControls')
    const MockScale = defineComponent({ render: () => h('div') })
    const components = new DesignComponents({ mapControlScale: MockScale })
    const emptyComponents = new DesignComponents({})

    const props = reactive({
      mapControlScaleAttrs: { unit: 'imperial' as const, maxWidth: 140 }
    })

    const includeRegistered = new MapControlScaleInclude(props, naming, components)
    const includeMissing = new MapControlScaleInclude(props, naming, emptyComponents)

    expect(includeRegistered.is).toBe(true)
    expect(includeMissing.is).toBe(false)
    expect(includeRegistered.binds.value.unit).toBe('imperial')
    expect(includeRegistered.binds.value.maxWidth).toBe(140)
    expect(includeRegistered.render()).toHaveLength(1)
    expect(includeMissing.render()).toHaveLength(0)
  })
})
