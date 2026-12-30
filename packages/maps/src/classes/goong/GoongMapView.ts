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

  /** Loads Goong JS SDK / Загружает SDK Goong JS */
  protected loadSdk(): Promise<VectorMapSdk> {
    return this.loader.load()
  }

  /** Resolves Goong style URL for map type and theme / Возвращает URL стиля Goong */
  protected resolveStyleUrl(mapType: MapType, theme: MapTheme): string {
    if (mapType === 'roadmap' && theme === 'dark') {
      return 'https://tiles.goong.io/assets/goong_map_dark.json'
    }

    return GOONG_STYLE_URLS[mapType]
  }
}
