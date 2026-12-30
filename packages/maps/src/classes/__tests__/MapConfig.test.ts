import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  ErrorCenterError,
  ErrorCenterInstance,
  Geo,
  ServerStorage
} from '@dxtmisha/functional-basic'

import { DEFAULT_MAP_PROVIDER, MapConfig } from '../MapConfig'
import type { PlaceAbstract } from '../abstract/PlaceAbstract'
import { PlaceRules } from '../abstract/PlaceRules'
import { MapProvider, MapZoomLevel, type PlaceRuleSet } from '../../types/mapsTypes'
import type { MapProviderName } from '../../types/mapsConfigTypes'

describe('MapConfig', () => {
  beforeEach(() => {
    ServerStorage.setErrorStatus(true)
    MapConfig.reset()
  })

  afterEach(() => {
    MapConfig.reset()
    ServerStorage.reset()
    vi.restoreAllMocks()
  })

  it('exposes safe defaults before initialization', () => {
    expect(MapConfig.isConfigured()).toBe(false)
    expect(MapConfig.getProviderSelection()).toBeUndefined()
    expect(MapConfig.getProvider()).toBe(DEFAULT_MAP_PROVIDER)
    expect(MapConfig.getProvider('VN')).toBe(MapProvider.openStreetMap)
    expect(MapConfig.getRules()).toEqual([])
    expect(MapConfig.getViewOptions()).toBeUndefined()
    expect(MapConfig.hasProviderOptions(MapProvider.google)).toBe(false)
  })

  it('stores and resolves a single provider string regardless of country', () => {
    vi.spyOn(Geo, 'getCountry').mockReturnValue('VN')

    MapConfig.setProvider('google')

    expect(MapConfig.isConfigured()).toBe(true)
    expect(MapConfig.getProviderSelection()).toBe(MapProvider.google)
    expect(MapConfig.getProvider()).toBe(MapProvider.google)
    expect(MapConfig.getProvider('RU')).toBe(MapProvider.google)
    expect(MapConfig.getProvider('CN')).toBe(MapProvider.google)
  })

  it('resolves country-to-provider maps using Geo.getCountry, explicit countryCode, and default fallback', () => {
    const countrySpy = vi.spyOn(Geo, 'getCountry')

    MapConfig.setProvider({
      vn: 'vietmap',
      ru: MapProvider.yandex,
      CN: 'amap',
      default: 'google'
    })

    expect(MapConfig.getProviderSelection()).toEqual({
      VN: MapProvider.vietmap,
      RU: MapProvider.yandex,
      CN: MapProvider.amap,
      default: MapProvider.google
    })

    countrySpy.mockReturnValue('VN')
    expect(MapConfig.getProvider()).toBe(MapProvider.vietmap)

    countrySpy.mockReturnValue('RU')
    expect(MapConfig.getProvider()).toBe(MapProvider.yandex)

    countrySpy.mockReturnValue('CN')
    expect(MapConfig.getProvider()).toBe(MapProvider.amap)

    countrySpy.mockReturnValue('US')
    expect(MapConfig.getProvider()).toBe(MapProvider.google)

    // Explicit countryCode overrides Geo.getCountry()
    expect(MapConfig.getProvider('vn')).toBe(MapProvider.vietmap)
    expect(MapConfig.getProvider(' ru ')).toBe(MapProvider.yandex)
    expect(MapConfig.getProvider('DE')).toBe(MapProvider.google)
  })

  it('falls back to DEFAULT_MAP_PROVIDER when a country map has no matching country and no default', () => {
    vi.spyOn(Geo, 'getCountry').mockReturnValue('US')

    MapConfig.setProvider({
      VN: MapProvider.vietmap
    })

    expect(MapConfig.getProvider()).toBe(MapProvider.openStreetMap)
    expect(MapConfig.getProvider('VN')).toBe(MapProvider.vietmap)
  })

  it('upgrades single provider to country map on setProviderByCountry and removes overrides cleanly', () => {
    MapConfig.setProvider(MapProvider.google)
    MapConfig.setProviderByCountry('vn', MapProvider.goong)

    expect(MapConfig.getProviderSelection()).toEqual({
      default: MapProvider.google,
      VN: MapProvider.goong
    })
    expect(MapConfig.getProvider('VN')).toBe(MapProvider.goong)
    expect(MapConfig.getProvider('US')).toBe(MapProvider.google)

    MapConfig.setProviderByCountry('default', MapProvider.mapbox)
    expect(MapConfig.getProvider('US')).toBe(MapProvider.mapbox)

    // Prototype keys and empty keys are ignored safely
    const revisionBeforeIgnored = MapConfig.getRevision()
    MapConfig.setProviderByCountry('   ', MapProvider.yandex)
    MapConfig.setProviderByCountry('__proto__', MapProvider.yandex)
    expect(MapConfig.getRevision()).toBe(revisionBeforeIgnored)

    MapConfig.removeProviderByCountry('VN')
    expect(MapConfig.getProvider('VN')).toBe(MapProvider.mapbox)

    MapConfig.removeProviderByCountry('default')
    expect(MapConfig.getProviderSelection()).toBeUndefined()
    expect(MapConfig.getProvider('VN')).toBe(MapProvider.openStreetMap)
  })

  it('merges shared loaderOptions with provider options and strips Google mapId from loader options', () => {
    MapConfig.set({
      provider: MapProvider.google,
      loaderOptions: {
        language: 'en',
        timeout: 12000
      },
      providers: {
        google: {
          apiKey: 'GOOGLE_KEY',
          mapId: 'PROD_MAP_ID',
          region: 'US'
        },
        openStreetMap: {
          email: 'maps@example.com',
          tileUrls: {
            roadmap: 'https://tiles.example.com/{z}/{x}/{y}.png'
          }
        },
        amap: {
          apiKey: 'AMAP_KEY',
          plugins: ['AMap.Scale']
        }
      }
    })

    expect(MapConfig.hasProviderOptions(MapProvider.google)).toBe(true)
    expect(MapConfig.getProviderOptions(MapProvider.google)).toEqual({
      apiKey: 'GOOGLE_KEY',
      mapId: 'PROD_MAP_ID',
      region: 'US'
    })

    const googleLoaderOptions = MapConfig.getLoaderOptions(MapProvider.google)
    expect(googleLoaderOptions).toEqual({
      apiKey: 'GOOGLE_KEY',
      language: 'en',
      timeout: 12000,
      region: 'US'
    })
    expect('mapId' in googleLoaderOptions).toBe(false)

    // Unconfigured key-requiring provider receives empty string apiKey
    expect(MapConfig.getLoaderOptions(MapProvider.mapbox)).toEqual({
      apiKey: '',
      language: 'en',
      timeout: 12000
    })

    // OpenStreetMap does not require an apiKey
    const openStreetMapOptions = MapConfig.getLoaderOptions(MapProvider.openStreetMap)
    expect(openStreetMapOptions).toEqual({
      language: 'en',
      timeout: 12000,
      email: 'maps@example.com',
      tileUrls: {
        roadmap: 'https://tiles.example.com/{z}/{x}/{y}.png'
      }
    })
    expect('apiKey' in openStreetMapOptions).toBe(false)
  })

  it('defensively clones inputs and outputs to prevent external mutation', () => {
    const providerMap: Record<string, MapProviderName> = {
      VN: MapProvider.vietmap,
      default: MapProvider.google
    }
    const amapPlugins = ['AMap.Scale']
    const viewOptions = {
      center: { latitude: 16.0544, longitude: 108.2022 },
      zoom: MapZoomLevel.city,
      controls: { zoom: true, scale: false }
    }

    MapConfig.set({
      provider: providerMap,
      providers: {
        amap: {
          apiKey: 'AMAP_KEY',
          plugins: amapPlugins
        }
      },
      viewOptions
    })

    // Mutate caller inputs after set()
    providerMap.VN = MapProvider.baidu
    amapPlugins.push('AMap.ToolBar')
    viewOptions.center.latitude = 0
    viewOptions.controls.zoom = false

    expect(MapConfig.getProvider('VN')).toBe(MapProvider.vietmap)
    expect(MapConfig.getProviderOptions(MapProvider.amap)?.plugins).toEqual(['AMap.Scale'])
    expect(MapConfig.getViewOptions()).toEqual({
      center: { latitude: 16.0544, longitude: 108.2022 },
      zoom: MapZoomLevel.city,
      controls: { zoom: true, scale: false }
    })

    // Mutate returned snapshot
    const snapshot = MapConfig.get()
    if (snapshot.viewOptions?.controls) {
      (snapshot.viewOptions.controls as { zoom?: boolean }).zoom = false
    }

    expect(MapConfig.getViewOptions()?.controls?.zoom).toBe(true)
  })

  it('validates provider names atomically without corrupting previously stored configuration', () => {
    const customErrorCenter = new ErrorCenterInstance()
    customErrorCenter.setIsConsole(false)

    MapConfig.set({
      provider: MapProvider.yandex,
      providers: {
        yandex: { apiKey: 'YANDEX_KEY' }
      },
      errorCenter: customErrorCenter
    })

    const revisionBeforeFailure = MapConfig.getRevision()

    expect(() => {
      MapConfig.set({
        provider: 'invalidProvider' as MapProviderName,
        providers: {
          google: { apiKey: 'SHOULD_NOT_BE_SAVED' }
        },
        errorCenter: customErrorCenter
      })
    }).toThrow(ErrorCenterError)

    try {
      MapConfig.set({
        provider: {
          VN: 'unknownMap' as MapProviderName
        },
        errorCenter: customErrorCenter
      })
    } catch (error) {
      expect(error).toBeInstanceOf(ErrorCenterError)
      if (error instanceof ErrorCenterError) {
        expect(error.getGroup()).toBe('maps')
        expect(error.getCode()).toBe('invalidProvider')
      }
    }

    // Prior configuration remained completely intact
    expect(MapConfig.getRevision()).toBe(revisionBeforeFailure)
    expect(MapConfig.getProvider()).toBe(MapProvider.yandex)
    expect(MapConfig.getProviderOptions(MapProvider.yandex)).toEqual({ apiKey: 'YANDEX_KEY' })
    expect(MapConfig.hasProviderOptions(MapProvider.google)).toBe(false)
  })

  it('increments revision on mutations and resets cleanly', () => {
    const initialRevision = MapConfig.getRevision()

    MapConfig.setProvider(MapProvider.mapbox)
    expect(MapConfig.getRevision()).toBe(initialRevision + 1)

    MapConfig.setProviderOptions(MapProvider.mapbox, { apiKey: 'MAPBOX_TOKEN' })
    expect(MapConfig.getRevision()).toBe(initialRevision + 2)

    MapConfig.setProviderOptions(MapProvider.mapbox, undefined)
    expect(MapConfig.hasProviderOptions(MapProvider.mapbox)).toBe(false)
    expect(MapConfig.getRevision()).toBe(initialRevision + 3)

    MapConfig.reset()
    expect(MapConfig.isConfigured()).toBe(false)
    expect(MapConfig.getProvider()).toBe(DEFAULT_MAP_PROVIDER)
    expect(MapConfig.getRevision()).toBe(initialRevision + 4)
  })

  it('registers custom providers via set, addCustomProvider, and merges options with proper precedence', () => {
    const customLoaderFactory = vi.fn()

    MapConfig.set({
      provider: {
        KR: 'naver',
        default: MapProvider.google
      },
      loaderOptions: {
        language: 'ko',
        timeout: 8000
      },
      providers: {
        google: { apiKey: 'GOOGLE_KEY', mapId: 'MAP_ID' },
        naver: { apiKey: 'OVERRIDE_NAVER_KEY', region: 'KR' }
      },
      customProviders: {
        naver: {
          options: {
            apiKey: 'DEFAULT_NAVER_KEY',
            clientSecret: 'NAVER_SECRET'
          },
          createLoader: customLoaderFactory
        }
      }
    })

    expect(MapConfig.isBuiltInProvider('naver')).toBe(false)
    expect(MapConfig.isCustomProvider('naver')).toBe(true)
    expect(MapConfig.isProvider('naver')).toBe(true)
    expect(MapConfig.hasCustomProvider('naver')).toBe(true)
    expect(MapConfig.hasLoaderFactory('naver')).toBe(true)
    expect(MapConfig.getCustomProviderNames()).toEqual(['naver'])
    expect(MapConfig.getProvider('KR')).toBe('naver')
    expect(MapConfig.getProvider('US')).toBe(MapProvider.google)

    // Precedence: loaderOptions < customProviders.naver.options < providers.naver
    expect(MapConfig.getProviderOptions('naver')).toEqual({
      apiKey: 'OVERRIDE_NAVER_KEY',
      clientSecret: 'NAVER_SECRET',
      region: 'KR'
    })
    expect(MapConfig.getLoaderOptions('naver')).toEqual({
      language: 'ko',
      timeout: 8000,
      apiKey: 'OVERRIDE_NAVER_KEY',
      clientSecret: 'NAVER_SECRET',
      region: 'KR'
    })

    // Add a second custom provider at runtime and remove the first
    MapConfig.addCustomProvider('kakao', {
      options: { apiKey: 'KAKAO_KEY' },
      createView: vi.fn()
    })
    expect(MapConfig.hasCustomProvider('kakao')).toBe(true)
    expect(MapConfig.hasLoaderFactory('kakao')).toBe(false)
    expect(MapConfig.getProviderOptions('kakao')).toEqual({ apiKey: 'KAKAO_KEY' })

    // Removing 'naver' causes 'KR' lookup to fall back cleanly to 'default'
    MapConfig.removeCustomProvider('naver')
    expect(MapConfig.hasCustomProvider('naver')).toBe(false)
    expect(MapConfig.getProvider('KR')).toBe(MapProvider.google)
  })

  it('rejects invalid custom provider definitions atomically without corrupting existing config', () => {
    const customErrorCenter = new ErrorCenterInstance()
    customErrorCenter.setIsConsole(false)

    MapConfig.set({
      provider: MapProvider.vietmap,
      providers: { vietmap: { apiKey: 'VIETMAP_KEY' } },
      errorCenter: customErrorCenter
    })

    const revisionBefore = MapConfig.getRevision()

    expect(() => {
      MapConfig.set({
        customProviders: {
          emptyProvider: {}
        },
        errorCenter: customErrorCenter
      })
    }).toThrow(ErrorCenterError)

    expect(() => {
      MapConfig.addCustomProvider('   ', { createLoader: vi.fn() })
    }).toThrow(ErrorCenterError)

    expect(MapConfig.getRevision()).toBe(revisionBefore)
    expect(MapConfig.getProvider()).toBe(MapProvider.vietmap)
    expect(MapConfig.getCustomProviderNames()).toEqual([])
  })

  it('supports PlaceRules instances, single PlaceRuleSet, arrays, incremental addRule/addRules, and removeRulesByCountry', () => {
    class CustomPlaceRules extends PlaceRules<unknown, PlaceAbstract<unknown>> {
      readonly marker = 'custom-rules-subclass'
    }

    expect(MapConfig.hasRules()).toBe(false)
    expect(MapConfig.getPlaceRules()).toBeUndefined()

    // 1. Register a custom PlaceRules subclass instance directly
    const customRules = new CustomPlaceRules([
      {
        userCountryCode: 'vn',
        rules: [
          { countryCode: 'VN', city: 'Ho Chi Minh City', override: { city: 'Saigon' } }
        ]
      }
    ])

    MapConfig.set({
      provider: MapProvider.vietmap,
      rules: customRules
    })

    expect(MapConfig.hasRules()).toBe(true)
    expect(MapConfig.getPlaceRules()).toBe(customRules)
    expect(MapConfig.get().rules).toBe(customRules)
    expect(MapConfig.getRules()).toHaveLength(1)
    expect(MapConfig.getRules()[0].userCountryCode).toBe('VN')

    // 2. Register a single PlaceRuleSet directly
    const singleRuleSet: PlaceRuleSet<PlaceAbstract<unknown>> = {
      userCountryCode: 'ru',
      rules: [
        { countryCode: 'RU', city: 'Saint Petersburg', override: { city: 'SPb' } }
      ]
    }
    MapConfig.setRules(singleRuleSet)
    expect(MapConfig.getRules()).toHaveLength(1)
    expect(MapConfig.getRules()[0].userCountryCode).toBe('RU')
    expect(MapConfig.getPlaceRules()).toBeInstanceOf(PlaceRules)

    // 3. Incrementally add rules for an existing country and a new default fallback
    MapConfig.addRule('RU', {
      countryCode: 'RU',
      city: 'Moscow',
      override: { city: 'Moskva' }
    })
    MapConfig.addRules({
      userCountryCode: 'default',
      secondaryCountries: [
        { countryCode: 'VN', secondaryCountryCodes: ['LA'] }
      ],
      rules: [
        { countryCode: 'VN', city: 'Da Nang', override: { city: 'Danang' } }
      ]
    })

    const storedRules = MapConfig.getRules()
    expect(storedRules).toHaveLength(2)
    expect(storedRules[0].userCountryCode).toBe('RU')
    expect(storedRules[0].rules).toHaveLength(2)
    expect(storedRules[1].userCountryCode).toBe('default')
    expect(storedRules[1].secondaryCountries).toEqual([
      { countryCode: 'VN', secondaryCountryCodes: ['LA'] }
    ])

    // 4. Remove rules for a single country without affecting others
    MapConfig.removeRulesByCountry('ru')
    expect(MapConfig.getRules()).toHaveLength(1)
    expect(MapConfig.getRules()[0].userCountryCode).toBe('default')

    // Clearing rules resets hasRules() and getPlaceRules()
    MapConfig.setRules(undefined)
    expect(MapConfig.hasRules()).toBe(false)
    expect(MapConfig.getPlaceRules()).toBeUndefined()
  })

  it('rejects invalid place rules atomically without corrupting existing config', () => {
    const customErrorCenter = new ErrorCenterInstance()
    customErrorCenter.setIsConsole(false)

    MapConfig.set({
      provider: MapProvider.google,
      rules: [
        {
          userCountryCode: 'VN',
          rules: [{ city: 'Ho Chi Minh City', override: { city: 'Saigon' } }]
        }
      ],
      errorCenter: customErrorCenter
    })

    const revisionBefore = MapConfig.getRevision()

    expect(() => {
      MapConfig.set({
        provider: MapProvider.mapbox,
        rules: [{ userCountryCode: '   ' }] as unknown as PlaceRuleSet<PlaceAbstract<unknown>>[],
        errorCenter: customErrorCenter
      })
    }).toThrow(ErrorCenterError)

    expect(() => {
      MapConfig.addRule('__proto__', { city: 'Test' })
    }).toThrow(ErrorCenterError)

    expect(MapConfig.getRevision()).toBe(revisionBefore)
    expect(MapConfig.getProvider()).toBe(MapProvider.google)
    expect(MapConfig.getRules()).toHaveLength(1)
  })
})
