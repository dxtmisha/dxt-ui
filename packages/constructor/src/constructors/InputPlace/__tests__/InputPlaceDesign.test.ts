// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive, ref } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'
import {
  PlaceAbstract,
  type MapPlaceData,
  type PlacesServiceContract,
  type PlaceSuggestion
} from '@dxtmisha/maps'

import { InputPlaceDesign } from '../InputPlaceDesign'
import { defaultsInputPlace, type InputPlaceProps } from '../props'
import type {
  InputPlaceClasses,
  InputPlaceComponents,
  InputPlaceExpose
} from '../types'

class StubDesignPlace extends PlaceAbstract<MapPlaceData> {
  protected readId(): string { return this.item?.id ?? '' }
  protected readName(): string { return this.item?.name ?? '' }
  protected readFormattedAddress(): string { return this.item?.formattedAddress ?? '' }
  protected readCountry(): string { return this.item?.country ?? '' }
  protected readCountryCode(): string { return this.item?.countryCode ?? '' }
  protected readRegion(): string { return this.item?.region ?? '' }
  protected readCity(): string { return this.item?.city ?? '' }
  protected override readDistrict(): string { return this.item?.district ?? '' }
  protected override readStreet(): string { return this.item?.street ?? '' }
  protected override readHouseNumber(): string { return this.item?.houseNumber ?? '' }
  protected override readPostalCode(): string { return this.item?.postalCode ?? '' }
  protected readCoordinates() { return this.item?.coordinates }
  protected override readBounds() { return this.item?.bounds }
  protected override readTypes(): readonly string[] { return this.item?.types ?? [] }
}

const DA_NANG_PLACE: MapPlaceData = {
  id: 'dn-design',
  name: 'Da Nang',
  formattedAddress: 'Da Nang, Vietnam',
  country: 'Vietnam',
  countryCode: 'VN',
  region: 'Da Nang',
  city: 'Da Nang',
  district: 'Hai Chau',
  street: 'Bach Dang',
  houseNumber: '42',
  postalCode: '550000',
  coordinates: { latitude: 16.0544, longitude: 108.2022 },
  types: ['locality']
}

const MockField = defineComponent({
  name: 'MockField',
  inheritAttrs: false,
  props: {
    validationMessage: String,
    focus: Boolean,
    loading: Boolean
  },
  setup(componentProps, { attrs, slots }) {
    return () => h(
      'div',
      {
        'class': ['mock-field', attrs.class],
        'style': attrs.style,
        'data-testid': attrs['data-testid'],
        'data-validation': componentProps.validationMessage ?? '',
        'data-focus': String(Boolean(componentProps.focus))
      },
      [
        slots.label ? h('div', { class: 'slot-label' }, slots.label({})) : null,
        slots.leading ? h('div', { class: 'slot-leading' }, slots.leading({})) : null,
        slots.prefix ? h('div', { class: 'slot-prefix' }, slots.prefix({})) : null,
        slots.default?.({
          id: 'input-place-id',
          className: 'd1-field__body__input',
          binds: {
            id: 'input-place-id',
            class: 'd1-field__body__input'
          }
        }),
        slots.suffix ? h('div', { class: 'slot-suffix' }, slots.suffix({})) : null,
        slots.trailing ? h('div', { class: 'slot-trailing' }, slots.trailing({})) : null,
        slots.caption ? h('div', { class: 'slot-caption' }, slots.caption({})) : null
      ]
    )
  }
})

const MockMenu = defineComponent({
  name: 'MockMenu',
  inheritAttrs: false,
  props: {
    list: { type: Array, default: () => [] }
  },
  setup(_componentProps, { attrs, slots, expose }) {
    const open = ref(false)
    expose({
      getId: () => 'design-listbox',
      getOpen: () => open.value,
      toOpen: () => { open.value = true },
      toClose: () => { open.value = false },
      next: () => undefined,
      previous: () => undefined
    })

    return () => h(
      'div',
      {
        'class': ['mock-menu', attrs.class],
        'data-menu-aria-label': attrs['aria-label'],
        'data-menu-aria-labelledby': attrs['aria-labelledby']
      },
      slots.control?.({
        class: 'mock-menu__control',
        classesWindow: {
          controlOpenOnly: 'mock-window-control'
        },
        binds: {}
      })
    )
  }
})

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
  vi.restoreAllMocks()
})

function createMockPlacesService(suggestions: PlaceSuggestion[] = []): PlacesServiceContract {
  return {
    autocomplete: vi.fn(async () => suggestions),
    getPlaceById: vi.fn(async () => new StubDesignPlace(DA_NANG_PLACE)),
    geocode: vi.fn(async () => DA_NANG_PLACE.coordinates),
    reverseGeocode: vi.fn(async () => new StubDesignPlace(DA_NANG_PLACE)),
    searchAddresses: vi.fn(async () => []),
    searchCities: vi.fn(async () => []),
    searchCountries: vi.fn(async () => []),
    searchNearby: vi.fn(async () => []),
    searchPlaces: vi.fn(async () => []),
    searchRegions: vi.fn(async () => [])
  }
}

async function mountInputPlaceDesign(
  initialProps: InputPlaceProps = {},
  options: {
    withMenu?: boolean
    extraAttrs?: Record<string, unknown>
    slots?: Record<string, () => unknown>
  } = {}
) {
  const props = reactive<InputPlaceProps>({
    ...(defaultsInputPlace as InputPlaceProps),
    ...initialProps
  })
  let exposed!: InputPlaceExpose

  const Inner = defineComponent({
    inheritAttrs: false,
    setup(_props, { expose }) {
      const components: InputPlaceComponents = options.withMenu === false
        ? { field: MockField }
        : { field: MockField, menu: MockMenu }

      const design = new InputPlaceDesign<
        InputPlaceComponents,
        InputPlaceExpose,
        InputPlaceClasses,
        InputPlaceProps
      >(
        'd1.inputPlace',
        props,
        {
          classes: computed<ConstrClasses>(() => ({
            main: { 'd1-inputPlace': true }
          })),
          components
        }
      )

      exposed = design.expose()
      expose(exposed)
      return design.render()
    }
  })

  const Host = defineComponent({
    setup() {
      return () => h(Inner, options.extraAttrs ?? {}, options.slots)
    }
  })

  const container = document.createElement('div')
  document.body.appendChild(container)
  const app = createApp(Host)
  app.mount(container)
  cleanups.push(() => {
    app.unmount()
    container.remove()
  })
  await nextTick()

  return {
    container,
    props,
    exposed
  }
}

describe('InputPlaceDesign', () => {
  it('merges external attrs/class/style, forwards ARIA labels to Menu, and projects Field slots', async () => {
    const { container } = await mountInputPlaceDesign(
      {
        label: 'City',
        placeholder: 'Search city...'
      },
      {
        extraAttrs: {
          'class': 'external-place-class',
          'style': 'margin-bottom: 12px;',
          'data-testid': 'place-root',
          'aria-label': 'Custom city combobox',
          'aria-labelledby': 'heading-city'
        },
        slots: {
          label: () => [h('strong', 'Slot Label')],
          leading: () => [h('span', 'LEAD')],
          prefix: () => [h('span', 'PRE')],
          suffix: () => [h('span', 'SUF')],
          trailing: () => [h('span', 'TRAIL')],
          caption: () => [h('span', 'CAP')]
        }
      }
    )

    const root = container.querySelector('[data-testid="place-root"]') as HTMLElement
    expect(root).not.toBeNull()
    expect(root.classList.contains('d1-inputPlace')).toBe(true)
    expect(root.classList.contains('external-place-class')).toBe(true)
    expect(root.style.marginBottom).toBe('12px')

    const menu = container.querySelector('.mock-menu') as HTMLElement
    expect(menu).not.toBeNull()
    expect(menu.classList.contains('d1-inputPlace__menu')).toBe(true)
    expect(menu.getAttribute('data-menu-aria-label')).toBe('Custom city combobox')
    expect(menu.getAttribute('data-menu-aria-labelledby')).toBe('heading-city')

    const input = container.querySelector('input') as HTMLInputElement
    expect(input).not.toBeNull()
    expect(input.id).toBe('input-place-id')
    expect(input.getAttribute('role')).toBe('combobox')
    expect(input.getAttribute('aria-autocomplete')).toBe('list')
    expect(input.getAttribute('aria-haspopup')).toBe('listbox')
    expect(input.getAttribute('aria-expanded')).toBe('false')
    expect(input.classList.contains('d1-inputPlace__input')).toBe(true)
    expect(input.classList.contains('mock-menu__control')).toBe(true)
    expect(input.classList.contains('mock-window-control')).toBe(true)
    expect(input.placeholder).toBe('Search city...')

    expect(container.querySelector('.slot-label')?.textContent).toBe('Slot Label')
    expect(container.querySelector('.slot-leading')?.textContent).toBe('LEAD')
    expect(container.querySelector('.slot-prefix')?.textContent).toBe('PRE')
    expect(container.querySelector('.slot-suffix')?.textContent).toBe('SUF')
    expect(container.querySelector('.slot-trailing')?.textContent).toBe('TRAIL')
    expect(container.querySelector('.slot-caption')?.textContent).toBe('CAP')
  })

  it('falls back to rendering the native combobox input directly when menu component is not registered', async () => {
    const { container } = await mountInputPlaceDesign(
      {
        label: 'City'
      },
      {
        withMenu: false
      }
    )

    expect(container.querySelector('.mock-menu')).toBeNull()

    const input = container.querySelector('input') as HTMLInputElement
    expect(input).not.toBeNull()
    expect(input.getAttribute('role')).toBe('combobox')
    expect(input.classList.contains('d1-inputPlace__input')).toBe(true)
  })

  it('exposes search, setValue, clear, getServerQuery, validation, and focus APIs cleanly', async () => {
    const suggestion: PlaceSuggestion = {
      id: 'dn-design',
      title: 'Da Nang',
      subtitle: 'Vietnam',
      fullText: 'Da Nang, Vietnam'
    }
    const placesService = createMockPlacesService([suggestion])

    const { container, exposed } = await mountInputPlaceDesign({
      country: 'Vietnam',
      required: true,
      validationMessage: 'City is required',
      placesService
    })

    expect(exposed.checkValidity()).toBe(false)
    expect(exposed.getValidationMessage()).toBe('City is required')
    expect(container.querySelector('.mock-field')?.getAttribute('data-validation')).toBe('City is required')
    expect(exposed.getServerQuery('Da')).toBe('Vietnam, Da')

    const results = await exposed.search('Da')
    await nextTick()
    expect(results).toEqual([suggestion])
    expect(exposed.suggestions.value).toEqual([suggestion])

    exposed.setValue('Hanoi')
    await nextTick()
    expect(exposed.getValue()).toBe('Hanoi')

    const input = container.querySelector('input') as HTMLInputElement
    const focusSpy = vi.spyOn(input, 'focus')
    exposed.toFocus()
    expect(focusSpy).toHaveBeenCalledTimes(1)

    exposed.clear()
    await nextTick()
    expect(exposed.getValue()).toBe('')
    expect(exposed.suggestions.value).toEqual([])
  })
})
