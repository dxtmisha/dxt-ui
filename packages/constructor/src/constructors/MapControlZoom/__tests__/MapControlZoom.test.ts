// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, provide, reactive, ref } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { MAP_CONTEXT_KEY, type MapContext } from '../../../types/mapTypes'
import { MapControlZoomDesign } from '../MapControlZoomDesign'
import type { MapControlZoomProps } from '../props'
import type {
  MapControlZoomClasses,
  MapControlZoomComponents,
  MapControlZoomExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('MapControlZoom (Integration)', () => {
  it('connects to MapContext, triggers zoomIn/zoomOut, renders zoom level, and disables at bounds', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const zoomState = ref(19)
    const zoomInSpy = vi.fn((step: number = 1) => {
      zoomState.value = Math.min(20, zoomState.value + step)
    })
    const zoomOutSpy = vi.fn((step: number = 1) => {
      zoomState.value = Math.max(0, zoomState.value - step)
    })
    const emits = vi.fn()
    const props = reactive<MapControlZoomProps>({ showLevel: true })

    const context: MapContext = {
      isReady: () => true,
      isDisabled: () => false,
      isFullscreen: () => false,
      isLocating: () => false,
      hasMarkers: () => false,
      getCenter: () => ({ latitude: 16.05, longitude: 108.2 }),
      getZoom: () => zoomState.value,
      getMinZoom: () => 0,
      getMaxZoom: () => 20,
      getMapType: () => 'roadmap',
      getBounds: () => undefined,
      getProvider: () => undefined,
      getProviderCountryCode: () => undefined,
      getMapView: () => undefined,
      zoomIn: zoomInSpy,
      zoomOut: zoomOutSpy,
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

    const ZoomChild = defineComponent({
      setup() {
        const design = new MapControlZoomDesign<
          MapControlZoomComponents,
          MapControlZoomExpose,
          MapControlZoomClasses,
          MapControlZoomProps
        >('d1.mapControlZoom', props, {
          emits,
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlZoom': true } }))
        })

        return design.render()
      }
    })

    const app = createApp(defineComponent({
      setup() {
        provide(MAP_CONTEXT_KEY, context)
        return () => h(ZoomChild)
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const buttons = host.querySelectorAll('button')
    const level = host.querySelector('.d1-mapControlZoom__level')
    expect(buttons).toHaveLength(2)
    expect(buttons[0].hasAttribute('icon')).toBe(false)
    expect(buttons[1].hasAttribute('icon')).toBe(false)
    expect(level?.textContent).toBe('19')
    expect(level?.getAttribute('aria-live')).toBe('polite')
    expect(level?.getAttribute('aria-atomic')).toBe('true')

    buttons[0].click()
    await nextTick()

    expect(zoomInSpy).toHaveBeenCalledWith(1)
    expect(emits).toHaveBeenCalledWith('zoomIn', 20)
    expect(buttons[0].disabled).toBe(true)

    buttons[1].click()
    await nextTick()

    expect(zoomOutSpy).toHaveBeenCalledWith(1)
    expect(emits).toHaveBeenCalledWith('zoomOut', 19)
  })

  it('renders connected button component with icon, buttonAttrs, and custom slots', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const receivedProps: Array<Record<string, unknown>> = []
    const MockButton = defineComponent({
      name: 'MockButton',
      props: {
        icon: { type: [String, Object], default: undefined },
        disabled: { type: Boolean, default: false },
        type: { type: String, default: undefined }
      },
      setup(buttonProps, { attrs, slots }) {
        receivedProps.push({ ...buttonProps, ...attrs })
        return () => h('button', {
          ...attrs,
          'type': buttonProps.type,
          'disabled': buttonProps.disabled,
          'data-icon': String(buttonProps.icon ?? '')
        }, slots.default?.())
      }
    })

    const props = reactive<MapControlZoomProps>({
      zoom: 10,
      showLevel: true,
      iconZoomIn: 'plus',
      iconZoomOut: 'minus',
      buttonAttrs: { 'data-custom': 'yes' }
    })

    const ZoomChild = defineComponent({
      setup() {
        const design = new MapControlZoomDesign<
          MapControlZoomComponents,
          MapControlZoomExpose,
          MapControlZoomClasses,
          MapControlZoomProps
        >('d1.mapControlZoom', props, {
          components: { button: MockButton },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlZoom': true } }))
        })

        return design.render()
      }
    })

    const app = createApp(defineComponent({
      setup() {
        return () => h(ZoomChild, null, {
          zoomIn: ({ zoom }: { zoom: number }) => h('span', { class: 'slot-in' }, `+${zoom}`),
          level: ({ zoom }: { zoom: number }) => h('span', { class: 'slot-level' }, `Z${zoom}`),
          zoomOut: ({ zoom }: { zoom: number }) => h('span', { class: 'slot-out' }, `-${zoom}`)
        })
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const buttons = host.querySelectorAll('button')
    expect(buttons).toHaveLength(2)
    expect(buttons[0].getAttribute('data-icon')).toBe('plus')
    expect(buttons[1].getAttribute('data-icon')).toBe('minus')
    expect(buttons[0].getAttribute('data-custom')).toBe('yes')
    expect(host.querySelector('.slot-in')?.textContent).toBe('+10')
    expect(host.querySelector('.slot-level')?.textContent).toBe('Z10')
    expect(host.querySelector('.slot-out')?.textContent).toBe('-10')
    expect(receivedProps).toHaveLength(2)
  })
})
