import type { ErrorCenterInstance } from '@dxtmisha/functional-basic'

import { VectorMapViewAbstract } from '../vector/VectorMapViewAbstract'
import type { VietmapMapLoader } from './VietmapMapLoader'
import type { MapTheme, MapType, MapViewOptions } from '../../types/mapsTypes'
import type { VectorMapSdk } from '../../types/vectorMapTypes'

/** Official Vietmap GL JS v6 vector style codes / Официальные коды векторных стилей Vietmap GL JS v6 */
const VIETMAP_STYLE_CODES: Record<MapType, string> = {
  roadmap: 'tm',
  satellite: 'hm',
  hybrid: 'hm',
  terrain: 'tm'
}

/** Official Vietmap GL JS v6 dark style code / Официальный код тёмного стиля Vietmap GL JS v6 */
const VIETMAP_DARK_STYLE_CODE = 'dm'

/** Base URL for Vietmap GL JS v6 style JSON endpoints / Базовый URL стилей Vietmap GL JS v6 */
const VIETMAP_STYLES_BASE_URL = 'https://maps.vietmap.vn/maps/styles'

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

  /**
   * Loads Vietmap GL JS SDK.
   *
   * Загружает SDK Vietmap GL JS.
   * @returns loaded SDK / загруженный SDK
   */
  protected loadSdk(): Promise<VectorMapSdk> {
    return this.loader.load()
  }

  /**
   * Resolves Vietmap GL JS v6 style JSON URL with API key for the given map type and theme.
   *
   * Возвращает URL стиля Vietmap GL JS v6 с ключом API для заданного типа и темы карты.
   * @param mapType base layer type / тип базового слоя
   * @param theme visual theme / визуальная тема
   * @returns style JSON URL / URL файла стиля
   */
  protected resolveStyleUrl(mapType: MapType, theme: MapTheme): string {
    const isSatellite = mapType === 'satellite' || mapType === 'hybrid'
    let styleCode: string

    if (isSatellite) {
      styleCode = VIETMAP_STYLE_CODES[mapType]
    } else if (theme === 'dark') {
      styleCode = VIETMAP_DARK_STYLE_CODE
    } else {
      styleCode = mapType === 'terrain' ? VIETMAP_STYLE_CODES.terrain : VIETMAP_STYLE_CODES.roadmap
    }

    const baseUrl = `${VIETMAP_STYLES_BASE_URL}/${styleCode}/style.json`
    const apiKey = this.loader.getApiKey()

    return apiKey
      ? `${baseUrl}?apikey=${encodeURIComponent(apiKey)}`
      : baseUrl
  }
}
