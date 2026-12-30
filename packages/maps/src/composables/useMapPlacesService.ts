/// <reference types="google.maps" />

import {
  ErrorCenterThrowInstance,
  ServerStorage,
  toArray,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { MapConfig } from '../classes/MapConfig'
import { PlaceRules } from '../classes/abstract/PlaceRules'
import type { PlaceAbstract } from '../classes/abstract/PlaceAbstract'
import { AmapPlacesService } from '../classes/amap/AmapPlacesService'
import { BaiduPlacesService } from '../classes/baidu/BaiduPlacesService'
import { GooglePlacesService } from '../classes/google/GooglePlacesService'
import { GoongPlacesService } from '../classes/goong/GoongPlacesService'
import { MapboxPlacesService } from '../classes/mapbox/MapboxPlacesService'
import { OpenStreetMapPlacesService } from '../classes/osm/OpenStreetMapPlacesService'
import { TwoGisPlacesService } from '../classes/twogis/TwoGisPlacesService'
import { VietmapPlacesService } from '../classes/vietmap/VietmapPlacesService'
import { YandexPlacesService } from '../classes/yandex/YandexPlacesService'
import type { AmapPlace } from '../classes/amap/AmapPlace'
import type { BaiduPlace } from '../classes/baidu/BaiduPlace'
import type { GooglePlace } from '../classes/google/GooglePlace'
import type { GoongPlace } from '../classes/goong/GoongPlace'
import type { MapboxPlace } from '../classes/mapbox/MapboxPlace'
import type { OpenStreetMapPlace } from '../classes/osm/OpenStreetMapPlace'
import type { TwoGisPlace } from '../classes/twogis/TwoGisPlace'
import type { VietmapPlace } from '../classes/vietmap/VietmapPlace'
import type { YandexPlace } from '../classes/yandex/YandexPlace'
import { useMapLoader } from './useMapLoader'
import type { AmapRawPlace } from '../types/amapTypes'
import type { BaiduRawPlace } from '../types/baiduMapsTypes'
import type { GoongRawPlace } from '../types/goongMapsTypes'
import type { MapboxFeature } from '../types/mapboxTypes'
import { MapProvider, type PlaceRuleSet } from '../types/mapsTypes'
import type {
  MapPlaceRulesInput,
  MapPlacesServiceAny,
  MapPlacesServiceByProvider,
  MapProviderName,
  PlaceRulesContract,
  UseMapPlacesServiceOptions
} from '../types/mapsConfigTypes'
import type { OpenStreetMapNominatimResult } from '../types/openStreetMapTypes'
import type { TwoGisCatalogItem } from '../types/twoGisTypes'
import type { VietmapRawPlace } from '../types/vietmapTypes'
import type { YandexGeoObject } from '../types/yandexMapsTypes'

/** ServerStorage key for request-isolated places service instances / Ключ ServerStorage для кеша сервисов мест */
const MAPS_PLACES_SERVICE_CACHE_KEY = '__ui:maps-places-service-cache__'

/** Internal cache entry holding revision-tracked places services / Внутренняя структура кеша сервисов мест с ревизией */
interface MapPlacesServiceCache {
  /** Configuration revision at cache creation / Ревизия конфигурации при создании кеша */
  revision: number
  /** Cached places service instances keyed by provider identifier / Кешированные сервисы мест по провайдеру */
  readonly items: Map<string, MapPlacesServiceAny>
}

/** Resolved place rules pair combining optional `PlaceRulesContract` instance and declarative rule sets / Разрешённая пара правил мест: экземпляр `PlaceRulesContract` и декларативные наборы правил */
interface ResolvedPlaceRules {
  /** Ready-to-use `PlaceRulesContract` instance (preserving custom subclasses) / Готовый экземпляр `PlaceRulesContract` (с сохранением пользовательских подклассов) */
  readonly rules?: PlaceRulesContract<PlaceAbstract<unknown>>
  /** Declarative rule sets array / Массив декларативных наборов правил */
  readonly ruleSets: readonly PlaceRuleSet<PlaceAbstract<unknown>>[]
}

/**
 * Resolves place rules from an explicit hook override or `MapConfig`,
 * preserving custom `PlaceRules` instances, subclasses, and `PlaceRulesContract` objects.
 *
 * Разрешает правила нормализации мест из явного переопределения хука или `MapConfig`,
 * сохраняя пользовательские экземпляры `PlaceRules`, подклассы и реализации `PlaceRulesContract`.
 * @param input optional explicit rules override / необязательное переопределение правил
 * @returns resolved `PlaceRulesContract` instance and declarative `ruleSets` / разрешённый экземпляр `PlaceRulesContract` и массив `ruleSets`
 */
function resolvePlaceRules(input?: MapPlaceRulesInput): ResolvedPlaceRules {
  if (input === undefined) {
    const rules = MapConfig.getPlaceRules()

    return {
      rules,
      ruleSets: rules ? MapConfig.getRules() : []
    }
  }

  if (MapConfig.isPlaceRulesContract(input)) {
    return {
      rules: input,
      ruleSets: input.getRuleSets()
    }
  }

  const ruleSets: readonly PlaceRuleSet<PlaceAbstract<unknown>>[] = toArray(input)

  return {
    rules: ruleSets.length > 0 ? new PlaceRules<unknown, PlaceAbstract<unknown>>(ruleSets) : undefined,
    ruleSets
  }
}

/**
 * Casts a resolved `PlaceRulesContract` instance to the provider-specific place type.
 *
 * Приводит разрешённый экземпляр `PlaceRulesContract` к типу места конкретного провайдера.
 * @param rules resolved `PlaceRulesContract` instance or undefined / разрешённый экземпляр `PlaceRulesContract` или undefined
 * @returns provider-typed `PlaceRulesContract` instance or undefined / типизированный `PlaceRulesContract` или undefined
 */
function toTypedPlaceRules<RawPlace, Place extends PlaceAbstract<RawPlace>>(
  rules?: PlaceRulesContract<PlaceAbstract<unknown>>
): PlaceRulesContract<Place> | undefined {
  return rules as unknown as PlaceRulesContract<Place> | undefined
}

/**
 * Instantiates the concrete places service class for a built-in or registered custom provider.
 *
 * Создаёт конкретный экземпляр сервиса мест для встроенного или зарегистрированного пользовательского провайдера.
 * @param provider validated provider identifier / проверенный идентификатор провайдера
 * @param resolvedRules resolved `PlaceRules` instance and rule sets / разрешённый экземпляр `PlaceRules` и наборы правил
 * @param errorCenter error reporting instance / экземпляр центра ошибок
 * @param customErrorCenter optional call-site error center override passed to `useMapLoader` / необязательное переопределение центра ошибок для `useMapLoader`
 * @returns instantiated provider places service / экземпляр сервиса мест провайдера
 */
function createMapPlacesService(
  provider: MapProviderName,
  resolvedRules: ResolvedPlaceRules,
  errorCenter: ErrorCenterInstance,
  customErrorCenter?: ErrorCenterInstance
): MapPlacesServiceAny {
  const customProvider = MapConfig.getCustomProvider(provider)

  if (customProvider?.createPlacesService) {
    const loader = MapConfig.hasLoaderFactory(provider)
      ? useMapLoader({ provider, errorCenter: customErrorCenter })
      : undefined

    return customProvider.createPlacesService({
      provider,
      loader,
      rules: resolvedRules.rules,
      ruleSets: resolvedRules.ruleSets,
      errorCenter
    })
  }

  if (MapConfig.isBuiltInProvider(provider)) {
    switch (provider) {
      case MapProvider.google: {
        const loader = useMapLoader({ provider: MapProvider.google, errorCenter: customErrorCenter })
        return new GooglePlacesService(
          loader,
          toTypedPlaceRules<google.maps.places.Place, GooglePlace>(resolvedRules.rules),
          errorCenter
        )
      }
      case MapProvider.openStreetMap: {
        const loader = useMapLoader({ provider: MapProvider.openStreetMap, errorCenter: customErrorCenter })
        return new OpenStreetMapPlacesService(
          loader,
          toTypedPlaceRules<OpenStreetMapNominatimResult, OpenStreetMapPlace>(resolvedRules.rules),
          errorCenter
        )
      }
      case MapProvider.mapbox: {
        const loader = useMapLoader({ provider: MapProvider.mapbox, errorCenter: customErrorCenter })
        return new MapboxPlacesService(
          loader,
          toTypedPlaceRules<MapboxFeature, MapboxPlace>(resolvedRules.rules),
          errorCenter
        )
      }
      case MapProvider.yandex: {
        const loader = useMapLoader({ provider: MapProvider.yandex, errorCenter: customErrorCenter })
        return new YandexPlacesService(
          loader,
          toTypedPlaceRules<YandexGeoObject, YandexPlace>(resolvedRules.rules),
          errorCenter
        )
      }
      case MapProvider.twoGis: {
        const loader = useMapLoader({ provider: MapProvider.twoGis, errorCenter: customErrorCenter })
        return new TwoGisPlacesService(
          loader,
          toTypedPlaceRules<TwoGisCatalogItem, TwoGisPlace>(resolvedRules.rules),
          errorCenter
        )
      }
      case MapProvider.amap: {
        const loader = useMapLoader({ provider: MapProvider.amap, errorCenter: customErrorCenter })
        return new AmapPlacesService(
          loader,
          toTypedPlaceRules<AmapRawPlace, AmapPlace>(resolvedRules.rules),
          errorCenter
        )
      }
      case MapProvider.baidu: {
        const loader = useMapLoader({ provider: MapProvider.baidu, errorCenter: customErrorCenter })
        return new BaiduPlacesService(
          loader,
          toTypedPlaceRules<BaiduRawPlace, BaiduPlace>(resolvedRules.rules),
          errorCenter
        )
      }
      case MapProvider.goong: {
        const loader = useMapLoader({ provider: MapProvider.goong, errorCenter: customErrorCenter })
        return new GoongPlacesService(
          loader,
          toTypedPlaceRules<GoongRawPlace, GoongPlace>(resolvedRules.rules),
          errorCenter
        )
      }
      case MapProvider.vietmap: {
        const loader = useMapLoader({ provider: MapProvider.vietmap, errorCenter: customErrorCenter })
        return new VietmapPlacesService(
          loader,
          toTypedPlaceRules<VietmapRawPlace, VietmapPlace>(resolvedRules.rules),
          errorCenter
        )
      }
    }
  }

  return new ErrorCenterThrowInstance(errorCenter).on({
    group: 'maps',
    code: 'customProviderMissingFactory',
    message: `Custom map provider "${provider}" does not implement "createPlacesService"`
  })
}

/**
 * Returns the places/geocoding service instance matching the active configuration in `MapConfig`
 * (or an explicit `provider` / `countryCode` override), supporting both built-in and custom providers.
 * Default instances are cached per provider in `ServerStorage` and automatically invalidated when `MapConfig` changes.
 *
 * Возвращает экземпляр сервиса поиска мест и геокодирования для активного провайдера из `MapConfig`
 * (или явного переопределения `provider` / `countryCode`), поддерживая встроенные и пользовательские провайдеры.
 * Экземпляры по умолчанию кешируются по провайдеру в `ServerStorage` и сбрасываются при изменении `MapConfig`.
 * @param options optional provider, country code, rules, or error center overrides / необязательные переопределения провайдера, страны, правил или центра ошибок
 * @returns instantiated provider places service / экземпляр сервиса мест выбранного провайдера
 */
export function useMapPlacesService<Provider extends MapProviderName>(
  options: UseMapPlacesServiceOptions<Provider> & { readonly provider: Provider }
): MapPlacesServiceByProvider<Provider>
export function useMapPlacesService(
  options?: UseMapPlacesServiceOptions
): MapPlacesServiceAny
export function useMapPlacesService(
  options?: UseMapPlacesServiceOptions
): MapPlacesServiceAny {
  const errorCenter = options?.errorCenter ?? MapConfig.getErrorCenter()
  const targetProvider = options?.provider !== undefined
    ? MapConfig.normalizeProvider(options.provider, errorCenter)
    : MapConfig.getProvider(options?.countryCode)

  if (options?.rules !== undefined || options?.errorCenter !== undefined) {
    const resolvedRules = resolvePlaceRules(options.rules)
    return createMapPlacesService(targetProvider, resolvedRules, errorCenter, options.errorCenter)
  }

  const currentRevision = MapConfig.getRevision()
  const cache = ServerStorage.get<MapPlacesServiceCache>(
    MAPS_PLACES_SERVICE_CACHE_KEY,
    () => ({
      revision: currentRevision,
      items: new Map<string, MapPlacesServiceAny>()
    }),
    false,
    false
  )

  if (cache.revision !== currentRevision) {
    cache.items.clear()
    cache.revision = currentRevision
  }

  const cached = cache.items.get(targetProvider)

  if (cached) {
    return cached
  }

  const resolvedRules = resolvePlaceRules()
  const service = createMapPlacesService(targetProvider, resolvedRules, errorCenter)
  cache.items.set(targetProvider, service)
  return service
}
