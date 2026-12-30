import {
  ErrorCenterThrowInstance,
  ServerStorage,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { MapConfig } from '../classes/MapConfig'
import { AmapMapLoader } from '../classes/amap/AmapMapLoader'
import { BaiduMapLoader } from '../classes/baidu/BaiduMapLoader'
import { GoogleMapLoader } from '../classes/google/GoogleMapLoader'
import { GoongMapLoader } from '../classes/goong/GoongMapLoader'
import { MapboxMapLoader } from '../classes/mapbox/MapboxMapLoader'
import { OpenStreetMapLoader } from '../classes/osm/OpenStreetMapLoader'
import { TwoGisMapLoader } from '../classes/twogis/TwoGisMapLoader'
import { VietmapMapLoader } from '../classes/vietmap/VietmapMapLoader'
import { YandexMapLoader } from '../classes/yandex/YandexMapLoader'
import { MapProvider } from '../types/mapsTypes'
import type {
  MapLoaderAny,
  MapLoaderByProvider,
  MapProviderName,
  UseMapServiceOptions
} from '../types/mapsConfigTypes'

/** ServerStorage key for request-isolated map loader instances / Ключ ServerStorage для кеша загрузчиков карт */
const MAPS_LOADER_CACHE_KEY = '__ui:maps-loader-cache__'

/** Internal cache entry holding revision-tracked loader instances / Внутренняя структура кеша загрузчиков с ревизией */
interface MapLoaderCache {
  /** Configuration revision at cache creation / Ревизия конфигурации при создании кеша */
  revision: number
  /** Cached loader instances keyed by provider identifier / Кешированные экземпляры загрузчиков по провайдеру */
  readonly items: Map<string, MapLoaderAny>
}

/**
 * Instantiates the concrete loader class for a built-in or registered custom provider.
 *
 * Создаёт конкретный экземпляр загрузчика для встроенного или зарегистрированного пользовательского провайдера.
 * @param provider validated provider identifier / проверенный идентификатор провайдера
 * @param errorCenter error reporting instance / экземпляр центра ошибок
 * @returns instantiated provider loader / экземпляр загрузчика провайдера
 */
function createMapLoader(
  provider: MapProviderName,
  errorCenter: ErrorCenterInstance
): MapLoaderAny {
  const customProvider = MapConfig.getCustomProvider(provider)

  if (customProvider?.createLoader) {
    return customProvider.createLoader({
      provider,
      options: MapConfig.getLoaderOptions(provider),
      errorCenter
    })
  }

  if (MapConfig.isBuiltInProvider(provider)) {
    switch (provider) {
      case MapProvider.google:
        return new GoogleMapLoader(MapConfig.getLoaderOptions(MapProvider.google), errorCenter)
      case MapProvider.openStreetMap:
        return new OpenStreetMapLoader(MapConfig.getLoaderOptions(MapProvider.openStreetMap), errorCenter)
      case MapProvider.mapbox:
        return new MapboxMapLoader(MapConfig.getLoaderOptions(MapProvider.mapbox), errorCenter)
      case MapProvider.yandex:
        return new YandexMapLoader(MapConfig.getLoaderOptions(MapProvider.yandex), errorCenter)
      case MapProvider.twoGis:
        return new TwoGisMapLoader(MapConfig.getLoaderOptions(MapProvider.twoGis), errorCenter)
      case MapProvider.amap:
        return new AmapMapLoader(MapConfig.getLoaderOptions(MapProvider.amap), errorCenter)
      case MapProvider.baidu:
        return new BaiduMapLoader(MapConfig.getLoaderOptions(MapProvider.baidu), errorCenter)
      case MapProvider.goong:
        return new GoongMapLoader(MapConfig.getLoaderOptions(MapProvider.goong), errorCenter)
      case MapProvider.vietmap:
        return new VietmapMapLoader(MapConfig.getLoaderOptions(MapProvider.vietmap), errorCenter)
    }
  }

  return new ErrorCenterThrowInstance(errorCenter).on({
    group: 'maps',
    code: 'customProviderMissingFactory',
    message: `Custom map provider "${provider}" does not implement "createLoader"`
  })
}

/**
 * Returns the map SDK loader instance matching the active configuration in `MapConfig`
 * (or an explicit `provider` / `countryCode` override), supporting both built-in and custom providers.
 * Instances are cached per provider inside `ServerStorage` (isolated per SSR request, shared per browser page)
 * and automatically invalidated whenever `MapConfig` changes.
 *
 * Возвращает экземпляр загрузчика SDK карт в соответствии с конфигурацией `MapConfig`
 * (или явным переопределением `provider` / `countryCode`), поддерживая встроенные и пользовательские провайдеры.
 * Экземпляры кешируются по провайдеру в `ServerStorage` (изолированы по SSR-запросам и общие на странице в браузере)
 * и автоматически сбрасываются при изменении `MapConfig`.
 * @param options optional provider, country code, or error center overrides / необязательные переопределения провайдера, страны или центра ошибок
 * @returns instantiated provider map loader / экземпляр загрузчика карт выбранного провайдера
 */
export function useMapLoader<Provider extends MapProviderName>(
  options: UseMapServiceOptions<Provider> & { readonly provider: Provider }
): MapLoaderByProvider<Provider>
export function useMapLoader(
  options?: UseMapServiceOptions
): MapLoaderAny
export function useMapLoader(
  options?: UseMapServiceOptions
): MapLoaderAny {
  const errorCenter = options?.errorCenter ?? MapConfig.getErrorCenter()
  const targetProvider = options?.provider !== undefined
    ? MapConfig.normalizeProvider(options.provider, errorCenter)
    : MapConfig.getProvider(options?.countryCode)

  if (options?.errorCenter !== undefined) {
    return createMapLoader(targetProvider, errorCenter)
  }

  const currentRevision = MapConfig.getRevision()
  const cache = ServerStorage.get<MapLoaderCache>(
    MAPS_LOADER_CACHE_KEY,
    () => ({
      revision: currentRevision,
      items: new Map<string, MapLoaderAny>()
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

  const loader = createMapLoader(targetProvider, errorCenter)
  cache.items.set(targetProvider, loader)
  return loader
}
