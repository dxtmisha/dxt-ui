import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { VectorMapViewAbstract } from '../vector/VectorMapViewAbstract'
import type { VietmapMapLoader } from './VietmapMapLoader'
import type { MapTheme, MapType, MapViewOptions } from '../../types/mapsTypes'
import type { VectorMapSdk } from '../../types/vectorMapTypes'

/**
 * Interactive Vietmap (Vietnam) GL JS view.
 *
 * Интерактивная карта Vietmap (Вьетнам) GL JS.
 */
export class VietmapMapView extends VectorMapViewAbstract {
  /**
   * Constructor
   * @param loader Vietmap loader / загрузчик Vietmap
   * @param element container element / DOM-контейнер карты
   * @param options view options / параметры отображения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: VietmapMapLoader,
    element?: HTMLElement,
    options?: MapViewOptions,
    errorCenter?: ErrorCenterInstance
  ) {
    super(element, options, errorCenter)
  }

  /** Loads Vietmap GL JS SDK / Загружает SDK Vietmap GL JS */
  protected loadSdk(): Promise<VectorMapSdk> {
    return this.loader.load()
  }

  /** Resolves Vietmap style URL with API key / Возвращает URL стиля Vietmap с ключом API */
  protected resolveStyleUrl(mapType: MapType, theme: MapTheme): string {
    const apiKey = encodeURIComponent(this.loader.getApiKey())

    if (mapType === 'satellite' || mapType === 'hybrid') {
      return `https://maps.vietmap.vn/api/maps/light/styles.json?apikey=${apiKey}`
    }

    if (theme === 'dark') {
      return `https://maps.vietmap.vn/api/maps/dark/styles.json?apikey=${apiKey}`
    }

    return `https://maps.vietmap.vn/api/maps/light/styles.json?apikey=${apiKey}`
  }
}
