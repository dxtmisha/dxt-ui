// @vitest-environment jsdom
import './testWarnings'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { computed, createApp, defineComponent, h, nextTick, provide, reactive, shallowRef } from 'vue'
import type { ConstrClasses } from '@dxtmisha/functional'
import type { MapCoordinates, MapPlaceData } from '@dxtmisha/maps'

import { MAP_CONTEXT_KEY, type MapContext } from '../../../types/mapTypes'
import type { InputPlaceSelectEvent } from '../../InputPlace'
import { MapControlSearchDesign } from '../MapControlSearchDesign'
import type { MapControlSearchProps } from '../props'
import type {
  MapControlSearchClasses,
  MapControlSearchComponents,
  MapControlSearchExpose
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

describe('MapControlSearch (Integration)', () => {
  it('inherits MapContext, executes full init -> search -> select -> flyTo -> marker -> focus/blur -> clear -> unmount lifecycle', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const flyToSpy = vi.fn()
    const registerMarkerSpy = vi.fn()
    const unregisterMarkerSpy = vi.fn()
    const emits = vi.fn()
    const context = createMockContext({
      flyTo: flyToSpy,
      registerMarker: registerMarkerSpy,
      unregisterMarker: unregisterMarkerSpy
    })

    const receivedProps: Array<Record<string, unknown>> = []
    const sampleCoordinates: MapCoordinates = { latitude: 16.0611, longitude: 108.2275 }
    const samplePlace: MapPlaceData = {
      id: 'dragon-bridge',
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
      coordinates: sampleCoordinates,
      types: ['tourist_attraction']
    }

    const searchSpy = vi.fn(async () => [
      { id: 'dragon-bridge', title: 'Dragon Bridge', subtitle: 'Da Nang, Vietnam' }
    ])

    const MockInputPlace = defineComponent({
      inheritAttrs: false,
      emits: ['select', 'error', 'update:value', 'update:place', 'update:coordinates'],
      setup(_props, { attrs, emit, expose }) {
        const inputElement = shallowRef<HTMLInputElement | undefined>()

        expose({
          elementHtml: inputElement,
          toFocus: () => {
            inputElement.value?.focus()
          },
          clear: () => {
            emit('update:place', undefined)
            emit('update:coordinates', undefined)
            emit('update:value', '')
          },
          search: searchSpy
        })

        return () => {
          receivedProps.push({ ...attrs })
          return h('div', { class: 'mock-input-place' }, [
            h('input', {
              ref: inputElement,
              type: 'search',
              class: 'mock-native-input'
            }),
            h('button', {
              type: 'button',
              class: 'trigger-select',
              onClick: () => {
                const selectEvent: InputPlaceSelectEvent = {
                  value: 'Dragon Bridge, Da Nang, Vietnam',
                  data: samplePlace,
                  coordinates: sampleCoordinates,
                  placeType: 'address'
                }
                emit('update:place', samplePlace)
                emit('update:coordinates', sampleCoordinates)
                emit('update:value', selectEvent.value)
                emit('select', selectEvent)
              }
            }, 'Select'),
            h('button', {
              type: 'button',
              class: 'trigger-clear',
              onClick: () => {
                emit('update:place', undefined)
                emit('update:coordinates', undefined)
                emit('update:value', '')
              }
            }, 'Clear')
          ])
        }
      }
    })

    const props = reactive<MapControlSearchProps>({
      placeholder: 'Find place on map'
    })
    let exposed: MapControlSearchExpose | undefined

    const SearchChild = defineComponent({
      setup() {
        const design = new MapControlSearchDesign<
          MapControlSearchComponents,
          MapControlSearchExpose,
          MapControlSearchClasses,
          MapControlSearchProps
        >('d1.mapControlSearch', props, {
          emits,
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlSearch': true } })),
          components: {
            inputPlace: MockInputPlace
          }
        })

        exposed = design.expose()
        return design.render()
      }
    })

    const app = createApp(defineComponent({
      setup() {
        provide(MAP_CONTEXT_KEY, context)
        return () => h(SearchChild)
      }
    }))

    app.mount(host)
    await nextTick()

    expect(host.querySelector('[role="search"]')).not.toBeNull()
    expect(receivedProps[0].provider).toBe('google')
    expect(receivedProps[0].providerCountryCode).toBe('VN')
    expect(receivedProps[0].near).toEqual({ latitude: 16.0544, longitude: 108.2022 })
    expect(receivedProps[0].strict).toBe(false)
    expect(receivedProps[0]['aria-label']).toBe('Find place on map')

    // Imperative focus and blur against realistic InputPlaceExpose (toFocus + elementHtml)
    const mockInput = host.querySelector('.mock-native-input') as HTMLInputElement
    exposed?.focus()
    expect(document.activeElement).toBe(mockInput)
    exposed?.blur()
    expect(document.activeElement).not.toBe(mockInput)

    // Imperative search delegation
    const suggestions = await exposed?.search('Dragon')
    expect(searchSpy).toHaveBeenCalledWith('Dragon')
    expect(suggestions).toHaveLength(1)

    // Select suggestion -> flyTo + marker registration
    ;(host.querySelector('.trigger-select') as HTMLButtonElement).click()
    await nextTick()

    expect(flyToSpy).toHaveBeenCalledWith(sampleCoordinates, 16)
    expect(registerMarkerSpy).toHaveBeenCalledWith(
      '__map-control-search-result__',
      expect.objectContaining({
        id: '__map-control-search-result__',
        coordinates: sampleCoordinates,
        title: 'Dragon Bridge'
      })
    )
    expect(emits).toHaveBeenCalledWith('select', expect.objectContaining({
      value: 'Dragon Bridge, Da Nang, Vietnam',
      coordinates: sampleCoordinates
    }))
    expect(exposed?.getCoordinates()).toEqual(sampleCoordinates)
    expect(exposed?.getPlace()).toEqual(samplePlace)

    // Clear via InputPlace cancel button emits each clear/model event exactly once
    emits.mockClear()
    ;(host.querySelector('.trigger-clear') as HTMLButtonElement).click()
    await nextTick()

    expect(unregisterMarkerSpy).toHaveBeenCalledWith('__map-control-search-result__')
    expect(emits.mock.calls.filter(call => call[0] === 'clear')).toHaveLength(1)
    expect(emits.mock.calls.filter(call => call[0] === 'update:place')).toHaveLength(1)
    expect(emits.mock.calls.filter(call => call[0] === 'update:coordinates')).toHaveLength(1)
    expect(exposed?.getCoordinates()).toBeUndefined()

    // Select again and verify automatic marker cleanup on unmount
    unregisterMarkerSpy.mockClear()
    ;(host.querySelector('.trigger-select') as HTMLButtonElement).click()
    await nextTick()
    expect(registerMarkerSpy).toHaveBeenCalledTimes(2)

    app.unmount()
    expect(unregisterMarkerSpy).toHaveBeenCalledWith('__map-control-search-result__')
  })

  it('renders native fallback search input in standalone mode without MapContext', async () => {
    const host = document.createElement('div')
    document.body.appendChild(host)
    cleanups.push(() => host.remove())

    const emits = vi.fn()
    const props = reactive<MapControlSearchProps>({
      placeholder: 'Search city'
    })

    const SearchChild = defineComponent({
      setup() {
        const design = new MapControlSearchDesign<
          MapControlSearchComponents,
          MapControlSearchExpose,
          MapControlSearchClasses,
          MapControlSearchProps
        >('d1.mapControlSearch', props, {
          emits,
          classes: computed<ConstrClasses>(() => ({ main: { 'd1-mapControlSearch': true } }))
        })

        return design.render()
      }
    })

    const app = createApp(SearchChild)
    app.mount(host)
    cleanups.push(() => app.unmount())
    await nextTick()

    const nativeInput = host.querySelector('input[type="search"]') as HTMLInputElement | null
    expect(nativeInput).not.toBeNull()
    expect(nativeInput?.placeholder).toBe('Search city')
    expect(nativeInput?.getAttribute('aria-label')).toBe('Search city')

    nativeInput!.value = 'Hanoi'
    nativeInput!.dispatchEvent(new Event('input'))
    await nextTick()

    expect(emits).toHaveBeenCalledWith('update:value', 'Hanoi')

    nativeInput!.value = ''
    nativeInput!.dispatchEvent(new Event('input'))
    await nextTick()

    expect(emits).toHaveBeenCalledWith('clear')
  })
})
