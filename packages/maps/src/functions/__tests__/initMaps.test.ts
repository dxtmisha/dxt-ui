import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Geo, ServerStorage } from '@dxtmisha/functional-basic'

import { MapConfig } from '../../classes/MapConfig'
import { PlaceRules } from '../../classes/abstract/PlaceRules'
import { initMaps } from '../initMaps'
import { MapProvider, MapZoomLevel } from '../../types/mapsTypes'

describe('initMaps', () => {
  beforeEach(() => {
    ServerStorage.setErrorStatus(true)
    MapConfig.reset()
  })

  afterEach(() => {
    MapConfig.reset()
    ServerStorage.reset()
    vi.restoreAllMocks()
  })

  it('configures a single provider string and provider options', () => {
    const result = initMaps({
      provider: 'google',
      providers: {
        google: {
          apiKey: 'GOOGLE_KEY',
          mapId: 'DEMO_MAP_ID'
        }
      },
      viewOptions: {
        zoom: MapZoomLevel.district
      }
    })

    expect(result).toBe(MapConfig)
    expect(MapConfig.isConfigured()).toBe(true)
    expect(MapConfig.getProvider()).toBe(MapProvider.google)
    expect(MapConfig.getProviderOptions(MapProvider.google)).toEqual({
      apiKey: 'GOOGLE_KEY',
      mapId: 'DEMO_MAP_ID'
    })
    expect(MapConfig.getViewOptions()).toEqual({
      zoom: MapZoomLevel.district
    })
  })

  it('configures a country-to-provider map with default fallback', () => {
    const countrySpy = vi.spyOn(Geo, 'getCountry')

    initMaps({
      provider: {
        VN: 'vietmap',
        RU: 'yandex',
        CN: 'amap',
        default: 'google'
      },
      providers: {
        vietmap: { apiKey: 'VIETMAP_KEY' },
        yandex: { apiKey: 'YANDEX_KEY' },
        amap: { apiKey: 'AMAP_KEY', securityJsCode: 'AMAP_SECRET' },
        google: { apiKey: 'GOOGLE_KEY', mapId: 'MAP_ID' }
      }
    })

    countrySpy.mockReturnValue('VN')
    expect(MapConfig.getProvider()).toBe(MapProvider.vietmap)

    countrySpy.mockReturnValue('RU')
    expect(MapConfig.getProvider()).toBe(MapProvider.yandex)

    countrySpy.mockReturnValue('CN')
    expect(MapConfig.getProvider()).toBe(MapProvider.amap)

    countrySpy.mockReturnValue('GB')
    expect(MapConfig.getProvider()).toBe(MapProvider.google)
  })

  it('replaces previous configuration cleanly when called again', () => {
    initMaps({
      provider: MapProvider.yandex,
      providers: {
        yandex: { apiKey: 'OLD_YANDEX_KEY' }
      }
    })

    initMaps({
      provider: MapProvider.mapbox,
      providers: {
        mapbox: { apiKey: 'NEW_MAPBOX_KEY' }
      }
    })

    expect(MapConfig.getProvider()).toBe(MapProvider.mapbox)
    expect(MapConfig.hasProviderOptions(MapProvider.yandex)).toBe(false)
    expect(MapConfig.getProviderOptions(MapProvider.mapbox)).toEqual({ apiKey: 'NEW_MAPBOX_KEY' })
  })

  it('works with empty options and resolves to OpenStreetMap by default', () => {
    initMaps()

    expect(MapConfig.isConfigured()).toBe(true)
    expect(MapConfig.getProvider()).toBe(MapProvider.openStreetMap)
  })

  it('accepts a PlaceRules instance directly in initMaps', () => {
    const placeRules = new PlaceRules([
      {
        userCountryCode: 'VN',
        rules: [
          { countryCode: 'VN', city: 'Ho Chi Minh City', override: { city: 'Saigon' } }
        ]
      }
    ])

    initMaps({
      provider: MapProvider.vietmap,
      providers: { vietmap: { apiKey: 'VIETMAP_KEY' } },
      rules: placeRules
    })

    expect(MapConfig.hasRules()).toBe(true)
    expect(MapConfig.getPlaceRules()).toBe(placeRules)
    expect(MapConfig.getRules()).toHaveLength(1)
  })
})
