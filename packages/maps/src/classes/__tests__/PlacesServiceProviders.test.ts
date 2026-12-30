import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiInstance, ErrorCenter } from '@dxtmisha/functional-basic'

import { OpenStreetMapLoader } from '../osm/OpenStreetMapLoader'
import { OpenStreetMapPlacesService } from '../osm/OpenStreetMapPlacesService'
import { MapboxMapLoader } from '../mapbox/MapboxMapLoader'
import { MapboxPlacesService } from '../mapbox/MapboxPlacesService'
import { YandexMapLoader } from '../yandex/YandexMapLoader'
import { YandexPlacesService } from '../yandex/YandexPlacesService'
import { TwoGisMapLoader } from '../twogis/TwoGisMapLoader'
import { TwoGisPlacesService } from '../twogis/TwoGisPlacesService'
import { AmapMapLoader } from '../amap/AmapMapLoader'
import { AmapPlacesService } from '../amap/AmapPlacesService'
import { BaiduMapLoader } from '../baidu/BaiduMapLoader'
import { BaiduPlacesService } from '../baidu/BaiduPlacesService'
import { GoongMapLoader } from '../goong/GoongMapLoader'
import { GoongPlacesService } from '../goong/GoongPlacesService'
import { VietmapMapLoader } from '../vietmap/VietmapMapLoader'
import { VietmapPlacesService } from '../vietmap/VietmapPlacesService'

describe('Provider PlacesService implementations', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  it('queries OpenStreetMap Nominatim for autocomplete, details and reverseGeocode', async () => {
    const getSpy = vi.spyOn(ApiInstance.prototype, 'get').mockImplementation(async (config) => {
      if (config.path === 'search') {
        return [{
          osm_type: 'node',
          osm_id: 42,
          lat: '16.0544',
          lon: '108.2022',
          name: 'Da Nang',
          display_name: 'Da Nang, Vietnam',
          address: { country: 'Vietnam', country_code: 'vn', city: 'Da Nang' }
        }]
      }

      if (config.path === 'lookup' || config.path === 'reverse') {
        return config.path === 'lookup'
          ? [{ osm_type: 'node', osm_id: 42, lat: '16.0544', lon: '108.2022', display_name: 'Da Nang, Vietnam', address: { country_code: 'vn', city: 'Da Nang' } }]
          : { osm_type: 'node', osm_id: 42, lat: '16.0544', lon: '108.2022', display_name: 'Da Nang, Vietnam', address: { country_code: 'vn', city: 'Da Nang' } }
      }

      return []
    })

    const service = new OpenStreetMapPlacesService(new OpenStreetMapLoader({ language: 'en' }))
    const suggestions = await service.autocomplete('Da Nang', { countryCode: 'VN', type: 'city' })
    expect(suggestions).toHaveLength(1)
    expect(suggestions[0].id).toBe('node:42')

    const place = await service.getPlaceById('node:42')
    expect(place.getCity()).toBe('Da Nang')

    const reversed = await service.reverseGeocode({ latitude: 16.0544, longitude: 108.2022 })
    expect(reversed.getCountryCode()).toBe('VN')
    expect(getSpy).toHaveBeenCalledTimes(3)
  })

  it('queries Mapbox, Yandex and 2GIS services', async () => {
    vi.spyOn(ApiInstance.prototype, 'get').mockImplementation(async (config) => {
      if (config.path === 'forward') {
        return {
          features: [{
            geometry: { coordinates: [108.2022, 16.0544] },
            properties: {
              mapbox_id: 'mb-1',
              name: 'Da Nang',
              full_address: 'Da Nang, Vietnam',
              context: { country: { name: 'Vietnam', country_code: 'vn' }, place: { name: 'Da Nang' } }
            }
          }]
        }
      }

      if (config.path === 'suggest') {
        return { results: [{ title: { text: 'Moscow' }, subtitle: { text: 'Russia' }, uri: 'ya-1' }] }
      }

      if (config.path === 'suggests') {
        return { result: { items: [{ id: 'dg-1', name: 'Novosibirsk', full_name: 'Novosibirsk, Russia', point: { lat: 55.0, lon: 82.9 } }] } }
      }

      return {}
    })

    const mapbox = new MapboxPlacesService(new MapboxMapLoader({ apiKey: 'mb-key' }))
    const mapboxCoords = await mapbox.geocode('Da Nang', { countryCode: 'VN' })
    expect(mapboxCoords).toEqual({ latitude: 16.0544, longitude: 108.2022 })

    const yandex = new YandexPlacesService(new YandexMapLoader({ apiKey: 'ya-key' }))
    const yandexSuggestions = await yandex.autocomplete('Mos')
    expect(yandexSuggestions[0].id).toBe('ya-1')

    const twoGis = new TwoGisPlacesService(new TwoGisMapLoader({ apiKey: 'dg-key' }))
    const twoGisSuggestions = await twoGis.autocomplete('Novosib')
    expect(twoGisSuggestions[0].id).toBe('dg-1')
  })

  it('queries AMap, Baidu, Goong and Vietmap services', async () => {
    vi.spyOn(ApiInstance.prototype, 'get').mockImplementation(async (config) => {
      if (config.path === 'assistant/inputtips') {
        return { tips: [{ id: 'amap-1', name: 'Forbidden City', district: 'Beijing', location: '116.397,39.916' }] }
      }

      if (config.path === 'place/v2/suggestion') {
        return { result: [{ uid: 'bd-1', name: 'West Lake', city: 'Hangzhou', location: { lat: 30.25, lng: 120.14 } }] }
      }

      if (config.path === 'Place/AutoComplete') {
        return { predictions: [{ place_id: 'goong-1', description: 'Hoan Kiem, Hanoi', structured_formatting: { main_text: 'Hoan Kiem', secondary_text: 'Hanoi' } }] }
      }

      if (config.path === 'autocomplete/v3') {
        return [{ ref_id: 'vm-1', name: 'Ben Thanh', display: 'Ben Thanh, District 1', lat: 10.77, lng: 106.69 }]
      }

      return {}
    })

    const amap = new AmapPlacesService(new AmapMapLoader({ apiKey: 'amap-key' }))
    expect((await amap.autocomplete('Forbidden'))[0].id).toBe('amap-1')

    const baidu = new BaiduPlacesService(new BaiduMapLoader({ apiKey: 'baidu-key' }))
    expect((await baidu.autocomplete('West'))[0].id).toBe('bd-1')

    const goong = new GoongPlacesService(new GoongMapLoader({ apiKey: 'goong-key' }))
    expect((await goong.autocomplete('Hoan'))[0].id).toBe('goong-1')

    const vietmap = new VietmapPlacesService(new VietmapMapLoader({ apiKey: 'vm-key' }))
    expect((await vietmap.autocomplete('Ben'))[0].id).toBe('vm-1')
  })

  it('reports provider errors to ErrorCenter and returns empty results', async () => {
    vi.spyOn(ApiInstance.prototype, 'get').mockRejectedValue(new Error('Network down'))
    const handler = vi.fn()
    ErrorCenter.addHandler('maps', handler)

    const service = new OpenStreetMapPlacesService(new OpenStreetMapLoader())
    const results = await service.searchPlaces('Da Nang')

    expect(results).toEqual([])
    expect(handler).toHaveBeenCalledTimes(1)
  })
})
