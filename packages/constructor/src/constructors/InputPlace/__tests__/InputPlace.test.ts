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
import type { InputPlaceProps } from '../props'
import type {
  InputPlaceClasses,
  InputPlaceComponents,
  InputPlaceExpose
} from '../types'

class MockPlace extends PlaceAbstract<MapPlaceData> {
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

const HANOI_DATA: MapPlaceData = {
  id: 'hanoi-1',
  name: 'Hanoi',
  formattedAddress: 'Hanoi, Vietnam',
  country: 'Vietnam',
  countryCode: 'VN',
  region: 'Hanoi',
  city: 'Hanoi',
  district: 'Hoan Kiem',
  street: 'Dinh Tien Hoang',
  houseNumber: '1',
  postalCode: '100000',
  coordinates: { latitude: 21.0285, longitude: 105.8542 },
  types: ['locality']
}

const MockField = defineComponent({
  name: 'MockField',
  props: {
    loading: Boolean,
    onClear: Function
  },
  setup(props, { slots }) {
    return () => h('div', { 'class': 'mock-field', 'data-loading': String(Boolean(props.loading)) }, [
      slots.default?.({ id: 'place-input', className: 'field-input', binds: {} }),
      slots.trailing?.({})
    ])
  }
})

const MockMenu = defineComponent({
  name: 'MockMenu',
  props: {
    list: { type: Array, default: () => [] },
    onClickLite: Function
  },
  setup(props, { slots, expose }) {
    const open = ref(false)
    expose({
      getId: () => 'place-listbox',
      getOpen: () => open.value,
      toOpen: () => { open.value = true },
      toClose: () => { open.value = false },
      next: () => undefined,
      previous: () => undefined
    })

    return () => h('div', { 'class': 'mock-menu', 'data-open': String(open.value) }, [
      slots.control?.({
        class: 'd1-window__control window--mock',
        binds: {
          class: 'd1-window__control window--mock',
          onKeydown: (event: KeyboardEvent) => {
            if (event.key === ' ') {
              event.preventDefault()
            }
          }
        }
      }),
      open.value
        ? h('ul', { id: 'place-listbox', role: 'listbox' }, (props.list as Array<Record<string, unknown>>).map(item =>
            h('li', { key: String(item.index) }, [
              h('button', {
                type: 'button',
                role: 'option',
                onClick: () => {
                  props.onClickLite?.(item)
                  open.value = false
                }
              }, String(item.label))
            ])))
        : null
    ])
  }
})

const cleanups: Array<() => void> = []

afterEach(() => {
  vi.useRealTimers()
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('InputPlace (Integration)', () => {
  it('debounces typing, sends hidden country prefix to placesService, opens dropdown, and emits string value + place object', async () => {
    vi.useFakeTimers()

    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const suggestion: PlaceSuggestion = {
      id: 'hanoi-1',
      title: 'Hanoi',
      subtitle: 'Vietnam',
      fullText: 'Hanoi, Vietnam'
    }
    const placesService: PlacesServiceContract = {
      autocomplete: vi.fn(async () => [suggestion]),
      getPlaceById: vi.fn(async () => new MockPlace(HANOI_DATA)),
      geocode: vi.fn(async () => HANOI_DATA.coordinates),
      reverseGeocode: vi.fn(async () => new MockPlace(HANOI_DATA)),
      searchAddresses: vi.fn(async () => []),
      searchCities: vi.fn(async () => []),
      searchCountries: vi.fn(async () => []),
      searchNearby: vi.fn(async () => []),
      searchPlaces: vi.fn(async () => []),
      searchRegions: vi.fn(async () => [])
    }

    const emits = vi.fn()
    const props = reactive<InputPlaceProps>({
      placeType: 'city',
      country: 'Vietnam',
      countryCode: 'VN',
      delay: 200,
      minQuery: 2,
      placesService
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new InputPlaceDesign<
          InputPlaceComponents,
          InputPlaceExpose,
          InputPlaceClasses,
          InputPlaceProps
        >('d1.inputPlace', props, {
          emits,
          components: { field: MockField, menu: MockMenu },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-inputPlace': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const input = host.querySelector('input') as HTMLInputElement
    expect(input).not.toBeNull()
    expect(input.getAttribute('role')).toBe('combobox')
    expect(input.getAttribute('aria-autocomplete')).toBe('list')
    expect(input.getAttribute('data-menu-control')).toBe('1')
    expect(input.className).toContain('window--mock')

    const spaceEvent = new KeyboardEvent('keydown', { key: ' ', cancelable: true })
    input.dispatchEvent(spaceEvent)
    expect(spaceEvent.defaultPrevented).toBe(false)

    input.value = 'Han'
    input.dispatchEvent(new Event('input'))
    await nextTick()

    expect(placesService.autocomplete).not.toHaveBeenCalled()

    await vi.advanceTimersByTimeAsync(200)
    await nextTick()

    expect(placesService.autocomplete).toHaveBeenCalledWith(
      'Vietnam, Han',
      expect.objectContaining({ countryCode: 'VN', type: 'city' })
    )
    expect(input.value).toBe('Han')

    const optionButton = host.querySelector('button[role="option"]') as HTMLButtonElement
    expect(optionButton).not.toBeNull()
    expect(optionButton.textContent).toBe('Hanoi')

    optionButton.click()
    await vi.runAllTimersAsync()
    await nextTick()

    expect(placesService.getPlaceById).toHaveBeenCalledWith('hanoi-1', undefined)
    expect(input.value).toBe('Hanoi')
    expect(emits).toHaveBeenCalledWith('update:modelValue', 'Hanoi')
    expect(emits).toHaveBeenCalledWith('update:place', HANOI_DATA)
    expect(emits).toHaveBeenCalledWith('update:coordinates', HANOI_DATA.coordinates)
    expect(emits).toHaveBeenCalledWith(
      'select',
      expect.objectContaining({
        value: 'Hanoi',
        data: HANOI_DATA,
        coordinates: HANOI_DATA.coordinates
      })
    )
  })

  it('preserves user-typed text in object v-model mode when parent reacts to update:modelValue(undefined) and clears state on external reset', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const placesService: PlacesServiceContract = {
      autocomplete: vi.fn(async () => []),
      getPlaceById: vi.fn(async () => new MockPlace(HANOI_DATA)),
      geocode: vi.fn(async () => HANOI_DATA.coordinates),
      reverseGeocode: vi.fn(async () => new MockPlace(HANOI_DATA)),
      searchAddresses: vi.fn(async () => []),
      searchCities: vi.fn(async () => []),
      searchCountries: vi.fn(async () => []),
      searchNearby: vi.fn(async () => []),
      searchPlaces: vi.fn(async () => []),
      searchRegions: vi.fn(async () => [])
    }

    const props = reactive<InputPlaceProps>({
      placeType: 'city',
      valueMode: 'object',
      modelValue: HANOI_DATA,
      place: HANOI_DATA,
      coordinates: HANOI_DATA.coordinates,
      delay: 200,
      placesService
    })

    let exposed!: InputPlaceExpose

    const emits = vi.fn((event: string, payload: unknown) => {
      if (event === 'update:modelValue') {
        props.modelValue = payload as InputPlaceProps['modelValue']
      } else if (event === 'update:place') {
        props.place = payload as InputPlaceProps['place']
      } else if (event === 'update:coordinates') {
        props.coordinates = payload as InputPlaceProps['coordinates']
      }
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new InputPlaceDesign<
          InputPlaceComponents,
          InputPlaceExpose,
          InputPlaceClasses,
          InputPlaceProps
        >('d1.inputPlace', props, {
          emits,
          components: { field: MockField, menu: MockMenu },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-inputPlace': true } }))
        })

        exposed = design.expose() as InputPlaceExpose
        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const input = host.querySelector('input') as HTMLInputElement
    expect(input.value).toBe('Hanoi')

    // User edits text via Backspace — emits undefined to parent, must NOT erase input
    input.value = 'Hano'
    input.dispatchEvent(new Event('input'))
    await nextTick()

    expect(props.modelValue).toBeUndefined()
    expect(input.value).toBe('Hano')
    expect(exposed.placeData.value).toBeUndefined()
    expect(exposed.coordinates.value).toBeUndefined()

    // External programmatic assignment then external reset must clear all state including coordinates
    props.modelValue = HANOI_DATA
    props.place = HANOI_DATA
    props.coordinates = HANOI_DATA.coordinates
    await nextTick()
    expect(input.value).toBe('Hanoi')
    expect(exposed.coordinates.value).toEqual(HANOI_DATA.coordinates)

    props.modelValue = undefined
    props.place = undefined
    props.coordinates = undefined
    await nextTick()

    expect(input.value).toBe('')
    expect(exposed.placeData.value).toBeUndefined()
    expect(exposed.coordinates.value).toBeUndefined()

    // Programmatic clear() in object mode resets modelValue, place, coordinates, and input text
    props.modelValue = HANOI_DATA
    props.place = HANOI_DATA
    props.coordinates = HANOI_DATA.coordinates
    await nextTick()
    expect(input.value).toBe('Hanoi')

    exposed.clear()
    await nextTick()

    expect(props.modelValue).toBeUndefined()
    expect(props.place).toBeUndefined()
    expect(props.coordinates).toBeUndefined()
    expect(input.value).toBe('')
  })

  it('stops Escape propagation when closing an open dropdown so enclosing modals stay open', async () => {
    vi.useFakeTimers()

    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const suggestion: PlaceSuggestion = {
      id: 'hanoi-1',
      title: 'Hanoi',
      subtitle: 'Vietnam',
      fullText: 'Hanoi, Vietnam'
    }
    const placesService: PlacesServiceContract = {
      autocomplete: vi.fn(async () => [suggestion]),
      getPlaceById: vi.fn(async () => new MockPlace(HANOI_DATA)),
      geocode: vi.fn(async () => HANOI_DATA.coordinates),
      reverseGeocode: vi.fn(async () => new MockPlace(HANOI_DATA)),
      searchAddresses: vi.fn(async () => []),
      searchCities: vi.fn(async () => []),
      searchCountries: vi.fn(async () => []),
      searchNearby: vi.fn(async () => []),
      searchPlaces: vi.fn(async () => []),
      searchRegions: vi.fn(async () => [])
    }

    const props = reactive<InputPlaceProps>({
      placeType: 'city',
      delay: 0,
      placesService
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new InputPlaceDesign<
          InputPlaceComponents,
          InputPlaceExpose,
          InputPlaceClasses,
          InputPlaceProps
        >('d1.inputPlace', props, {
          components: { field: MockField, menu: MockMenu },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-inputPlace': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const input = host.querySelector('input') as HTMLInputElement
    input.value = 'Han'
    input.dispatchEvent(new Event('input'))
    await vi.runAllTimersAsync()
    await nextTick()

    const hostEscapeSpy = vi.fn()
    host.addEventListener('keydown', hostEscapeSpy)

    const escapeEvent = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
    input.dispatchEvent(escapeEvent)
    await nextTick()

    expect(escapeEvent.defaultPrevented).toBe(true)
    expect(hostEscapeSpy).not.toHaveBeenCalled()
  })
})
