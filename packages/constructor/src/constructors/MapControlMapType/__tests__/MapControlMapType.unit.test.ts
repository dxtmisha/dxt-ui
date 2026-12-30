// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, effectScope, h, reactive, ref } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'
import type { MapType } from '@dxtmisha/maps'

import { MapContextInclude } from '../../../classes/Map/MapContextInclude'
import { ModelInclude } from '../../../classes/ModelInclude'
import { TextInclude } from '../../../classes/TextInclude'
import type { MapContext } from '../../../types/mapTypes'

import { MapControlMapType } from '../MapControlMapType'
import type { MapControlMapTypePropsBasic } from '../props'

const scopes: Array<ReturnType<typeof effectScope>> = []

afterEach(() => {
  scopes.splice(0).reverse().forEach(scope => scope.stop())
})

const MockMenu = defineComponent({
  name: 'MockMenu',
  setup() {
    return () => h('div', { class: 'mock-menu' })
  }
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

describe('MapControlMapType (Unit)', () => {
  it('resolves default and deduplicated options, ARIA, mode detection, and option/trigger binds', () => {
    const scope = effectScope()
    scopes.push(scope)

    const props = reactive<MapControlMapTypePropsBasic>({
      mode: 'menu',
      iconMapType: 'layers'
    })
    const emits = vi.fn()

    const control = scope.run(() => new MapControlMapType(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControlMapType'),
      new DesignComponents({ menu: MockMenu }),
      undefined,
      emits
    ))!

    // Lazy instantiation: context eager, model and text deferred
    expect(control.hasInstance('context')).toBe(true)
    expect(control.hasInstance('model')).toBe(false)
    expect(control.hasInstance('text')).toBe(false)

    expect(control.isButtonsMode()).toBe(false)
    expect(control.mapType).toBe('roadmap')
    expect(control.options.value.map(option => option.value)).toEqual([
      'roadmap',
      'satellite',
      'hybrid',
      'terrain'
    ])
    expect(control.options.value[0]?.selected).toBe(true)
    expect(control.menuList.value).toHaveLength(4)
    expect(control.activeLabel).toBe('Map')

    expect(control.aria).toEqual({
      'role': 'group',
      'aria-label': 'Map type'
    })
    expect(control.triggerButtonBinds).toMatchObject({
      'aria-label': 'Map type',
      'type': 'button',
      'icon': 'layers',
      'disabled': false
    })

    // Without iconMapType, aria-label is omitted so visible label serves as accessible name
    props.iconMapType = undefined
    expect(control.triggerButtonBinds['aria-label']).toBeUndefined()

    // Deduplicated custom types list and empty fallback
    props.types = ['satellite', 'terrain', 'satellite']
    expect(control.options.value.map(option => option.value)).toEqual(['satellite', 'terrain'])

    props.types = []
    expect(control.options.value).toHaveLength(4)

    // Mode switching and buttons mode bindings
    props.mode = 'buttons'
    expect(control.isButtonsMode()).toBe(true)

    const satelliteOption = control.options.value.find(option => option.value === 'satellite')!
    const optionBinds = control.getOptionButtonBinds(satelliteOption)
    expect(optionBinds).toMatchObject({
      'aria-pressed': 'false',
      'type': 'button',
      'selected': false,
      'disabled': false
    })

    ;(optionBinds.onClick as () => void)()
    expect(control.hasInstance('model')).toBe(true)
    expect(emits).toHaveBeenCalledWith('update:mapType', 'satellite')
    expect(emits).toHaveBeenCalledWith('change', 'satellite')
  })

  it('falls back to buttons mode when menu component is unregistered, validates menu selection, and blocks selection when disabled', () => {
    const scope = effectScope()
    scopes.push(scope)

    const setMapTypeSpy = vi.fn()
    const mockContext = createMockContext({
      getMapType: () => 'hybrid',
      setMapType: setMapTypeSpy
    })

    class InjectedContext extends MapContextInclude {
      constructor(propsGetter: () => Readonly<Record<string, unknown>>) {
        super(propsGetter, { contextOverride: mockContext })
      }
    }

    class CustomModel extends ModelInclude<MapType> {}
    class CustomText extends TextInclude {}

    const props = reactive<MapControlMapTypePropsBasic>({
      mode: 'menu',
      textMapHybrid: 'Composite'
    })
    const emits = vi.fn()

    const control = scope.run(() => new MapControlMapType(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControlMapType'),
      new DesignComponents({}),
      undefined,
      emits,
      {
        context: InjectedContext,
        model: CustomModel,
        text: CustomText
      }
    ))!

    expect(control.isButtonsMode()).toBe(true)
    expect(control.expose.getMapType()).toBe('hybrid')
    expect(control.activeLabel).toBe('Composite')
    expect(control.i('text')).toBeInstanceOf(CustomText)

    // Invalid menu click payload is ignored
    control.onMenuSelect({ type: 'click', value: 'unknown', detail: undefined })
    control.onMenuSelect(undefined)
    expect(setMapTypeSpy).not.toHaveBeenCalled()
    expect(emits).not.toHaveBeenCalled()

    // Valid menu click payload delegates to context, model, and change emit
    control.onMenuSelect({ type: 'click', value: 'terrain', detail: undefined })
    expect(control.i('model')).toBeInstanceOf(CustomModel)
    expect(setMapTypeSpy).toHaveBeenCalledWith('terrain')
    expect(emits).toHaveBeenCalledWith('update:mapType', 'terrain')
    expect(emits).toHaveBeenCalledWith('change', 'terrain')

    // Disabled state blocks imperative setMapType and sets aria-disabled
    props.disabled = true
    expect(control.aria['aria-disabled']).toBe('true')
    control.expose.setMapType('roadmap')
    expect(setMapTypeSpy).toHaveBeenCalledTimes(1)
  })
})
