// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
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
  type ConstrClasses
} from '@dxtmisha/functional'
import type { MapType } from '@dxtmisha/maps'

import { MAP_CONTEXT_KEY, type MapContext } from '../../../types/mapTypes'
import { MapControlMapTypeDesign } from '../MapControlMapTypeDesign'
import { MapControlMapTypeInclude } from '../MapControlMapTypeInclude'
import type { MapControlMapTypeProps } from '../props'
import type {
  MapControlMapTypeClasses,
  MapControlMapTypeComponents,
  MapControlMapTypeExpose
} from '../types'

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

function createMockMapContext(initialType: MapType = 'roadmap', disabled = false): {
  context: MapContext
  mapType: ReturnType<typeof ref<MapType>>
  setMapTypeSpy: ReturnType<typeof vi.fn>
} {
  const mapType = ref<MapType>(initialType)
  const setMapTypeSpy = vi.fn((nextType: MapType) => {
    mapType.value = nextType
  })

  const context: MapContext = {
    isReady: () => true,
    isDisabled: () => disabled,
    isFullscreen: () => false,
    isLocating: () => false,
    hasMarkers: () => false,
    getCenter: () => ({ latitude: 0, longitude: 0 }),
    getZoom: () => 12,
    getMinZoom: () => 0,
    getMaxZoom: () => 20,
    getMapType: () => mapType.value,
    getBounds: () => undefined,
    getProvider: () => undefined,
    getProviderCountryCode: () => undefined,
    getMapView: () => undefined,
    zoomIn: vi.fn(),
    zoomOut: vi.fn(),
    setZoom: vi.fn(),
    setCenter: vi.fn(),
    setMapType: setMapTypeSpy,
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

  return { context, mapType, setMapTypeSpy }
}

describe('MapControlMapType (Integration)', () => {
  it('renders localized layer buttons, deduplicates types, avoids invalid selected attribute on native buttons, and emits mapType updates', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const emits = vi.fn()
    const props = reactive<MapControlMapTypeProps>({
      mode: 'buttons',
      mapType: 'roadmap',
      types: ['roadmap', 'satellite', 'satellite', 'hybrid']
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new MapControlMapTypeDesign<
          MapControlMapTypeComponents,
          MapControlMapTypeExpose,
          MapControlMapTypeClasses,
          MapControlMapTypeProps
        >('d1.mapControlMapType', props, {
          emits,
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlMapType': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const root = host.querySelector('.d1-mapControlMapType') as HTMLDivElement
    expect(root.getAttribute('role')).toBe('group')
    expect(root.getAttribute('aria-label')).toBe('Map type')

    const buttons = host.querySelectorAll('button')
    expect(buttons).toHaveLength(3)
    expect(buttons[0].getAttribute('aria-pressed')).toBe('true')
    expect(buttons[0].hasAttribute('selected')).toBe(false)
    expect(buttons[1].textContent).toBe('Satellite')

    buttons[1].click()
    await nextTick()

    expect(emits).toHaveBeenCalledWith('update:mapType', 'satellite')
    expect(emits).toHaveBeenCalledWith('update:modelMapType', 'satellite')
    expect(emits).toHaveBeenCalledWith('change', 'satellite')

    // Reactive v-model:mapType feedback loop
    props.mapType = 'satellite'
    await nextTick()
    expect(buttons[0].getAttribute('aria-pressed')).toBe('false')
    expect(buttons[1].getAttribute('aria-pressed')).toBe('true')
  })

  it('renders menu mode with disableFocusReturn forwarded, handles menu item clicks, and respects WCAG 2.5.3 trigger label', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const emits = vi.fn()
    let capturedMenuProps: Record<string, unknown> = {}

    const MockMenu = defineComponent({
      props: {
        list: Array,
        selected: String,
        roleList: String,
        roleItem: String,
        disabled: Boolean,
        disableFocusReturn: Boolean,
        onClickLite: Function
      },
      setup(menuProps, { slots }) {
        return () => {
          capturedMenuProps = { ...menuProps }
          return h('div', { class: 'mock-menu' }, [
            slots.control?.({
              binds: {
                'id': 'trigger-1',
                'aria-haspopup': 'menu',
                'aria-expanded': 'false'
              }
            }),
            h('button', {
              'type': 'button',
              'data-testid': 'pick-terrain',
              'onClick': () => menuProps.onClickLite?.({ type: 'click', value: 'terrain', detail: undefined })
            }, 'Pick Terrain'),
            h('button', {
              'type': 'button',
              'data-testid': 'pick-invalid',
              'onClick': () => menuProps.onClickLite?.({ type: 'click', value: 'invalid', detail: undefined })
            }, 'Pick Invalid')
          ])
        }
      }
    })

    const MockButton = defineComponent({
      props: {
        icon: String,
        disabled: Boolean,
        type: String
      },
      setup(buttonProps, { attrs, slots }) {
        return () => h('button', {
          ...attrs,
          'type': buttonProps.type,
          'disabled': buttonProps.disabled,
          'data-icon': buttonProps.icon ?? ''
        }, slots.default?.())
      }
    })

    const props = reactive<MapControlMapTypeProps>({
      mode: 'menu',
      modelMapType: 'hybrid',
      iconMapType: 'layers',
      disableFocusReturn: true
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new MapControlMapTypeDesign<
          MapControlMapTypeComponents,
          MapControlMapTypeExpose,
          MapControlMapTypeClasses,
          MapControlMapTypeProps
        >('d1.mapControlMapType', props, {
          emits,
          components: { menu: MockMenu, button: MockButton },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlMapType': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(capturedMenuProps.roleList).toBe('menu')
    expect(capturedMenuProps.roleItem).toBe('menuitemradio')
    expect(capturedMenuProps.selected).toBe('hybrid')
    expect(capturedMenuProps.disableFocusReturn).toBe(true)

    const triggerButton = host.querySelector('#trigger-1') as HTMLButtonElement
    expect(triggerButton.getAttribute('aria-label')).toBe('Map type')
    expect(triggerButton.getAttribute('aria-haspopup')).toBe('menu')

    // Clearing iconMapType switches to visible text label without conflicting aria-label
    props.iconMapType = undefined
    await nextTick()
    expect(triggerButton.textContent).toBe('Hybrid')
    expect(triggerButton.hasAttribute('aria-label')).toBe(false)

    // Invalid value is ignored
    ;(host.querySelector('[data-testid="pick-invalid"]') as HTMLButtonElement).click()
    await nextTick()
    expect(emits).not.toHaveBeenCalled()

    // Valid value updates emits
    ;(host.querySelector('[data-testid="pick-terrain"]') as HTMLButtonElement).click()
    await nextTick()
    expect(emits).toHaveBeenCalledWith('update:mapType', 'terrain')
    expect(emits).toHaveBeenCalledWith('change', 'terrain')
  })

  it('syncs with injected MapContext, supports expose API, and blocks selection when disabled', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const { context, setMapTypeSpy } = createMockMapContext('satellite', false)
    const emits = vi.fn()
    const props = reactive<MapControlMapTypeProps>({ mode: 'buttons' })
    let exposedApi: MapControlMapTypeExpose | undefined

    const Child = defineComponent({
      setup() {
        const design = new MapControlMapTypeDesign<
          MapControlMapTypeComponents,
          MapControlMapTypeExpose,
          MapControlMapTypeClasses,
          MapControlMapTypeProps
        >('d1.mapControlMapType', props, {
          emits,
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlMapType': true } }))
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

    expect(exposedApi?.getMapType()).toBe('satellite')

    exposedApi?.setMapType('terrain')
    await nextTick()
    expect(setMapTypeSpy).toHaveBeenCalledWith('terrain')
    expect(exposedApi?.getMapType()).toBe('terrain')

    // Disabled state blocks selection
    props.disabled = true
    await nextTick()
    emits.mockClear()
    setMapTypeSpy.mockClear()

    exposedApi?.setMapType('roadmap')
    await nextTick()
    expect(setMapTypeSpy).not.toHaveBeenCalled()
    expect(emits).not.toHaveBeenCalled()
  })

  it('MapControlMapTypeInclude checks component registration and resolves binds', () => {
    const naming = new DesignName('d1.mapControls')
    const MockControl = defineComponent({ render: () => h('div') })
    const components = new DesignComponents({ mapControlMapType: MockControl })
    const emptyComponents = new DesignComponents({})

    const props = reactive({
      mapControlMapTypeAttrs: { mode: 'buttons' as const }
    })

    const includeRegistered = new MapControlMapTypeInclude(props, naming, components)
    const includeMissing = new MapControlMapTypeInclude(props, naming, emptyComponents)

    expect(includeRegistered.is).toBe(true)
    expect(includeMissing.is).toBe(false)
    expect(includeRegistered.binds.value.mode).toBe('buttons')
    expect(includeRegistered.render()).toHaveLength(1)
    expect(includeMissing.render()).toHaveLength(0)
  })
})
