import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { VectorMapViewAbstract } from '../vector/VectorMapViewAbstract'
import type { GoongMapLoader } from './GoongMapLoader'
import type { MapTheme, MapType, MapViewOptions } from '../../types/mapsTypes'
import type { VectorMapSdk } from '../../types/vectorMapTypes'

/** Official Goong style JSON URLs / Официальные URL стилей Goong */
const GOONG_STYLE_URLS: Record<MapType, string> = {
  roadmap: 'https://tiles.goong.io/assets/goong_map_web.json',
  satellite: 'https://tiles.goong.io/assets/goong_satellite.json',
  hybrid: 'https://tiles.goong.io/assets/goong_satellite.json',
  terrain: 'https://tiles.goong.io/assets/goong_map_web.json'
}

/** Official Goong dark vector style JSON URL / Официальный URL тёмного векторного стиля Goong */
const GOONG_DARK_STYLE_URL = 'https://tiles.goong.io/assets/goong_map_dark.json'

/**
 * Interactive Goong Maps (Vietnam) view.
 *
 * Интерактивная карта Goong Maps (Вьетнам).
 */
export class GoongMapView extends VectorMapViewAbstract {
  /**
   * Constructor
   * @param loader Goong loader / загрузчик Goong
   * @param element container element / DOM-контейнер карты
   * @param options view options / параметры отображения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: GoongMapLoader,
    element?: HTMLElement,
    options?: MapViewOptions,
    errorCenter?: ErrorCenterInstance
  ) {
    super(element, options, errorCenter)
  }

  /**
   * Loads Goong JS SDK.
   *
   * Загружает SDK Goong JS.
   * @returns loaded SDK / загруженный SDK
   */
  protected loadSdk(): Promise<VectorMapSdk> {
    return this.loader.load()
  }

  /**
   * Resolves Goong style JSON URL for the given map type and theme with the map tiles API key.
   *
   * Возвращает URL стиля Goong для заданного типа и темы карты с ключом тайлов API.
   * @param mapType base layer type / тип базового слоя
   * @param theme visual theme / визуальная тема
   * @returns style JSON URL / URL файла стиля
   */
  protected resolveStyleUrl(mapType: MapType, theme: MapTheme): string {
    const isSatellite = mapType === 'satellite' || mapType === 'hybrid'
    let baseUrl: string

    if (isSatellite) {
      baseUrl = GOONG_STYLE_URLS[mapType]
    } else if (theme === 'dark') {
      baseUrl = GOONG_DARK_STYLE_URL
    } else {
      baseUrl = mapType === 'terrain' ? GOONG_STYLE_URLS.terrain : GOONG_STYLE_URLS.roadmap
    }

    const mapTilesKey = this.loader.getMapTilesKey()

    return mapTilesKey
      ? `${baseUrl}?api_key=${encodeURIComponent(mapTilesKey)}`
      : baseUrl
  }
}
