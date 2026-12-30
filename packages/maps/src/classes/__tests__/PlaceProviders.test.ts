import { describe, expect, it } from 'vitest'

import { OpenStreetMapPlace } from '../osm/OpenStreetMapPlace'
import { MapboxPlace } from '../mapbox/MapboxPlace'
import { YandexPlace } from '../yandex/YandexPlace'
import { TwoGisPlace } from '../twogis/TwoGisPlace'
import { AmapPlace } from '../amap/AmapPlace'
import { BaiduPlace } from '../baidu/BaiduPlace'
import { GoongPlace } from '../goong/GoongPlace'
import { VietmapPlace } from '../vietmap/VietmapPlace'
import { convertWgs84ToBd09, convertWgs84ToGcj02 } from '../../functions/convertCoordinates'
import { calculateDistance } from '../../functions/calculateDistance'

describe('Provider Place models', () => {
  it('parses OpenStreetMap Nominatim place', () => {
    const place = new OpenStreetMapPlace({
      osm_type: 'node',
      osm_id: 123,
      lat: '16.0544',
      lon: '108.2022',
      name: 'Dragon Bridge',
      display_name: 'Dragon Bridge, Hai Chau, Da Nang, Vietnam',
      category: 'tourism',
      type: 'attraction',
      boundingbox: ['16.05', '16.06', '108.20', '108.23'],
      address: {
        country: 'Vietnam',
        country_code: 'vn',
        state: 'Da Nang',
        city: 'Da Nang',
        suburb: 'Hai Chau',
        road: 'Nguyen Van Linh',
        house_number: '1',
        postcode: '550000'
      }
    }, 'en')

    expect(place.hasData()).toBe(true)
    expect(place.getId()).toBe('node:123')
    expect(place.getCountryCode()).toBe('VN')
    expect(place.getCity()).toBe('Da Nang')
    expect(place.getDistrict()).toBe('Hai Chau')
    expect(place.getStreet()).toBe('Nguyen Van Linh')
    expect(place.getHouseNumber()).toBe('1')
    expect(place.getPostalCode()).toBe('550000')
    expect(place.getCoordinates()).toEqual({ latitude: 16.0544, longitude: 108.2022 })
    expect(place.getBounds()?.northeast).toEqual({ latitude: 16.06, longitude: 108.23 })
    expect(place.toJSON().id).toBe('node:123')
  })

  it('parses Mapbox v6 feature', () => {
    const place = new MapboxPlace({
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [108.2022, 16.0544] },
      properties: {
        mapbox_id: 'mb-1',
        feature_type: 'address',
        name: '1 Bach Dang',
        full_address: '1 Bach Dang, Da Nang, Vietnam',
        bbox: [108.1, 16.0, 108.3, 16.1],
        context: {
          country: { name: 'Vietnam', country_code: 'vn' },
          region: { name: 'Da Nang' },
          place: { name: 'Da Nang' },
          district: { name: 'Hai Chau' },
          street: { name: 'Bach Dang' },
          address: { address_number: '1' },
          postcode: { name: '550000' }
        }
      }
    }, 'en')

    expect(place.getId()).toBe('mb-1')
    expect(place.getCountryCode()).toBe('VN')
    expect(place.getCoordinates()).toEqual({ latitude: 16.0544, longitude: 108.2022 })
    expect(place.getDistrict()).toBe('Hai Chau')
    expect(place.getStreet()).toBe('Bach Dang')
  })

  it('parses Yandex GeoObject and 2GIS Catalog item', () => {
    const yandexPlace = new YandexPlace({
      name: 'Red Square',
      uri: 'ymapsbm1://geo?id=1',
      Point: { pos: '37.6208 55.7539' },
      boundedBy: { Envelope: { lowerCorner: '37.61 55.75', upperCorner: '37.63 55.76' } },
      metaDataProperty: {
        GeocoderMetaData: {
          kind: 'street',
          Address: {
            country_code: 'RU',
            formatted: 'Moscow, Red Square',
            postal_code: '109012',
            Components: [
              { kind: 'country', name: 'Russia' },
              { kind: 'province', name: 'Moscow' },
              { kind: 'locality', name: 'Moscow' },
              { kind: 'street', name: 'Red Square' }
            ]
          }
        }
      }
    }, 'en')

    expect(yandexPlace.getCountryCode()).toBe('RU')
    expect(yandexPlace.getCity()).toBe('Moscow')
    expect(yandexPlace.getCoordinates()).toEqual({ latitude: 55.7539, longitude: 37.6208 })
    expect(yandexPlace.getPostalCode()).toBe('109012')

    const twoGisPlace = new TwoGisPlace({
      id: '2gis-1',
      name: 'GUM',
      full_name: 'Moscow, Red Square, 3',
      type: 'building',
      point: { lat: 55.7547, lon: 37.6215 },
      adm_div: [
        { type: 'country', name: 'Russia' },
        { type: 'region', name: 'Moscow' },
        { type: 'city', name: 'Moscow' },
        { type: 'district', name: 'Tverskoy' }
      ],
      address: {
        postcode: '109012',
        components: [{ street: 'Red Square', number: '3' }]
      }
    }, 'en')

    expect(twoGisPlace.getCity()).toBe('Moscow')
    expect(twoGisPlace.getDistrict()).toBe('Tverskoy')
    expect(twoGisPlace.getHouseNumber()).toBe('3')
    expect(twoGisPlace.getCoordinates()).toEqual({ latitude: 55.7547, longitude: 37.6215 })
  })

  it('converts AMap GCJ-02 and Baidu BD-09 coordinates back to WGS-84', () => {
    const beijingWgs84 = { latitude: 39.9042, longitude: 116.4074 }
    const gcj = convertWgs84ToGcj02(beijingWgs84)
    const bd = convertWgs84ToBd09(beijingWgs84)

    const amapPlace = new AmapPlace({
      id: 'amap-1',
      name: 'Tiananmen',
      formatted_address: 'Beijing, Dongcheng',
      province: 'Beijing',
      city: [],
      district: 'Dongcheng',
      location: `${gcj.longitude},${gcj.latitude}`
    }, 'en', 'wgs84')

    expect(amapPlace.getCity()).toBe('Beijing')
    expect(amapPlace.getCountryCode()).toBe('CN')
    expect(calculateDistance(beijingWgs84, amapPlace.getCoordinates()!)).toBeLessThan(10)

    const baiduPlace = new BaiduPlace({
      uid: 'bd-1',
      name: 'Tiananmen',
      address: 'Beijing, Dongcheng',
      city: 'Beijing',
      district: 'Dongcheng',
      location: { lat: bd.latitude, lng: bd.longitude }
    }, 'en', 'wgs84')

    expect(baiduPlace.getId()).toBe('bd-1')
    expect(baiduPlace.getCountryCode()).toBe('CN')
    expect(calculateDistance(beijingWgs84, baiduPlace.getCoordinates()!)).toBeLessThan(10)
  })

  it('parses Goong and Vietmap places', () => {
    const goongPlace = new GoongPlace({
      place_id: 'goong-1',
      name: 'Hoan Kiem Lake',
      formatted_address: 'Hoan Kiem, Hanoi',
      compound: { province: 'Hanoi', district: 'Hoan Kiem' },
      geometry: { location: { lat: 21.0285, lng: 105.8542 } }
    }, 'vi')

    expect(goongPlace.getCountryCode()).toBe('VN')
    expect(goongPlace.getCity()).toBe('Hanoi')
    expect(goongPlace.getDistrict()).toBe('Hoan Kiem')

    const vietmapPlace = new VietmapPlace({
      ref_id: 'vm-1',
      name: 'Ben Thanh Market',
      display: 'Ben Thanh Market, District 1, Ho Chi Minh City',
      hs_num: '12',
      street: 'Le Loi',
      district: 'District 1',
      city: 'Ho Chi Minh City',
      lat: 10.7725,
      lng: 106.6980
    }, 'vi')

    expect(vietmapPlace.getId()).toBe('vm-1')
    expect(vietmapPlace.getCountryCode()).toBe('VN')
    expect(vietmapPlace.getStreet()).toBe('Le Loi')
    expect(vietmapPlace.getHouseNumber()).toBe('12')
  })
})
