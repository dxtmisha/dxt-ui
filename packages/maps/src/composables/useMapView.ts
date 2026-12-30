import {
  ErrorCenterThrowInstance,
  getObjectNoUndefined,
  isObjectNotArray
} from '@dxtmisha/functional-basic'

import { MapConfig } from '../classes/MapConfig'
import { AmapMapView } from '../classes/amap/AmapMapView'
import { BaiduMapView } from '../classes/baidu/BaiduMapView'
import { GoogleMapView } from '../classes/google/GoogleMapView'
import { GoongMapView } from '../classes/goong/GoongMapView'
import { MapboxMapView } from '../classes/mapbox/MapboxMapView'
import { OpenStreetMapView } from '../classes/osm/OpenStreetMapView'
import { TwoGisMapView } from '../classes/twogis/TwoGisMapView'
import { VietmapMapView } from '../classes/vietmap/VietmapMapView'
import { YandexMapView } from '../classes/yandex/YandexMapView'
import { useMapLoader } from './useMapLoader'
import {
  MapProvider,
  type MapViewOptions
} from '../types/mapsTypes'
import type {
  MapProviderName,
  MapViewAny,
  MapViewByProvider,
  UseMapViewOptions
} from '../types/mapsConfigTypes'

/**
 * Merges default `MapConfig.getViewOptions()` with per-call map view options,
 * stripping hook-specific keys and preserving nested `controls` overrides.
 *
 * Объединяет параметры по умолчанию из `MapConfig.getViewOptions()` с параметрами вызова,
 * удаляя служебные поля хука и сохраняя вложенные переопределения `controls`.
 * @param options call-site view options / параметры вызова хука
 * @returns merged map view options / объединённые параметры отображения карты
 */
function buildMapViewOptions(options?: UseMapViewOptions): MapViewOptions {
  const baseOptions = MapConfig.getViewOptions()
  const {
    provider: _provider,
    countryCode: _countryCode,
    errorCenter: _errorCenter,
    mapId: _mapId,
    controls: callControls,
    ...callViewOptions
  } = options ?? {}

  const mergedControls = baseOptions?.controls || callControls
    ? {
        ...getObjectNoUndefined(baseOptions?.controls),
        ...getObjectNoUndefined(callControls)
      }
    : undefined

  return {
    ...getObjectNoUndefined(baseOptions),
    ...getObjectNoUndefined(callViewOptions),
    ...(isObjectNotArray(callViewOptions.center) ? { center: { ...callViewOptions.center } } : {}),
    ...(mergedControls ? { controls: mergedControls } : {})
  }
}

/**
 * Creates a fresh interactive map view instance for the active provider configured in `MapConfig`
 * (or an explicit `provider` / `countryCode` override), supporting both built-in and custom providers.
 * Merges shared `MapConfig` view defaults with call-site options and supplies Google's configured `mapId` automatically.
 *
 * Создаёт новый экземпляр интерактивной карты для активного провайдера из `MapConfig`
 * (или явного переопределения `provider` / `countryCode`), поддерживая встроенные и пользовательские провайдеры.
 * Объединяет общие настройки `MapConfig` с параметрами вызова и автоматически подставляет `mapId` для Google Maps.
 * @param element container DOM element for rendering the map / DOM-контейнер для отрисовки карты
 * @param options optional map view, provider, country code, Google mapId, or error center options / необязательные параметры карты, провайдера, страны, mapId или центра ошибок
 * @returns instantiated provider map view / экземпляр представления карты выбранного провайдера
 */
export function useMapView<Provider extends MapProviderName>(
  element: HTMLElement | undefined,
  options: UseMapViewOptions<Provider> & { readonly provider: Provider }
): MapViewByProvider<Provider>
export function useMapView(
  element?: HTMLElement,
  options?: UseMapViewOptions
): MapViewAny
export function useMapView(
  element?: HTMLElement,
  options?: UseMapViewOptions
): MapViewAny {
  const errorCenter = options?.errorCenter ?? MapConfig.getErrorCenter()
  const targetProvider = options?.provider !== undefined
    ? MapConfig.normalizeProvider(options.provider, errorCenter)
    : MapConfig.getProvider(options?.countryCode)
  const viewOptions = buildMapViewOptions(options)
  const customProvider = MapConfig.getCustomProvider(targetProvider)

  if (customProvider?.createView) {
    const loader = MapConfig.hasLoaderFactory(targetProvider)
      ? useMapLoader({ provider: targetProvider, errorCenter: options?.errorCenter })
      : undefined
    const providerOptions = MapConfig.getProviderOptions(targetProvider)

    return customProvider.createView({
      provider: targetProvider,
      loader,
      element,
      options: viewOptions,
      providerOptions,
      hookOptions: options,
      errorCenter
    })
  }

  if (MapConfig.isBuiltInProvider(targetProvider)) {
    switch (targetProvider) {
      case MapProvider.google: {
        const loader = useMapLoader({ provider: MapProvider.google, errorCenter: options?.errorCenter })
        const configuredMapId = MapConfig.getProviderOptions(MapProvider.google)?.mapId
        const resolvedMapId = options?.mapId ?? configuredMapId ?? ''
        return new GoogleMapView(loader, element, { ...viewOptions, mapId: resolvedMapId }, errorCenter)
      }
      case MapProvider.openStreetMap: {
        const loader = useMapLoader({ provider: MapProvider.openStreetMap, errorCenter: options?.errorCenter })
        return new OpenStreetMapView(loader, element, viewOptions, errorCenter)
      }
      case MapProvider.mapbox: {
        const loader = useMapLoader({ provider: MapProvider.mapbox, errorCenter: options?.errorCenter })
        return new MapboxMapView(loader, element, viewOptions, errorCenter)
      }
      case MapProvider.yandex: {
        const loader = useMapLoader({ provider: MapProvider.yandex, errorCenter: options?.errorCenter })
        return new YandexMapView(loader, element, viewOptions, errorCenter)
      }
      case MapProvider.twoGis: {
        const loader = useMapLoader({ provider: MapProvider.twoGis, errorCenter: options?.errorCenter })
        return new TwoGisMapView(loader, element, viewOptions, errorCenter)
      }
      case MapProvider.amap: {
        const loader = useMapLoader({ provider: MapProvider.amap, errorCenter: options?.errorCenter })
        return new AmapMapView(loader, element, viewOptions, errorCenter)
      }
      case MapProvider.baidu: {
        const loader = useMapLoader({ provider: MapProvider.baidu, errorCenter: options?.errorCenter })
        return new BaiduMapView(loader, element, viewOptions, errorCenter)
      }
      case MapProvider.goong: {
        const loader = useMapLoader({ provider: MapProvider.goong, errorCenter: options?.errorCenter })
        return new GoongMapView(loader, element, viewOptions, errorCenter)
      }
      case MapProvider.vietmap: {
        const loader = useMapLoader({ provider: MapProvider.vietmap, errorCenter: options?.errorCenter })
        return new VietmapMapView(loader, element, viewOptions, errorCenter)
      }
    }
  }

  return new ErrorCenterThrowInstance(errorCenter).on({
    group: 'maps',
    code: 'customProviderMissingFactory',
    message: `Custom map provider "${targetProvider}" does not implement "createView"`
  })
}
