// @vitest-environment jsdom
import './testWarnings'
import { describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import { DesignName, ErrorCenter } from '@dxtmisha/functional'
import {
  PlaceAbstract,
  type MapCoordinates,
  type MapPlaceData,
  type PlacesServiceContract
} from '@dxtmisha/maps'

import type { MapGeolocationContract } from '../../../types/mapTypes'

import { InputAddress } from '../InputAddress'
import { InputAddressGeolocation } from '../InputAddressGeolocation'
import { defaultsInputAddress, type InputAddressProps } from '../props'

class StubAddressPlace extends PlaceAbstract<MapPlaceData> {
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

const ADDRESS_DATA: MapPlaceData = {
  id: 'addr-1',
  name: '42 Bach Dang',
  formattedAddress: '42 Bach Dang, Hai Chau, Da Nang, Vietnam',
  country: 'Vietnam',
  countryCode: 'VN',
  region: 'Da Nang',
  city: 'Da Nang',
  district: 'Hai Chau',
  street: 'Bach Dang',
  houseNumber: '42',
  postalCode: '550000',
  coordinates: { latitude: 16.0678, longitude: 108.2208 },
  types: ['street_address']
}

function createDeferred<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((res, rej) => {
    resolve = res
    reject = rej
  })

  return { promise, resolve, reject }
}

describe('InputAddress (Unit)', () => {
  it('defaults to address placeType and street-address autocomplete, lazily skipping geolocation when disabled', () => {
    expect(defaultsInputAddress.placeType).toBe('address')
    expect(defaultsInputAddress.autocomplete).toBe('street-address')
    expect(defaultsInputAddress.showGeolocation).toBe(false)
    expect(defaultsInputAddress.iconGeolocation).toBe('my_location')

    const scope = effectScope()
    const props = reactive<InputAddressProps>({
      placeType: 'address',
      country: 'Vietnam',
      region: 'Central',
      city: 'Da Nang',
      showGeolocation: false
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputAddress

    scope.run(() => {
      instance = new InputAddress(props, element, new DesignName('d1.inputAddress'))
    })

    expect(instance.hasInstance('geolocation')).toBe(false)
    expect(instance.locating.value).toBe(false)
    expect(instance.expose.getServerQuery('42 Bach Dang')).toBe('Vietnam, Central, Da Nang, 42 Bach Dang')
    expect(instance.binds.placeholder).toBe('Enter address')

    props.placeholder = ''
    expect(instance.binds.placeholder).toBe('')

    props.placeholder = 'Custom address'
    expect(instance.binds.placeholder).toBe('Custom address')

    scope.stop()
  })

  it('locates user address via geolocation prop in object mode and updates dual v-model + emits locate and select', async () => {
    const geolocation: MapGeolocationContract = {
      getPlace: vi.fn(async () => new StubAddressPlace(ADDRESS_DATA)),
      getCoordinates: vi.fn(async () => ADDRESS_DATA.coordinates)
    }

    const emits = vi.fn()
    const scope = effectScope()
    const props = reactive<InputAddressProps>({
      placeType: 'address',
      valueMode: 'object',
      showGeolocation: true,
      geolocation
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputAddress

    scope.run(() => {
      instance = new InputAddress(
        props,
        element,
        new DesignName('d1.inputAddress'),
        undefined,
        undefined,
        emits
      )
    })

    const located = await instance.expose.locate()

    expect(located?.data).toEqual(ADDRESS_DATA)
    expect(instance.i('state').displayText.value).toBe('42 Bach Dang, Hai Chau, Da Nang, Vietnam')
    expect(emits).toHaveBeenCalledWith('update:modelValue', ADDRESS_DATA)
    expect(emits).toHaveBeenCalledWith('update:place', ADDRESS_DATA)
    expect(emits).toHaveBeenCalledWith('update:coordinates', ADDRESS_DATA.coordinates)
    expect(emits).toHaveBeenCalledWith('locate', expect.objectContaining({ data: ADDRESS_DATA }))
    expect(emits).toHaveBeenCalledWith('select', expect.objectContaining({ value: ADDRESS_DATA.formattedAddress }))

    scope.stop()
  })

  it('updates locating computed and Field loading reactively during imperative locate() even when showGeolocation is false', async () => {
    const deferred = createDeferred<StubAddressPlace | undefined>()
    const geolocation: MapGeolocationContract = {
      getPlace: vi.fn(() => deferred.promise),
      getCoordinates: vi.fn(async () => ADDRESS_DATA.coordinates)
    }

    const scope = effectScope()
    const props = reactive<InputAddressProps>({
      placeType: 'address',
      valueMode: 'string',
      showGeolocation: false,
      geolocation
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputAddress

    scope.run(() => {
      instance = new InputAddress(props, element, new DesignName('d1.inputAddress'))
    })

    // Read locating and Field binds before geolocation is allocated
    expect(instance.hasInstance('geolocation')).toBe(false)
    expect(instance.expose.locating.value).toBe(false)
    expect(instance.i('field').binds.value.loading).toBe(false)

    const locatePromise = instance.expose.locate()

    expect(instance.hasInstance('geolocation')).toBe(true)
    expect(instance.expose.locating.value).toBe(true)
    expect(instance.i('field').binds.value.loading).toBe(true)

    // Concurrent locate() while in flight is deduplicated/ignored
    expect(await instance.expose.locate()).toBeUndefined()
    expect(geolocation.getPlace).toHaveBeenCalledTimes(1)

    deferred.resolve(new StubAddressPlace(ADDRESS_DATA))
    const result = await locatePromise

    expect(result?.data).toEqual(ADDRESS_DATA)
    expect(instance.expose.locating.value).toBe(false)
    expect(instance.i('field').binds.value.loading).toBe(false)
    expect(instance.i('state').displayText.value).toBe(ADDRESS_DATA.formattedAddress)

    scope.stop()
  })

  it('returns undefined safely when expose.locate() is called after scope stop without prior geolocation allocation', async () => {
    const scope = effectScope()
    const props = reactive<InputAddressProps>({
      placeType: 'address',
      showGeolocation: false
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputAddress

    scope.run(() => {
      instance = new InputAddress(props, element, new DesignName('d1.inputAddress'))
    })

    const exposed = instance.expose
    scope.stop()

    await expect(exposed.locate()).resolves.toBeUndefined()
    expect(instance.hasInstance('geolocation')).toBe(false)
  })

  it('falls back to getCoordinates when resolved place omits coordinates, and aborts safely on unmount mid-getCoordinates', async () => {
    const coordinatesDeferred = createDeferred<MapCoordinates | undefined>()
    const placeWithoutCoords: MapPlaceData = {
      ...ADDRESS_DATA,
      coordinates: undefined
    }
    const geolocation: MapGeolocationContract = {
      getPlace: vi.fn(async () => new StubAddressPlace(placeWithoutCoords)),
      getCoordinates: vi.fn(() => coordinatesDeferred.promise)
    }

    const emits = vi.fn()
    const scope = effectScope()
    const props = reactive<InputAddressProps>({
      placeType: 'address',
      showGeolocation: true,
      geolocation
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputAddress

    scope.run(() => {
      instance = new InputAddress(
        props,
        element,
        new DesignName('d1.inputAddress'),
        undefined,
        undefined,
        emits
      )
    })

    const locatePromise = instance.expose.locate()
    await Promise.resolve()

    // Unmount while getCoordinates is still pending
    instance.i('geolocation').onUnmounted()
    coordinatesDeferred.resolve({ latitude: 16.07, longitude: 108.22 })

    const result = await locatePromise

    expect(result).toBeUndefined()
    expect(emits).not.toHaveBeenCalledWith('locate', expect.anything())
    expect(emits).not.toHaveBeenCalledWith('select', expect.anything())
    expect(instance.i('geolocation').loading.value).toBe(false)

    // Calling locate() while disposed returns undefined and does not stick loading=true
    await expect(instance.i('geolocation').locate()).resolves.toBeUndefined()
    expect(instance.i('geolocation').loading.value).toBe(false)

    scope.stop()
  })

  it('guards against stale request completion across unmount/remount and mid-flight disable', async () => {
    const firstPlace = createDeferred<StubAddressPlace | undefined>()
    const secondPlace = createDeferred<StubAddressPlace | undefined>()
    const secondAddress: MapPlaceData = {
      ...ADDRESS_DATA,
      id: 'addr-2',
      formattedAddress: '99 Nguyen Van Linh, Da Nang, Vietnam'
    }
    let callCount = 0

    const getPlaceMock = vi.fn(() => {
      callCount += 1
      return callCount === 1 ? firstPlace.promise : secondPlace.promise
    })
    const geolocation: MapGeolocationContract = {
      getPlace: getPlaceMock,
      getCoordinates: vi.fn(async () => ADDRESS_DATA.coordinates)
    }

    const emits = vi.fn()
    const scope = effectScope()
    const props = reactive<InputAddressProps>({
      placeType: 'address',
      showGeolocation: true,
      geolocation
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputAddress

    scope.run(() => {
      instance = new InputAddress(
        props,
        element,
        new DesignName('d1.inputAddress'),
        undefined,
        undefined,
        emits
      )
    })

    const geoHelper = instance.i('geolocation')
    const firstPromise = geoHelper.locate()
    expect(geoHelper.loading.value).toBe(true)

    // Unmount and remount before first request completes
    geoHelper.onUnmounted()
    geoHelper.onMounted()

    const secondPromise = geoHelper.locate()
    expect(geoHelper.loading.value).toBe(true)

    // First stale request resolves while second is active — must not clear loading or emit
    firstPlace.resolve(new StubAddressPlace(ADDRESS_DATA))
    expect(await firstPromise).toBeUndefined()
    expect(geoHelper.loading.value).toBe(true)
    expect(emits).not.toHaveBeenCalled()

    // Second request resolves cleanly
    secondPlace.resolve(new StubAddressPlace(secondAddress))
    const secondResult = await secondPromise
    expect(secondResult?.data?.id).toBe('addr-2')
    expect(geoHelper.loading.value).toBe(false)

    // Mid-flight disable prevents committing result and cleanly resets loading
    const thirdPlace = createDeferred<StubAddressPlace | undefined>()
    getPlaceMock.mockImplementationOnce(() => thirdPlace.promise)
    const thirdPromise = geoHelper.locate()
    props.disabled = true
    thirdPlace.resolve(new StubAddressPlace(ADDRESS_DATA))

    expect(await thirdPromise).toBeUndefined()
    expect(geoHelper.loading.value).toBe(false)
    expect(instance.i('state').displayText.value).toBe('99 Nguyen Van Linh, Da Nang, Vietnam')

    scope.stop()
  })

  it('emits coordinates-only locate payload when getPlace returns undefined, and reports errors via ErrorCenter and error emit', async () => {
    const coordsOnly: MapCoordinates = { latitude: 16.05, longitude: 108.2 }
    const getPlaceMock = vi.fn<() => Promise<StubAddressPlace | undefined>>(async () => undefined)
    const geolocation: MapGeolocationContract = {
      getPlace: getPlaceMock,
      getCoordinates: vi.fn(async () => coordsOnly)
    }

    const emits = vi.fn()
    const errorSpy = vi.spyOn(ErrorCenter, 'on').mockImplementation(() => {})
    const scope = effectScope()
    const props = reactive<InputAddressProps>({
      placeType: 'address',
      showGeolocation: true,
      geolocation
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputAddress

    scope.run(() => {
      instance = new InputAddress(
        props,
        element,
        new DesignName('d1.inputAddress'),
        undefined,
        undefined,
        emits
      )
    })

    const located = await instance.expose.locate()
    expect(located).toEqual({ coordinates: coordsOnly })
    expect(emits).toHaveBeenCalledWith('locate', { coordinates: coordsOnly })

    // Error branch
    const failure = new Error('GPS permission denied')
    getPlaceMock.mockImplementationOnce(async () => {
      throw failure
    })

    const failedResult = await instance.expose.locate()
    expect(failedResult).toBeUndefined()
    expect(errorSpy).toHaveBeenCalledWith(expect.objectContaining({
      group: 'maps',
      code: 'addressGeolocation',
      details: failure
    }))
    expect(emits).toHaveBeenCalledWith('error', {
      query: '',
      serverQuery: '',
      error: failure
    })

    scope.stop()
  })

  it('exposes accessible buttonBinds with aria-label, aria-busy, disabled, and avoids clobbering buttonAttrs.icon', () => {
    const scope = effectScope()
    const props = reactive<InputAddressProps>({
      placeType: 'address',
      showGeolocation: true,
      textMapGeolocation: 'Detect address',
      buttonAttrs: {
        icon: 'gps_fixed'
      }
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputAddress

    scope.run(() => {
      instance = new InputAddress(props, element, new DesignName('d1.inputAddress'))
    })

    const geoHelper = instance.i('geolocation')
    const initialBinds = geoHelper.buttonBinds

    expect(initialBinds['aria-label']).toBe('Detect address')
    expect(initialBinds['aria-busy']).toBeUndefined()
    expect(initialBinds.type).toBe('button')
    expect(initialBinds.disabled).toBe(false)
    expect('icon' in initialBinds).toBe(false)

    props.iconGeolocation = 'my_location'
    expect(geoHelper.buttonBinds.icon).toBe('my_location')

    geoHelper.loading.value = true
    expect(geoHelper.buttonBinds['aria-busy']).toBe('true')
    expect(geoHelper.buttonBinds.disabled).toBe(true)

    geoHelper.loading.value = false
    props.readonly = true
    expect(geoHelper.buttonBinds.disabled).toBe(true)

    props.readonly = false
    props.buttonAttrs = { disabled: true }
    expect(geoHelper.buttonBinds.disabled).toBe(true)

    scope.stop()
  })

  it('supports DI constructor override for geolocation and placesService fallback', async () => {
    class CustomGeolocation extends InputAddressGeolocation {}

    const placesService: PlacesServiceContract = {
      autocomplete: vi.fn(async () => []),
      geocode: vi.fn(async () => undefined),
      getPlaceById: vi.fn(async () => new StubAddressPlace(ADDRESS_DATA)),
      reverseGeocode: vi.fn(async () => new StubAddressPlace(ADDRESS_DATA)),
      searchAddresses: vi.fn(async () => []),
      searchCities: vi.fn(async () => []),
      searchCountries: vi.fn(async () => []),
      searchNearby: vi.fn(async () => []),
      searchPlaces: vi.fn(async () => []),
      searchRegions: vi.fn(async () => [])
    }

    const scope = effectScope()
    const props = reactive<InputAddressProps>({
      placeType: 'address',
      showGeolocation: true,
      placesService
    })
    const element = ref<HTMLElement | undefined>()

    const instance = scope.run(() => new InputAddress(
      props,
      element,
      new DesignName('d1.inputAddress'),
      undefined,
      undefined,
      undefined,
      { geolocation: CustomGeolocation }
    ))!

    expect(instance.i('geolocation')).toBeInstanceOf(CustomGeolocation)
    // In jsdom without navigator.geolocation, MapGeolocation resolves coordinates to undefined cleanly
    await expect(instance.expose.locate()).resolves.toBeUndefined()

    scope.stop()
  })

  it('clears force: true on fallback getCoordinates calls after getPlace already requested fresh GPS lookup', async () => {
    const coordinatesOnly: MapCoordinates = { latitude: 16.0544, longitude: 108.2022 }
    const placeWithoutCoordinates: MapPlaceData = {
      ...ADDRESS_DATA,
      coordinates: undefined
    }
    const getPlaceMock = vi.fn()
      .mockResolvedValueOnce(undefined)
      .mockResolvedValueOnce(new StubAddressPlace(placeWithoutCoordinates))
    const getCoordinatesMock = vi.fn(async () => coordinatesOnly)
    const geolocation: MapGeolocationContract = {
      getPlace: getPlaceMock,
      getCoordinates: getCoordinatesMock
    }

    const scope = effectScope()
    const props = reactive<InputAddressProps>({
      placeType: 'address',
      showGeolocation: true,
      geolocation,
      geolocationOptions: {
        force: true,
        enableHighAccuracy: true,
        timeout: 5000
      }
    })
    const element = ref<HTMLElement | undefined>()

    const instance = scope.run(() => new InputAddress(
      props,
      element,
      new DesignName('d1.inputAddress')
    ))!

    // Branch 1: getPlace returns undefined -> fallback getCoordinates gets force: false
    const firstResult = await instance.expose.locate()
    expect(firstResult).toEqual({ coordinates: coordinatesOnly })
    expect(getPlaceMock).toHaveBeenNthCalledWith(1, {
      force: true,
      enableHighAccuracy: true,
      timeout: 5000
    })
    expect(getCoordinatesMock).toHaveBeenNthCalledWith(1, {
      force: false,
      enableHighAccuracy: true,
      timeout: 5000
    })

    // Branch 2: getPlace returns place without coordinates -> fallback getCoordinates also gets force: false
    const secondResult = await instance.expose.locate()
    expect(secondResult?.coordinates).toEqual(coordinatesOnly)
    expect(getPlaceMock).toHaveBeenNthCalledWith(2, {
      force: true,
      enableHighAccuracy: true,
      timeout: 5000
    })
    expect(getCoordinatesMock).toHaveBeenNthCalledWith(2, {
      force: false,
      enableHighAccuracy: true,
      timeout: 5000
    })

    scope.stop()
  })
})
