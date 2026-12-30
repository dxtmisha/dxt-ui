// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, reactive } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'
import {
  PlaceAbstract,
  type MapPlaceData
} from '@dxtmisha/maps'

import type { MapGeolocationContract } from '../../../types/mapTypes'

import { InputAddressDesign } from '../InputAddressDesign'
import type { InputAddressProps } from '../props'
import type {
  InputAddressClasses,
  InputAddressComponents,
  InputAddressExpose
} from '../types'

class MockAddressPlace extends PlaceAbstract<MapPlaceData> {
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

const MockField = defineComponent({
  props: {
    loading: Boolean
  },
  setup(props, { slots }) {
    return () => h('div', { 'class': 'mock-field', 'data-loading': String(Boolean(props.loading)) }, [
      slots.default?.({ id: 'addr-input', className: 'field-input', binds: {} }),
      slots.trailing
        ? h('div', { class: 'mock-trailing' }, slots.trailing({ id: 'addr-input', className: 'field-input', binds: {} }))
        : null
    ])
  }
})

const MockButton = defineComponent({
  props: {
    icon: String,
    loading: Boolean,
    disabled: Boolean,
    type: String,
    onClick: Function
  },
  setup(props, { attrs }) {
    return () => h('button', {
      'type': props.type ?? 'button',
      'disabled': props.disabled,
      'data-icon': props.icon,
      'data-loading': String(Boolean(props.loading)),
      ...attrs,
      'onClick': (event: MouseEvent) => props.onClick?.(event)
    }, 'Locate')
  }
})

const cleanups: Array<() => void> = []

afterEach(() => {
  cleanups.splice(0).reverse().forEach(stop => stop())
})

describe('InputAddress (Integration)', () => {
  it('renders trailing geolocation button, fills address on click, syncs parent v-model, and clears cleanly', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const addressData: MapPlaceData = {
      id: 'geo-addr',
      name: '10 Le Loi',
      formattedAddress: '10 Le Loi, Da Nang, Vietnam',
      country: 'Vietnam',
      countryCode: 'VN',
      region: 'Da Nang',
      city: 'Da Nang',
      district: 'Hai Chau',
      street: 'Le Loi',
      houseNumber: '10',
      postalCode: '550000',
      coordinates: { latitude: 16.07, longitude: 108.22 },
      types: ['street_address']
    }

    const geolocation: MapGeolocationContract = {
      getPlace: vi.fn(async () => new MockAddressPlace(addressData)),
      getCoordinates: vi.fn(async () => addressData.coordinates)
    }

    const emits = vi.fn((event: string, ...args: unknown[]) => {
      if (event === 'update:modelValue') {
        props.modelValue = args[0] as InputAddressProps['modelValue']
      }
      if (event === 'update:place') {
        props.place = args[0] as InputAddressProps['place']
      }
      if (event === 'update:coordinates') {
        props.coordinates = args[0] as InputAddressProps['coordinates']
      }
    })
    const props = reactive<InputAddressProps>({
      placeType: 'address',
      autocomplete: 'street-address',
      showGeolocation: true,
      iconGeolocation: 'my_location',
      geolocation
    })

    let exposed!: InputAddressExpose

    const app = createApp(defineComponent({
      setup() {
        const design = new InputAddressDesign<
          InputAddressComponents,
          InputAddressExpose,
          InputAddressClasses,
          InputAddressProps
        >('d1.inputAddress', props, {
          emits,
          components: { field: MockField, button: MockButton },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-inputAddress': true } }))
        })

        exposed = design.expose()
        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const geoButton = host.querySelector('.d1-inputAddress__geolocation') as HTMLButtonElement
    expect(geoButton).not.toBeNull()
    expect(geoButton.getAttribute('aria-label')).toBe('My location')
    expect(geoButton.dataset.icon).toBe('my_location')

    geoButton.click()
    await Promise.resolve()
    await nextTick()

    const input = host.querySelector('input') as HTMLInputElement
    expect(input.value).toBe('10 Le Loi, Da Nang, Vietnam')
    expect(props.modelValue).toBe('10 Le Loi, Da Nang, Vietnam')
    expect(props.place).toEqual(addressData)
    expect(props.coordinates).toEqual(addressData.coordinates)
    expect(emits).toHaveBeenCalledWith('locate', expect.objectContaining({ data: addressData }))

    // Clear resets visible text and synced models
    exposed.clear()
    await nextTick()
    expect(input.value).toBe('')
    expect(props.modelValue).toBe('')
    expect(props.place).toBeUndefined()
    expect(props.coordinates).toBeUndefined()

    // Toggling showGeolocation hides the geolocation button cleanly
    props.showGeolocation = false
    await nextTick()
    expect(host.querySelector('.d1-inputAddress__geolocation')).toBeNull()
  })

  it('composes user trailing slot together with geolocation button and preserves buttonAttrs.icon when iconGeolocation is omitted', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<InputAddressProps>({
      placeType: 'address',
      showGeolocation: true,
      buttonAttrs: {
        icon: 'gps_fixed',
        class: 'extra-geo-btn'
      }
    })

    const AddressHost = defineComponent({
      setup() {
        const design = new InputAddressDesign<
          InputAddressComponents,
          InputAddressExpose,
          InputAddressClasses,
          InputAddressProps
        >('d1.inputAddress', props, {
          components: { field: MockField, button: MockButton },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-inputAddress': true } }))
        })

        return design.render()
      }
    })

    const app = createApp(defineComponent({
      setup() {
        return () => h(AddressHost, null, {
          trailing: () => h('span', { class: 'custom-trailing-badge' }, 'VN')
        })
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelector('.custom-trailing-badge')?.textContent).toBe('VN')
    const geoButton = host.querySelector('.d1-inputAddress__geolocation') as HTMLButtonElement
    expect(geoButton).not.toBeNull()
    expect(geoButton.classList.contains('extra-geo-btn')).toBe(true)
    expect(geoButton.dataset.icon).toBe('gps_fixed')
  })

  it('does not inject an empty trailing slot wrapper when button component is unregistered', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const props = reactive<InputAddressProps>({
      placeType: 'address',
      showGeolocation: true
    })

    const app = createApp(defineComponent({
      setup() {
        const design = new InputAddressDesign<
          InputAddressComponents,
          InputAddressExpose,
          InputAddressClasses,
          InputAddressProps
        >('d1.inputAddress', props, {
          components: { field: MockField },
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-inputAddress': true } }))
        })

        return design.render()
      }
    }))

    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    expect(host.querySelector('.mock-trailing')).toBeNull()
  })
})
