// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, reactive, ref } from 'vue'
import {
  DesignName,
  ErrorCenter
} from '@dxtmisha/functional'
import {
  PlaceAbstract,
  type MapPlaceData,
  type PlacesServiceContract,
  type PlaceSuggestion
} from '@dxtmisha/maps'

import { InputPlace } from '../InputPlace'
import { InputPlaceService } from '../InputPlaceService'
import type { InputPlaceProps } from '../props'

class StubPlace extends PlaceAbstract<MapPlaceData> {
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

const DA_NANG_DATA: MapPlaceData = {
  id: 'place-dn',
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

function createMockPlacesService(
  suggestions: PlaceSuggestion[] = [],
  placeData: MapPlaceData = DA_NANG_DATA
): PlacesServiceContract {
  return {
    autocomplete: vi.fn(async () => suggestions),
    getPlaceById: vi.fn(async () => new StubPlace(placeData)),
    geocode: vi.fn(async () => placeData.coordinates),
    reverseGeocode: vi.fn(async () => new StubPlace(placeData)),
    searchAddresses: vi.fn(async () => [placeData.formattedAddress]),
    searchCities: vi.fn(async () => [placeData.city]),
    searchCountries: vi.fn(async () => [placeData.country]),
    searchNearby: vi.fn(async () => [new StubPlace(placeData)]),
    searchPlaces: vi.fn(async () => [new StubPlace(placeData)]),
    searchRegions: vi.fn(async () => [placeData.region])
  }
}

afterEach(() => {
  vi.useRealTimers()
})

describe('InputPlace (Unit)', () => {
  it('composes hidden context prefixes into server query without modifying visible input or duplicating segments', () => {
    const props = reactive<InputPlaceProps>({
      placeType: 'city',
      queryPrefix: ['Asia'],
      country: 'Vietnam',
      region: 'Central'
    })
    const service = new InputPlaceService(props)

    expect(service.buildServerQuery('Da Na')).toBe('Asia, Vietnam, Central, Da Na')
    expect(service.buildServerQuery('Vietnam, Da Na')).toBe('Asia, Central, Vietnam, Da Na')
    expect(service.buildServerQuery('   ')).toBe('')
  })

  it('extracts specific values matching every supported placeType', () => {
    const cases = [
      ['country', 'Vietnam'],
      ['region', 'Da Nang'],
      ['city', 'Da Nang'],
      ['district', 'Hai Chau'],
      ['street', 'Bach Dang'],
      ['address', 'Da Nang, Vietnam'],
      ['pointOfInterest', 'Da Nang']
    ] as const

    for (const [placeType, expected] of cases) {
      const service = new InputPlaceService({ placeType })
      expect(service.extractValueFromData(DA_NANG_DATA)).toBe(expected)
    }
  })

  it('enforces latest-request-wins so stale autocomplete responses never overwrite newer results', async () => {
    let resolveFirst!: (items: PlaceSuggestion[]) => void
    let resolveSecond!: (items: PlaceSuggestion[]) => void

    const firstSuggestion: PlaceSuggestion = {
      id: 'first',
      title: 'Da Lat',
      subtitle: 'Lam Dong, Vietnam',
      fullText: 'Da Lat, Lam Dong, Vietnam'
    }
    const secondSuggestion: PlaceSuggestion = {
      id: 'second',
      title: 'Da Nang',
      subtitle: 'Vietnam',
      fullText: 'Da Nang, Vietnam'
    }

    const placesService = createMockPlacesService()
    ;(placesService.autocomplete as ReturnType<typeof vi.fn>)
      .mockImplementationOnce(() => new Promise<PlaceSuggestion[]>((resolve) => {
        resolveFirst = resolve
      }))
      .mockImplementationOnce(() => new Promise<PlaceSuggestion[]>((resolve) => {
        resolveSecond = resolve
      }))

    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<InputPlaceProps>({
      placeType: 'city',
      country: 'Vietnam',
      countryCode: 'VN',
      placesService
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputPlace

    scope.run(() => {
      instance = new InputPlace(
        props,
        element,
        new DesignName('d1.inputPlace'),
        undefined,
        undefined,
        emits
      )
    })

    const firstPromise = instance.i('query').search('Da L')
    const secondPromise = instance.i('query').search('Da N')

    resolveSecond([secondSuggestion])
    await secondPromise

    resolveFirst([firstSuggestion])
    await firstPromise

    expect(instance.i('query').suggestions.value).toEqual([secondSuggestion])
    expect(instance.i('query').loading.value).toBe(false)
    expect(placesService.autocomplete).toHaveBeenNthCalledWith(
      1,
      'Vietnam, Da L',
      expect.objectContaining({ countryCode: 'VN', type: 'city' })
    )
    expect(placesService.autocomplete).toHaveBeenNthCalledWith(
      2,
      'Vietnam, Da N',
      expect.objectContaining({ countryCode: 'VN', type: 'city' })
    )

    scope.stop()
  })

  it('supports dual v-model object mode and emits both specific value and place object on selection', async () => {
    const suggestion: PlaceSuggestion = {
      id: 'place-dn',
      title: 'Da Nang',
      subtitle: 'Vietnam',
      fullText: 'Da Nang, Vietnam'
    }
    const placesService = createMockPlacesService([suggestion], DA_NANG_DATA)
    const emits = vi.fn()
    const scope = effectScope()
    const props = reactive<InputPlaceProps>({
      placeType: 'city',
      valueMode: 'object',
      country: 'Vietnam',
      placesService
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputPlace

    scope.run(() => {
      instance = new InputPlace(
        props,
        element,
        new DesignName('d1.inputPlace'),
        undefined,
        undefined,
        emits
      )
    })

    await instance.i('query').search('Da Na')
    await instance.i('query').onMenuSelect({
      type: 'click',
      value: 'place-dn',
      detail: { suggestion }
    })

    expect(instance.i('state').displayText.value).toBe('Da Nang')
    expect(instance.i('value').get()).toEqual(DA_NANG_DATA)
    expect(emits).toHaveBeenCalledWith('update:modelValue', DA_NANG_DATA)
    expect(emits).toHaveBeenCalledWith('update:place', DA_NANG_DATA)
    expect(emits).toHaveBeenCalledWith('update:coordinates', DA_NANG_DATA.coordinates)
    expect(emits).toHaveBeenCalledWith(
      'select',
      expect.objectContaining({
        value: 'Da Nang',
        data: DA_NANG_DATA,
        coordinates: DA_NANG_DATA.coordinates,
        placeType: 'city',
        suggestion
      })
    )

    const selectCall = emits.mock.calls.find(call => call[0] === 'select')
    expect(selectCall?.[1].place?.getCity()).toBe('Da Nang')
    expect(selectCall?.[1].place?.getCountry()).toBe('Vietnam')

    scope.stop()
  })

  it('prevents stale autocomplete responses from reopening menu after selection and prevents stale details from overwriting new typing', async () => {
    let resolveSearch!: (items: PlaceSuggestion[]) => void
    let resolveDetails!: (place: PlaceAbstract<MapPlaceData>) => void

    const suggestion: PlaceSuggestion = {
      id: 'place-dn',
      title: 'Da Nang',
      subtitle: 'Vietnam',
      fullText: 'Da Nang, Vietnam'
    }

    const placesService = createMockPlacesService([suggestion], DA_NANG_DATA)
    ;(placesService.autocomplete as ReturnType<typeof vi.fn>)
      .mockImplementationOnce(() => new Promise<PlaceSuggestion[]>((resolve) => {
        resolveSearch = resolve
      }))
    ;(placesService.getPlaceById as ReturnType<typeof vi.fn>)
      .mockImplementationOnce(() => new Promise<PlaceAbstract<MapPlaceData>>((resolve) => {
        resolveDetails = resolve
      }))

    const scope = effectScope()
    const emits = vi.fn()
    const props = reactive<InputPlaceProps>({
      placeType: 'city',
      delay: 0,
      minQuery: 2,
      placesService
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputPlace

    scope.run(() => {
      instance = new InputPlace(
        props,
        element,
        new DesignName('d1.inputPlace'),
        undefined,
        undefined,
        emits
      )
    })

    // Start slow search, then immediately select suggestion (starts slow getPlaceById)
    const pendingSearch = instance.i('query').search('Da')
    const pendingSelect = instance.i('query').onMenuSelect({
      type: 'click',
      value: 'place-dn',
      detail: { suggestion }
    })

    // Stale search resolves after selection started — must be ignored
    resolveSearch([suggestion])
    await pendingSearch
    expect(instance.i('query').hasSearched.value).toBe(false)

    // User types new query before getPlaceById completes — must cancel stale selection
    const inputElement = document.createElement('input')
    inputElement.value = 'Hanoi'
    instance.i('query').onInput({ target: inputElement } as unknown as Event)

    resolveDetails(new StubPlace(DA_NANG_DATA))
    await pendingSelect

    expect(instance.i('state').displayText.value).toBe('Hanoi')
    expect(instance.i('state').selectedData.value).toBeUndefined()
    expect(emits).not.toHaveBeenCalledWith('select', expect.anything())

    scope.stop()
  })

  it('guards Vietnamese IME composition in onInput and commits finalized text on compositionend', () => {
    vi.useFakeTimers()

    const placesService = createMockPlacesService([], DA_NANG_DATA)
    const emits = vi.fn()
    const scope = effectScope()
    const props = reactive<InputPlaceProps>({
      placeType: 'city',
      delay: 150,
      minQuery: 2,
      placesService
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputPlace

    scope.run(() => {
      instance = new InputPlace(
        props,
        element,
        new DesignName('d1.inputPlace'),
        undefined,
        undefined,
        emits
      )
    })

    const inputElement = document.createElement('input')
    instance.i('query').onCompositionstart()
    inputElement.value = 'Daf'
    instance.i('query').onInput({ target: inputElement, isComposing: true } as unknown as InputEvent)

    expect(instance.i('state').displayText.value).toBe('')
    expect(placesService.autocomplete).not.toHaveBeenCalled()

    inputElement.value = 'Đà Nẵng'
    instance.i('query').onCompositionend({ target: inputElement } as unknown as CompositionEvent)

    expect(instance.i('state').displayText.value).toBe('Đà Nẵng')
    vi.advanceTimersByTime(150)
    expect(placesService.autocomplete).toHaveBeenCalledWith('Đà Nẵng', expect.objectContaining({ type: 'city' }))

    scope.stop()
  })

  it('resets hasSearched and avoids false "Nothing found" state when autocomplete rejects', async () => {
    ErrorCenter.setIsConsole(false)

    try {
      const placesService = createMockPlacesService([], DA_NANG_DATA)
      ;(placesService.autocomplete as ReturnType<typeof vi.fn>)
        .mockResolvedValueOnce([])
        .mockRejectedValueOnce(new Error('Network offline'))

      const emits = vi.fn()
      const scope = effectScope()
      const props = reactive<InputPlaceProps>({
        placeType: 'city',
        placesService
      })
      const element = ref<HTMLElement | undefined>()

      let instance!: InputPlace

      scope.run(() => {
        instance = new InputPlace(
          props,
          element,
          new DesignName('d1.inputPlace'),
          undefined,
          undefined,
          emits
        )
      })

      await instance.i('query').search('UnknownPlace')
      expect(instance.i('query').hasSearched.value).toBe(true)
      expect(instance.menuList.value).toHaveLength(1)
      expect((instance.menuList.value as Array<Record<string, unknown>>)[0]?.index).toBe('__not_found__')

      await instance.i('query').search('ErrorPlace')
      expect(instance.i('query').hasSearched.value).toBe(false)
      expect(instance.menuList.value).toEqual([])
      expect(emits).toHaveBeenCalledWith(
        'error',
        expect.objectContaining({ query: 'ErrorPlace' })
      )

      scope.stop()
    } finally {
      ErrorCenter.setIsConsole(true)
    }
  })

  it('synchronizes InputPlaceState when expose.setValue is called programmatically', () => {
    const scope = effectScope()
    const props = reactive<InputPlaceProps>({
      placeType: 'city',
      valueMode: 'object'
    })
    const element = ref<HTMLElement | undefined>()

    let instance!: InputPlace

    scope.run(() => {
      instance = new InputPlace(
        props,
        element,
        new DesignName('d1.inputPlace')
      )
    })

    instance.expose.setValue(DA_NANG_DATA)
    expect(instance.i('state').displayText.value).toBe('Da Nang')
    expect(instance.i('state').selectedData.value).toEqual(DA_NANG_DATA)
    expect(instance.i('value').get()).toEqual(DA_NANG_DATA)

    instance.expose.setValue(undefined)
    expect(instance.i('state').displayText.value).toBe('')
    expect(instance.i('state').selectedData.value).toBeUndefined()
    expect(instance.i('state').selectedCoordinates.value).toBeUndefined()

    scope.stop()
  })

  it('rejects non-string malformed objects in InputPlaceService.isPlaceData', () => {
    expect(InputPlaceService.isPlaceData(DA_NANG_DATA)).toBe(true)
    expect(InputPlaceService.isPlaceData({ formattedAddress: undefined, country: null, city: 123 })).toBe(false)
    expect(InputPlaceService.isPlaceData(null)).toBe(false)
  })

  it('memoizes resolved places service when rules prop is provided and invalidates on tuple change', () => {
    const firstRules = [{ userCountryCode: 'VN', rules: [] }]
    const secondRules = [{ userCountryCode: 'RU', rules: [] }]
    const props = reactive<InputPlaceProps>({
      provider: 'openStreetMap',
      providerCountryCode: 'VN',
      language: 'en',
      rules: firstRules
    })

    const adapter = new InputPlaceService(props)
    const firstInstance = adapter.resolveService()
    const repeatedInstance = adapter.resolveService()

    expect(firstInstance).toBeDefined()
    expect(repeatedInstance).toBe(firstInstance)

    // Changing language invalidates cached service instance
    props.language = 'vi'
    const afterLanguageChange = adapter.resolveService()
    expect(afterLanguageChange).toBeDefined()
    expect(afterLanguageChange).not.toBe(firstInstance)

    // Changing rules reference invalidates cached service instance
    props.rules = secondRules
    const afterRulesChange = adapter.resolveService()
    expect(afterRulesChange).toBeDefined()
    expect(afterRulesChange).not.toBe(afterLanguageChange)

    // Changing providerCountryCode invalidates cached service instance
    props.providerCountryCode = 'RU'
    const afterCountryChange = adapter.resolveService()
    expect(afterCountryChange).toBeDefined()
    expect(afterCountryChange).not.toBe(afterRulesChange)

    // Repeated call with stable tuple reuses memoized instance
    expect(adapter.resolveService()).toBe(afterCountryChange)
  })
})
