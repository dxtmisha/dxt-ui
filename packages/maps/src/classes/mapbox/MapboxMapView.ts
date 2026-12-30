import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { VectorMapViewAbstract } from '../vector/VectorMapViewAbstract'
import type { MapboxMapLoader } from './MapboxMapLoader'
import type { MapTheme, MapType, MapViewOptions } from '../../types/mapsTypes'
import type { VectorMapSdk } from '../../types/vectorMapTypes'

/** Official Mapbox GL dark roadmap style URL / Официальный URL тёмного стиля Mapbox GL */
const MAPBOX_DARK_STYLE_URL = 'mapbox://styles/mapbox/dark-v11'

/** Official Mapbox GL style URLs / Официальные URL стилей Mapbox GL */
const MAPBOX_STYLE_URLS: Record<MapType, string> = {
  roadmap: 'mapbox://styles/mapbox/streets-v12',
  satellite: 'mapbox://styles/mapbox/satellite-v9',
  hybrid: 'mapbox://styles/mapbox/satellite-streets-v12',
  terrain: 'mapbox://styles/mapbox/outdoors-v12'
}

/**
 * Interactive Mapbox GL JS map view.
 *
 * Интерактивная карта Mapbox GL JS.
 */
export class MapboxMapView extends VectorMapViewAbstract {
  /**
   * Constructor
   * @param loader Mapbox loader / загрузчик Mapbox
   * @param element container element / DOM-контейнер карты
   * @param options view options / параметры отображения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: MapboxMapLoader,
    element?: HTMLElement,
    options?: MapViewOptions,
    errorCenter?: ErrorCenterInstance
  ) {
    super(element, options, errorCenter)
  }

  /** Loads Mapbox GL JS SDK / Загружает SDK Mapbox GL JS */
  protected loadSdk(): Promise<VectorMapSdk> {
    return this.loader.load()
  }

  /** Resolves Mapbox style URL from map type and theme / Возвращает URL стиля Mapbox */
  protected resolveStyleUrl(mapType: MapType, theme: MapTheme): string {
    if (mapType === 'roadmap' && theme === 'dark') {
      return MAPBOX_DARK_STYLE_URL
    }

    return MAPBOX_STYLE_URLS[mapType] ?? MAPBOX_STYLE_URLS.roadmap
  }
}
