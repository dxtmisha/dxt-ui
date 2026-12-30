// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, provide, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'

import { MAP_CONTEXT_KEY, type MapContext } from '../../../types/mapTypes'
import { MapControlsDesign } from '../MapControlsDesign'
import type { MapControlsProps } from '../props'
import type {
  MapControlsClasses,
  MapControlsComponents,
  MapControlsExpose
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
    hasMarkers: () => true,
    getCenter: () => ({ latitude: 16.05, longitude: 108.2 }),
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

describe('MapControls (Integration)', () => {
  it('renders native fallback fitMarkers and fullscreen buttons without leaking icon or selected HTML attributes and supports custom slot projection', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const fitMarkersSpy = vi.fn()
    const toggleFullscreenSpy = vi.fn(async () => {})
    const emits = vi.fn()
    const contextState = reactive({
      disabled: false,
      fullscreen: false
    })
    const props = reactive<MapControlsProps>({
      showZoom: false,
      showFitMarkers: true,
      showFullscreen: true,
      iconFitMarkers: 'fit_screen',
      iconFullscreen: 'fullscreen',
      iconFullscreenExit: 'fullscreen_exit'
    })

    const context = createMockContext({
      isDisabled: () => contextState.disabled,
      isFullscreen: () => contextState.fullscreen,
      fitMarkers: fitMarkersSpy,
      toggleFullscreen: toggleFullscreenSpy
    })

    const ControlsChild = defineComponent({
      setup() {
        const design = new MapControlsDesign<
          MapControlsComponents,
          MapControlsExpose,
          MapControlsClasses,
          MapControlsProps
        >('d1.mapControls', props, {
          emits,
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControls': true } }))
        })

        return design.render()
      }
    })

    const app = createApp(defineComponent({
      setup() {
        provide(MAP_CONTEXT_KEY, context)
        return () => h(ControlsChild)
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const toolbar = host.querySelector('[role="toolbar"]')
    const buttons = host.querySelectorAll('button')
    expect(toolbar).not.toBeNull()
    expect(buttons).toHaveLength(2)

    // Native button fallback must not leak component-only props (`icon`, `selected`) into DOM
    expect(buttons[0].hasAttribute('icon')).toBe(false)
    expect(buttons[1].hasAttribute('icon')).toBe(false)
    expect(buttons[1].hasAttribute('selected')).toBe(false)
    expect(buttons[1].getAttribute('aria-pressed')).toBe('false')

    buttons[0].click()
    buttons[1].click()
    await nextTick()

    expect(fitMarkersSpy).toHaveBeenCalledTimes(1)
    expect(toggleFullscreenSpy).toHaveBeenCalledTimes(1)
    expect(emits).toHaveBeenCalledWith('fitMarkers')
    expect(emits).toHaveBeenCalledWith('fullscreenToggle', true)

    // Fullscreen state updates label and aria-pressed reactively
    contextState.fullscreen = true
    await nextTick()
    expect(buttons[1].getAttribute('aria-pressed')).toBe('true')
    expect(buttons[1].getAttribute('aria-label')).toBe('Exit fullscreen')
    expect(buttons[1].textContent).toBe('Exit fullscreen')

    // Custom slot projection receives reactive `{ disabled, isFullscreen }`
    const customHost = document.createElement('div')
    document.body.appendChild(customHost)
    cleanups.push(() => customHost.remove())

    const receivedSlotProps: Array<{ disabled: boolean, isFullscreen: boolean }> = []
    const customApp = createApp(defineComponent({
      setup() {
        provide(MAP_CONTEXT_KEY, context)
        return () => h(ControlsChild, null, {
          default: (slotProps: { disabled: boolean, isFullscreen: boolean }) => {
            receivedSlotProps.push({ ...slotProps })
            return [h('button', { type: 'button', class: 'custom-btn' }, 'Custom')]
          }
        })
      }
    }))

    customApp.mount(customHost)
    cleanups.push(() => customApp.unmount())
    await nextTick()

    expect(customHost.querySelector('.custom-btn')?.textContent).toBe('Custom')
    expect(customHost.querySelectorAll('button')).toHaveLength(1)
    expect(receivedSlotProps.at(-1)).toEqual({ disabled: false, isFullscreen: true })
  })

  it('renders connected button component with icon, selected, buttonAttrs, and compMod', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const MockButton = defineComponent({
      props: {
        icon: String,
        selected: Boolean,
        size: String,
        secondary: Boolean,
        disabled: Boolean
      },
      setup(buttonProps, { attrs }) {
        return () => h('button', {
          ...attrs,
          'type': 'button',
          'class': ['mock-button', attrs.class],
          'data-icon': buttonProps.icon,
          'data-selected': String(Boolean(buttonProps.selected)),
          'data-size': buttonProps.size,
          'data-secondary': String(Boolean(buttonProps.secondary)),
          'disabled': buttonProps.disabled
        })
      }
    })

    const props = reactive<MapControlsProps>({
      showZoom: false,
      showFitMarkers: true,
      showFullscreen: true,
      iconFitMarkers: 'fit_screen',
      iconFullscreen: 'fullscreen',
      buttonAttrs: {
        size: 'sm'
      }
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new MapControlsDesign<
          MapControlsComponents,
          MapControlsExpose,
          MapControlsClasses,
          MapControlsProps
        >('d1.mapControls', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControls': true } })),
          components: {
            button: MockButton
          },
          compMod: {
            fitMarkers: { secondary: true },
            fullscreen: { secondary: true }
          }
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const buttons = host.querySelectorAll('.mock-button')
    expect(buttons).toHaveLength(2)
    expect(buttons[0].getAttribute('data-icon')).toBe('fit_screen')
    expect(buttons[0].getAttribute('data-size')).toBe('sm')
    expect(buttons[0].getAttribute('data-secondary')).toBe('true')
    expect(buttons[1].getAttribute('data-icon')).toBe('fullscreen')
    expect(buttons[1].getAttribute('data-selected')).toBe('false')
    expect(buttons[1].getAttribute('data-secondary')).toBe('true')
  })

  it('groups zoom, geolocation, and mapType in a horizontal primary row and reactively toggles all show* controls off and back on', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const receivedZoomDirection: Array<string | undefined> = []
    const MockZoom = defineComponent({
      props: { direction: String },
      setup(zoomProps) {
        return () => {
          receivedZoomDirection.push(zoomProps.direction)
          return h('div', { 'class': 'mock-zoom', 'data-direction': zoomProps.direction }, 'Zoom')
        }
      }
    })
    const MockGeolocation = defineComponent({
      setup() {
        return () => h('div', { class: 'mock-geolocation' }, 'Geo')
      }
    })
    const MockMapType = defineComponent({
      setup() {
        return () => h('div', { class: 'mock-map-type' }, 'Layers')
      }
    })
    const MockScale = defineComponent({
      setup() {
        return () => h('div', { class: 'mock-scale' }, 'Scale')
      }
    })

    const props = reactive<MapControlsProps>({
      showZoom: true,
      showGeolocation: true,
      showMapType: true,
      showScale: true,
      showFitMarkers: true,
      showFullscreen: true
    })

    const ControlsChild = defineComponent({
      setup() {
        const design = new MapControlsDesign<
          MapControlsComponents,
          MapControlsExpose,
          MapControlsClasses,
          MapControlsProps
        >('d1.mapControls', props, {
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControls': true } })),
          components: {
            mapControlZoom: MockZoom,
            mapControlGeolocation: MockGeolocation,
            mapControlMapType: MockMapType,
            mapControlScale: MockScale
          }
        })

        return design.render()
      }
    })

    const app = createApp(ControlsChild)
    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const primaryRow = host.querySelector('.d1-mapControls__item')
    expect(primaryRow).not.toBeNull()
    expect(primaryRow?.querySelector('.mock-zoom')?.getAttribute('data-direction')).toBe('horizontal')
    expect(primaryRow?.querySelector('.mock-geolocation')).not.toBeNull()
    expect(primaryRow?.querySelector('.mock-map-type')).not.toBeNull()
    expect(receivedZoomDirection).toContain('horizontal')

    const toolbar = host.querySelector('[role="toolbar"]')
    expect(toolbar?.children).toHaveLength(4)
    expect(toolbar?.children[0]).toBe(primaryRow)
    expect(toolbar?.children[1].tagName).toBe('BUTTON')
    expect(toolbar?.children[2].tagName).toBe('BUTTON')
    expect(toolbar?.children[3].classList.contains('mock-scale')).toBe(true)

    // Reactive toggle true -> false must unmount all child controls and remove empty primary wrapper
    props.showZoom = false
    props.showGeolocation = false
    props.showMapType = false
    props.showScale = false
    await nextTick()

    expect(host.querySelector('.mock-zoom')).toBeNull()
    expect(host.querySelector('.mock-geolocation')).toBeNull()
    expect(host.querySelector('.mock-map-type')).toBeNull()
    expect(host.querySelector('.mock-scale')).toBeNull()
    expect(host.querySelector('.d1-mapControls__item')).toBeNull()
    expect(toolbar?.children).toHaveLength(2)

    // Reactive toggle false -> true restores controls cleanly and respects mapControlZoomAttrs override
    props.mapControlZoomAttrs = { direction: 'vertical' }
    props.showZoom = true
    props.showScale = true
    await nextTick()

    expect(host.querySelector('.d1-mapControls__item')).not.toBeNull()
    expect(host.querySelector('.mock-zoom')?.getAttribute('data-direction')).toBe('vertical')
    expect(host.querySelector('.mock-scale')).not.toBeNull()
  })
})
