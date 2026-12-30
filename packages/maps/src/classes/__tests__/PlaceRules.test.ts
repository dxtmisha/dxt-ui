import { afterEach, describe, expect, it, vi } from 'vitest'
import { Geo } from '@dxtmisha/functional-basic'

import { PlaceRules } from '../abstract/PlaceRules'
import { OpenStreetMapPlace } from '../osm/OpenStreetMapPlace'

describe('PlaceRules', () => {
  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('matches rules by field, regex, polygon and applies overrides', async () => {
    vi.spyOn(Geo, 'getCountry').mockReturnValue('VN')

    const rules = new PlaceRules<unknown, OpenStreetMapPlace>([
      {
        userCountryCode: 'VN',
        secondaryCountries: [
          { countryCode: 'VN', secondaryCountryCodes: ['LA'] }
        ],
        rules: [
          {
            countryCode: 'VN',
            city: /^Ho Chi Minh/i,
            polygon: [
              { latitude: 10, longitude: 106 },
              { latitude: 10, longitude: 107 },
              { latitude: 11, longitude: 107 },
              { latitude: 11, longitude: 106 }
            ],
            override: { city: 'Saigon', district: 'Central' }
          }
        ]
      }
    ])

    expect(rules.getSecondaryCountryCodes('vn')).toEqual(['VN', 'LA'])

    const place = new OpenStreetMapPlace({
      osm_type: 'relation',
      osm_id: 1,
      lat: '10.77',
      lon: '106.7',
      address: {
        country: 'Vietnam',
        country_code: 'vn',
        city: 'Ho Chi Minh City'
      }
    }, 'en')

    await rules.apply(place)
    expect(place.getCity()).toBe('Saigon')
    expect(place.getDistrict()).toBe('Central')
    expect(place.getRaw()?.address?.city).toBe('Ho Chi Minh City')
  })

  it('supports neutral place resolver and function overrides', async () => {
    vi.spyOn(Geo, 'getCountry').mockReturnValue('US')

    const rules = new PlaceRules<unknown, OpenStreetMapPlace>([
      {
        userCountryCode: 'US',
        rules: [
          {
            city: 'Ho Chi Minh City',
            override: place => place.setCity('Saigon')
          }
        ]
      }
    ])

    const localized = new OpenStreetMapPlace({
      osm_type: 'relation',
      osm_id: 2,
      address: { city: 'Thành phố Hồ Chí Minh' }
    }, 'vi')

    const english = new OpenStreetMapPlace({
      osm_type: 'relation',
      osm_id: 2,
      address: { city: 'Ho Chi Minh City' }
    }, 'en')

    await rules.apply(localized, async () => english)
    expect(localized.getCity()).toBe('Saigon')
  })
})
