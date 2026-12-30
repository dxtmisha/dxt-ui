import {
  ServerStorage,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { MapConfig } from '../classes/MapConfig'
import { MapGeolocation } from '../classes/abstract/MapGeolocation'
import type { PlaceAbstract } from '../classes/abstract/PlaceAbstract'
import { useMapPlacesService } from './useMapPlacesService'
import { MapProvider } from '../types/mapsTypes'
import type {
  MapGeolocationAny,
  MapGeolocationByProvider,
  MapProviderName,
  UseMapGeolocationOptions
} from '../types/mapsConfigTypes'

/** ServerStorage key for request-isolated geolocation instances / Ключ ServerStorage для кеша геолокации */
const MAPS_GEOLOCATION_CACHE_KEY = '__ui:maps-geolocation-cache__'

/** Internal cache entry holding revision-tracked geolocation instances / Внутренняя структура кеша геолокации с ревизией */
interface MapGeolocationCache {
  /** Configuration revision at cache creation / Ревизия конфигурации при создании кеша */
  revision: number
  /** Cached coordinates-only geolocation instance without a places service / Кешированный экземпляр геолокации без сервиса мест */
  coordinatesOnly?: MapGeolocation<unknown, PlaceAbstract<unknown>>
  /** Cached geolocation instances keyed by provider identifier / Кешированные экземпляры геолокации по провайдеру */
  readonly items: Map<string, MapGeolocationAny>
}

/**
 * Creates a `MapGeolocation` instance bound to the specified built-in or custom provider's places service.
 *
 * Создаёт экземпляр `MapGeolocation`, связанный с сервисом мест встроенного или пользовательского провайдера.
 * @param provider validated provider identifier / проверенный идентификатор провайдера
 * @param errorCenter error reporting instance / экземпляр центра ошибок
 * @param options optional call-site overrides / необязательные переопределения вызова
 * @returns instantiated provider-bound `MapGeolocation` / экземпляр `MapGeolocation` для провайдера
 */
function createProviderGeolocation(
  provider: MapProviderName,
  errorCenter: ErrorCenterInstance,
  options?: UseMapGeolocationOptions
): MapGeolocationAny {
  const serviceOptions = {
    rules: options?.rules,
    errorCenter: options?.errorCenter
  }
  const customProvider = MapConfig.getCustomProvider(provider)

  if (!customProvider?.createPlacesService && MapConfig.isBuiltInProvider(provider)) {
    switch (provider) {
      case MapProvider.google:
        return new MapGeolocation(useMapPlacesService({ ...serviceOptions, provider: MapProvider.google }), errorCenter)
      case MapProvider.openStreetMap:
        return new MapGeolocation(useMapPlacesService({ ...serviceOptions, provider: MapProvider.openStreetMap }), errorCenter)
      case MapProvider.mapbox:
        return new MapGeolocation(useMapPlacesService({ ...serviceOptions, provider: MapProvider.mapbox }), errorCenter)
      case MapProvider.yandex:
        return new MapGeolocation(useMapPlacesService({ ...serviceOptions, provider: MapProvider.yandex }), errorCenter)
      case MapProvider.twoGis:
        return new MapGeolocation(useMapPlacesService({ ...serviceOptions, provider: MapProvider.twoGis }), errorCenter)
      case MapProvider.amap:
        return new MapGeolocation(useMapPlacesService({ ...serviceOptions, provider: MapProvider.amap }), errorCenter)
      case MapProvider.baidu:
        return new MapGeolocation(useMapPlacesService({ ...serviceOptions, provider: MapProvider.baidu }), errorCenter)
      case MapProvider.goong:
        return new MapGeolocation(useMapPlacesService({ ...serviceOptions, provider: MapProvider.goong }), errorCenter)
      case MapProvider.vietmap:
        return new MapGeolocation(useMapPlacesService({ ...serviceOptions, provider: MapProvider.vietmap }), errorCenter)
    }
  }

  const placesService = useMapPlacesService({ ...serviceOptions, provider })
  return new MapGeolocation<unknown, PlaceAbstract<unknown>>(placesService, errorCenter)
}

/**
 * Returns the `MapGeolocation` cache store from `ServerStorage`, invalidating entries when `MapConfig` changes.
 *
 * Возвращает хранилище кеша `MapGeolocation` из `ServerStorage`, сбрасывая его при изменении `MapConfig`.
 * @returns revision-synchronized geolocation cache / синхронизированный по ревизии кеш геолокации
 */
function getGeolocationCache(): MapGeolocationCache {
  const currentRevision = MapConfig.getRevision()
  const cache = ServerStorage.get<MapGeolocationCache>(
    MAPS_GEOLOCATION_CACHE_KEY,
    () => ({
      revision: currentRevision,
      items: new Map<string, MapGeolocationAny>()
    }),
    false,
    false
  )

  if (cache.revision !== currentRevision) {
    cache.coordinatesOnly = undefined
    cache.items.clear()
    cache.revision = currentRevision
  }

  return cache
}

/**
 * Returns a `MapGeolocation` instance wired to the active built-in or custom provider's `PlacesService` from `MapConfig`
 * (or a coordinates-only instance when `withPlacesService: false`).
 * Default instances are cached in `ServerStorage` (isolated per SSR request, shared per browser session)
 * and automatically invalidated whenever `MapConfig` changes.
 *
 * Возвращает экземпляр `MapGeolocation`, подключённый к `PlacesService` активного встроенного или пользовательского провайдера из `MapConfig`
 * (или без сервиса мест при `withPlacesService: false`).
 * Экземпляры по умолчанию кешируются в `ServerStorage` (изолированы по SSR-запросам и общие в браузере)
 * и автоматически сбрасываются при изменении `MapConfig`.
 * @param options optional provider, country code, rules, places toggle, or error center overrides / необязательные переопределения провайдера, страны, правил, режима без сервиса мест или центра ошибок
 * @returns instantiated `MapGeolocation` / экземпляр `MapGeolocation`
 */
export function useMapGeolocation(
  options: UseMapGeolocationOptions & { readonly withPlacesService: false }
): MapGeolocation<unknown, PlaceAbstract<unknown>>
export function useMapGeolocation<Provider extends MapProviderName>(
  options: UseMapGeolocationOptions<Provider> & { readonly provider: Provider, readonly withPlacesService?: true }
): MapGeolocationByProvider<Provider>
export function useMapGeolocation(
  options?: Omit<UseMapGeolocationOptions, 'withPlacesService'> & { readonly withPlacesService?: true }
): MapGeolocationAny
export function useMapGeolocation(
  options?: UseMapGeolocationOptions
): MapGeolocationAny
export function useMapGeolocation(
  options?: UseMapGeolocationOptions
): MapGeolocationAny {
  const errorCenter = options?.errorCenter ?? MapConfig.getErrorCenter()

  if (options?.withPlacesService === false) {
    if (options.errorCenter !== undefined) {
      return new MapGeolocation<unknown, PlaceAbstract<unknown>>(undefined, errorCenter)
    }

    const cache = getGeolocationCache()

    if (cache.coordinatesOnly) {
      return cache.coordinatesOnly
    }

    const geolocation = new MapGeolocation<unknown, PlaceAbstract<unknown>>(undefined, errorCenter)
    cache.coordinatesOnly = geolocation
    return geolocation
  }

  const targetProvider = options?.provider !== undefined
    ? MapConfig.normalizeProvider(options.provider, errorCenter)
    : MapConfig.getProvider(options?.countryCode)

  if (options?.rules !== undefined || options?.errorCenter !== undefined) {
    return createProviderGeolocation(targetProvider, errorCenter, options)
  }

  const cache = getGeolocationCache()
  const cached = cache.items.get(targetProvider)

  if (cached) {
    return cached
  }

  const geolocation = createProviderGeolocation(targetProvider, errorCenter)
  cache.items.set(targetProvider, geolocation)
  return geolocation
}
