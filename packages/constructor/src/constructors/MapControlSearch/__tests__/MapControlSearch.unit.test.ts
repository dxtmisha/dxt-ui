// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, reactive, ref, shallowRef } from 'vue'
import { DesignComponents, DesignName } from '@dxtmisha/functional'
import type { MapCoordinates, MapPlaceData, PlaceSuggestion, PlaceType } from '@dxtmisha/maps'

import { MapContextInclude } from '../../../classes/Map/MapContextInclude'
import type { MapContext } from '../../../types/mapTypes'
import type { InputPlaceErrorEvent, InputPlaceSelectEvent } from '../../InputPlace'
import { MapControlSearch } from '../MapControlSearch'
import type { MapControlSearchPropsBasic } from '../props'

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
    hasMarkers: () => false,
    getCenter: () => ({ latitude: 16.0544, longitude: 108.2022 }),
    getZoom: () => 13,
    getMinZoom: () => 0,
    getMaxZoom: () => 20,
    getMapType: () => 'roadmap',
    getBounds: () => undefined,
    getProvider: () => 'google',
    getProviderCountryCode: () => 'VN',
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

function createSamplePlace(coordinates?: MapCoordinates): MapPlaceData {
  return {
    id: 'place-1',
    name: 'Dragon Bridge',
    formattedAddress: 'Dragon Bridge, Da Nang, Vietnam',
    country: 'Vietnam',
    countryCode: 'VN',
    region: 'Da Nang',
    city: 'Da Nang',
    district: 'Hai Chau',
    street: 'Nguyen Van Linh',
    houseNumber: '',
    postalCode: '',
    coordinates,
    types: ['tourist_attraction']
  }
}

function createContextClass(context: MapContext): typeof MapContextInclude {
  return class extends MapContextInclude {
    constructor(propsGetter: ConstructorParameters<typeof MapContextInclude>[0]) {
      super(propsGetter, { contextOverride: context })
    }
  }
}

describe('MapControlSearch (Unit)', () => {
  it('keeps inputPlace lazy when unregistered and resolves standalone vs MapContext precedence', () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const context = createMockContext({
      isDisabled: () => true,
      getProvider: () => 'google',
      getProviderCountryCode: () => 'VN',
      getCenter: () => ({ latitude: 10.77, longitude: 106.7 })
    })
    const props = reactive<MapControlSearchPropsBasic>({})
    const element = ref<HTMLDivElement | undefined>()
    const naming = new DesignName('d1.mapControlSearch')

    const instance = scope.run(() => new MapControlSearch(
      props,
      element,
      naming,
      undefined,
      undefined,
      undefined,
      { context: createContextClass(context) }
    ))!

    expect(instance.hasInstance('inputPlace')).toBe(false)
    expect(instance.isDisabled()).toBe(true)
    expect(instance.getProvider()).toBe('google')
    expect(instance.getProviderCountryCode()).toBe('VN')
    expect(instance.getNear()).toEqual({ latitude: 10.77, longitude: 106.7 })
    expect(instance.getPlaceholder()).toBe('Search on map')
    expect(instance.aria).toEqual({
      'role': 'search',
      'aria-label': 'Search on map',
      'aria-disabled': 'true'
    })

    // Explicit props override MapContext
    props.disabled = false
    props.provider = 'openstreetmap'
    props.providerCountryCode = 'JP'
    props.near = { latitude: 35.68, longitude: 139.76 }
    props.placeholder = 'Find location'

    expect(instance.isDisabled()).toBe(false)
    expect(instance.getProvider()).toBe('openstreetmap')
    expect(instance.getProviderCountryCode()).toBe('JP')
    expect(instance.getNear()).toEqual({ latitude: 35.68, longitude: 139.76 })
    expect(instance.getPlaceholder()).toBe('Find location')
    expect(instance.aria).toEqual({
      'role': 'search',
      'aria-label': 'Find location'
    })
  })

  it('builds InputPlace binds with strict=false default, ARIA accessible name, and optional props', () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const props = reactive<MapControlSearchPropsBasic>({
      placeholder: 'Search address',
      iconSearch: 'search',
      country: 'Vietnam',
      countryCode: 'VN',
      region: 'Da Nang',
      city: 'Da Nang',
      queryPrefix: ['Central'],
      language: 'en',
      radius: 5000,
      limit: 8,
      minQuery: 3,
      delay: 250,
      clearable: false
    })
    const element = ref<HTMLDivElement | undefined>()
    const naming = new DesignName('d1.mapControlSearch')

    const instance = scope.run(() => new MapControlSearch(props, element, naming))!
    const binds = instance.getInputPlaceBinds()

    expect(binds).toMatchObject({
      'type': 'search',
      'placeholder': 'Search address',
      'aria-label': 'Search address',
      'inputAttrs': { 'aria-label': 'Search address' },
      'icon': 'search',
      'placeType': 'address',
      'strict': false,
      'disabled': false,
      'cancel': 'none',
      'country': 'Vietnam',
      'countryCode': 'VN',
      'region': 'Da Nang',
      'city': 'Da Nang',
      'queryPrefix': ['Central'],
      'language': 'en',
      'radius': 5000,
      'limit': 8,
      'minQuery': 3,
      'delay': 250
    })

    // When custom label is passed via inputPlaceAttrs, aria-label is omitted so visible label wins
    props.inputPlaceAttrs = { label: 'Map search' }
    const bindsWithLabel = instance.getInputPlaceBinds()
    expect(bindsWithLabel['aria-label']).toBeUndefined()
    expect(bindsWithLabel.inputAttrs).toBeUndefined()
  })

  it('resolves smart target zoom by placeType and handles explicit or non-finite zoom', () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const props = reactive<MapControlSearchPropsBasic>({})
    const instance = scope.run(() => new MapControlSearch(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControlSearch')
    ))!

    const cases: Array<[PlaceType, number]> = [
      ['country', 5],
      ['region', 8],
      ['city', 12],
      ['district', 13],
      ['street', 15],
      ['address', 16],
      ['pointOfInterest', 16]
    ]

    for (const [placeType, expectedZoom] of cases) {
      const selectEvent: InputPlaceSelectEvent = {
        value: 'Test',
        data: createSamplePlace(),
        placeType
      }
      expect(instance.getTargetZoom(selectEvent)).toBe(expectedZoom)
    }

    // Explicit numeric zoom
    props.zoom = 14
    expect(instance.getTargetZoom({
      value: 'Test',
      data: createSamplePlace(),
      placeType: 'country'
    })).toBe(14)

    // Non-finite numeric zoom falls back to smart zoom
    props.zoom = Number.NaN
    expect(instance.getTargetZoom({
      value: 'Test',
      data: createSamplePlace(),
      placeType: 'city'
    })).toBe(12)

    props.zoom = Number.POSITIVE_INFINITY
    expect(instance.getTargetZoom({
      value: 'Test',
      data: createSamplePlace(),
      placeType: 'street'
    })).toBe(15)
  })

  it('synchronizes external v-model value, place, and coordinates props reactively', async () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const initialCoordinates: MapCoordinates = { latitude: 16.06, longitude: 108.22 }
    const initialPlace = createSamplePlace(initialCoordinates)
    const props = reactive<MapControlSearchPropsBasic>({
      modelValue: 'Dragon Bridge',
      modelPlace: initialPlace
    })

    const instance = scope.run(() => new MapControlSearch(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControlSearch')
    ))!

    expect(instance.currentValue.value).toBe('Dragon Bridge')
    expect(instance.currentPlace.value).toEqual(initialPlace)
    expect(instance.currentCoordinates.value).toEqual(initialCoordinates)

    const updatedCoordinates: MapCoordinates = { latitude: 21.0285, longitude: 105.8542 }
    const updatedPlace = createSamplePlace(updatedCoordinates)
    props.modelValue = 'Hanoi'
    props.modelPlace = updatedPlace
    await nextTick()

    expect(instance.currentValue.value).toBe('Hanoi')
    expect(instance.currentPlace.value).toEqual(updatedPlace)
    expect(instance.currentCoordinates.value).toEqual(updatedCoordinates)

    const explicitCoordinates: MapCoordinates = { latitude: 10.7769, longitude: 106.7009 }
    props.modelCoordinates = explicitCoordinates
    await nextTick()

    expect(instance.currentCoordinates.value).toEqual(explicitCoordinates)
  })

  it('handles onSelect with moveMap/showMarker flags, empty markerId, and unregisters stale marker when coordinates missing', async () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const flyToSpy = vi.fn()
    const registerMarkerSpy = vi.fn()
    const unregisterMarkerSpy = vi.fn()
    const emits = vi.fn()
    const context = createMockContext({
      flyTo: flyToSpy,
      registerMarker: registerMarkerSpy,
      unregisterMarker: unregisterMarkerSpy
    })

    const props = reactive<MapControlSearchPropsBasic>({
      markerId: ''
    })
    const instance = scope.run(() => new MapControlSearch(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControlSearch'),
      undefined,
      undefined,
      emits,
      { context: createContextClass(context) }
    ))!

    const validCoordinates: MapCoordinates = { latitude: 16.0611, longitude: 108.2275 }
    instance.onSelect({
      value: 'Dragon Bridge',
      data: createSamplePlace(validCoordinates),
      coordinates: validCoordinates,
      placeType: 'address'
    })

    // Empty markerId falls back to default marker id
    expect(flyToSpy).toHaveBeenCalledWith(validCoordinates, 16)
    expect(registerMarkerSpy).toHaveBeenCalledWith(
      '__map-control-search-result__',
      expect.objectContaining({ id: '__map-control-search-result__', coordinates: validCoordinates })
    )

    // Selecting a place without valid coordinates unregisters the previous marker
    instance.onSelect({
      value: 'Unknown Place',
      data: createSamplePlace(undefined),
      coordinates: undefined,
      placeType: 'address'
    })

    expect(unregisterMarkerSpy).toHaveBeenCalledWith('__map-control-search-result__')
    expect(instance.expose.getCoordinates()).toBeUndefined()

    // Non-finite coordinates are also rejected
    flyToSpy.mockClear()
    registerMarkerSpy.mockClear()
    instance.onSelect({
      value: 'Broken Coords',
      data: createSamplePlace({ latitude: Number.NaN, longitude: 108.2 }),
      coordinates: { latitude: Number.NaN, longitude: 108.2 },
      placeType: 'address'
    })
    expect(flyToSpy).not.toHaveBeenCalled()
    expect(registerMarkerSpy).not.toHaveBeenCalled()

    // moveMap=false and showMarker=false suppress map movement and marker
    props.moveMap = false
    props.showMarker = false
    await nextTick()

    instance.onSelect({
      value: 'Dragon Bridge',
      data: createSamplePlace(validCoordinates),
      coordinates: validCoordinates,
      placeType: 'address'
    })
    expect(flyToSpy).not.toHaveBeenCalled()
    expect(registerMarkerSpy).not.toHaveBeenCalled()

    // Disabled control ignores onSelect completely
    emits.mockClear()
    props.disabled = true
    instance.onSelect({
      value: 'Ignored',
      data: createSamplePlace(validCoordinates),
      coordinates: validCoordinates,
      placeType: 'address'
    })
    expect(emits).not.toHaveBeenCalled()
  })

  it('delegates focus() via InputPlaceExpose.toFocus(), blur() via elementHtml, and search()/onError()', async () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const inputElement = document.createElement('input')
    document.body.appendChild(inputElement)
    cleanups.push(() => inputElement.remove())

    const toFocusSpy = vi.fn(() => inputElement.focus())
    const blurSpy = vi.spyOn(inputElement, 'blur')
    const mockSuggestions: PlaceSuggestion[] = [
      { id: 's1', title: 'Da Nang', subtitle: 'Vietnam', fullText: 'Da Nang, Vietnam' }
    ]
    const searchSpy = vi.fn(async () => mockSuggestions)
    const emits = vi.fn()

    const props = reactive<MapControlSearchPropsBasic>({})
    const components = new DesignComponents({ inputPlace: {} })
    const instance = scope.run(() => new MapControlSearch(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControlSearch'),
      components,
      undefined,
      emits
    ))!

    // Inject realistic InputPlaceExpose onto InputPlaceInclude's internal element ref
    const inputPlaceInclude = instance.i('inputPlace') as unknown as {
      element: ReturnType<typeof shallowRef>
    }
    inputPlaceInclude.element.value = {
      toFocus: toFocusSpy,
      elementHtml: shallowRef<HTMLElement | undefined>(inputElement),
      clear: vi.fn(),
      search: searchSpy
    }

    instance.focus()
    expect(toFocusSpy).toHaveBeenCalledTimes(1)
    expect(document.activeElement).toBe(inputElement)

    instance.blur()
    expect(blurSpy).toHaveBeenCalledTimes(1)

    const results = await instance.search('Da Nang')
    expect(searchSpy).toHaveBeenCalledWith('Da Nang')
    expect(results).toEqual(mockSuggestions)

    const errorEvent: InputPlaceErrorEvent = {
      query: 'Da Nang',
      serverQuery: 'Da Nang',
      error: new Error('Network error')
    }
    instance.onError(errorEvent)
    expect(emits).toHaveBeenCalledWith('error', errorEvent)
  })

  it('prevents duplicate model update emissions during clear() when InputPlace.clear() emits synchronously', () => {
    const scope = effectScope()
    cleanups.push(() => scope.stop())

    const emits = vi.fn()
    const props = reactive<MapControlSearchPropsBasic>({
      modelValue: 'Da Nang',
      modelPlace: createSamplePlace({ latitude: 16.05, longitude: 108.2 })
    })
    const components = new DesignComponents({ inputPlace: {} })
    const instance = scope.run(() => new MapControlSearch(
      props,
      ref<HTMLDivElement | undefined>(),
      new DesignName('d1.mapControlSearch'),
      components,
      undefined,
      emits
    ))!

    const inputPlaceInclude = instance.i('inputPlace') as unknown as {
      element: ReturnType<typeof shallowRef>
    }
    inputPlaceInclude.element.value = {
      clear: () => {
        instance.onPlaceUpdate(undefined)
        instance.onCoordinatesUpdate(undefined)
        instance.onValueUpdate('')
      }
    }

    instance.clear()

    const eventNames = emits.mock.calls.map(call => call[0])
    expect(eventNames.filter(name => name === 'update:value')).toHaveLength(1)
    expect(eventNames.filter(name => name === 'update:modelValue')).toHaveLength(1)
    expect(eventNames.filter(name => name === 'update:place')).toHaveLength(1)
    expect(eventNames.filter(name => name === 'update:modelPlace')).toHaveLength(1)
    expect(eventNames.filter(name => name === 'update:coordinates')).toHaveLength(1)
    expect(eventNames.filter(name => name === 'update:modelCoordinates')).toHaveLength(1)
    expect(eventNames.filter(name => name === 'clear')).toHaveLength(1)
  })
})
