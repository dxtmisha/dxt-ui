import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ApiInstance, ErrorCenter, ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { AmapMapLoader } from '../amap/AmapMapLoader'
import { AmapPlace } from '../amap/AmapPlace'
import { AmapPlacesService } from '../amap/AmapPlacesService'
import { BaiduMapLoader } from '../baidu/BaiduMapLoader'
import { BaiduPlace } from '../baidu/BaiduPlace'
import { BaiduPlacesService } from '../baidu/BaiduPlacesService'
import { GoongMapLoader } from '../goong/GoongMapLoader'
import { GoongPlace } from '../goong/GoongPlace'
import { GoongPlacesService } from '../goong/GoongPlacesService'
import { OpenStreetMapPlace } from '../osm/OpenStreetMapPlace'
import { TwoGisMapLoader } from '../twogis/TwoGisMapLoader'
import { TwoGisPlace } from '../twogis/TwoGisPlace'
import { TwoGisPlacesService } from '../twogis/TwoGisPlacesService'
import { VietmapMapLoader } from '../vietmap/VietmapMapLoader'
import { VietmapPlace } from '../vietmap/VietmapPlace'
import { VietmapPlacesService } from '../vietmap/VietmapPlacesService'
import { YandexPlace } from '../yandex/YandexPlace'

describe('provider code-review regressions', () => {
  beforeEach(() => {
    ErrorCenter.setIsConsole(false)
  })

  afterEach(() => {
    vi.restoreAllMocks()
    ErrorCenter.reset()
    ErrorCenter.setIsConsole(true)
  })

  it('returns empty country and countryCode for empty China and Vietnam places', () => {
    const emptyAmap = new AmapPlace(undefined, 'en')
    const emptyBaidu = new BaiduPlace(undefined, 'en')
    const emptyGoong = new GoongPlace(undefined, 'vi')
    const emptyVietmap = new VietmapPlace(undefined, 'vi')

    for (const place of [emptyAmap, emptyBaidu, emptyGoong, emptyVietmap]) {
      expect(place.hasData()).toBe(false)
      expect(place.getCountry()).toBe('')
      expect(place.getCountryCode()).toBe('')
    }
  })

  it('guards against Null Island (0, 0) on empty/malformed coordinates in AMap and OSM places', () => {
    const malformedAmap = new AmapPlace({ id: '1', location: ',' }, 'en')
    expect(malformedAmap.getCoordinates()).toBeUndefined()

    const malformedOsm = new OpenStreetMapPlace({
      osm_type: 'node',
      osm_id: 1,
      lat: '',
      lon: '',
      name: '',
      display_name: 'Da Nang, Vietnam'
    }, 'en')
    expect(malformedOsm.getCoordinates()).toBeUndefined()
    expect(malformedOsm.getName()).toBe('Da Nang')
  })

  it('resolves Yandex most specific province and 2GIS country code + full_address_name', () => {
    const yandex = new YandexPlace({
      metaDataProperty: {
        GeocoderMetaData: {
          Address: {
            country_code: 'RU',
            Components: [
              { kind: 'country', name: 'Russia' },
              { kind: 'province', name: 'Central Federal District' },
              { kind: 'province', name: 'Moscow Oblast' }
            ]
          }
        }
      }
    }, 'en')
    expect(yandex.getRegion()).toBe('Moscow Oblast')

    const twoGis = new TwoGisPlace({
      id: 'dg-1',
      full_address_name: 'Москва, Тверская улица, 1',
      adm_div: [
        { type: 'country', name: 'Россия' },
        { type: 'city', name: 'Москва' }
      ],
      point: { lat: 55.7558, lon: 37.6173 }
    }, 'ru')
    expect(twoGis.getCountryCode()).toBe('RU')
    expect(twoGis.getFormattedAddress()).toBe('Москва, Тверская улица, 1')
  })

  it('converts Goong radius from meters to kilometers and reports API error envelopes', async () => {
    const customErrors = new ErrorCenterInstance()
    customErrors.setIsConsole(false)
    const errorHandler = vi.fn()
    customErrors.addHandler('maps', errorHandler)

    const getSpy = vi.spyOn(ApiInstance.prototype, 'get')
      .mockResolvedValueOnce({ status: 'OK', predictions: [] })
      .mockResolvedValueOnce({ status: 'REQUEST_DENIED', error_message: 'Invalid API key' })

    const goong = new GoongPlacesService(new GoongMapLoader({ apiKey: 'key' }), undefined, customErrors)
    await goong.autocomplete('Hanoi', {
      near: { latitude: 21.0285, longitude: 105.8542 },
      radius: 5000
    })

    const requestParams = getSpy.mock.calls[0]?.[0]?.request as Record<string, unknown>
    expect(requestParams.radius).toBe(5)

    const denied = await goong.autocomplete('Hanoi')
    expect(denied).toEqual([])
    expect(errorHandler).toHaveBeenCalledTimes(1)
  })

  it('reports AMap, Baidu and 2GIS API-level error envelopes and filters empty Vietmap details', async () => {
    const customErrors = new ErrorCenterInstance()
    customErrors.setIsConsole(false)
    const errorHandler = vi.fn()
    customErrors.addHandler('maps', errorHandler)

    vi.spyOn(ApiInstance.prototype, 'get').mockImplementation(async (config) => {
      if (config.path === 'assistant/inputtips') {
        return { status: '0', info: 'INVALID_USER_KEY' }
      }

      if (config.path === 'place/v2/suggestion') {
        return { status: 200, message: 'APP Failed' }
      }

      if (config.path === 'suggests') {
        return { meta: { code: 403, error: { message: 'Forbidden' } } }
      }

      if (config.path === 'place/v3') {
        return {}
      }

      return {}
    })

    const amap = new AmapPlacesService(new AmapMapLoader({ apiKey: 'k' }), undefined, customErrors)
    expect(await amap.autocomplete('Beijing')).toEqual([])

    const baidu = new BaiduPlacesService(new BaiduMapLoader({ apiKey: 'k' }), undefined, customErrors)
    expect(await baidu.autocomplete('Beijing')).toEqual([])

    const twoGis = new TwoGisPlacesService(new TwoGisMapLoader({ apiKey: 'k' }), undefined, customErrors)
    expect(await twoGis.autocomplete('Moscow')).toEqual([])

    expect(errorHandler).toHaveBeenCalledTimes(3)

    const vietmap = new VietmapPlacesService(new VietmapMapLoader({ apiKey: 'k' }), undefined, customErrors)
    const emptyDetails = await vietmap.getPlaceById('missing-ref')
    expect(emptyDetails.hasData()).toBe(false)
  })
})
