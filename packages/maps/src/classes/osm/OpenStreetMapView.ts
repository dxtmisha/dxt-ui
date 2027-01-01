import {
  encodeAttribute,
  ErrorCenterThrowInstance,
  type ErrorCenterInstance
} from '@dxtmisha/functional-basic'

import { MapViewAbstract } from '../abstract/MapViewAbstract'
import { OpenStreetMapMarkerCollection } from './OpenStreetMapMarkerCollection'
import { isSafeMapUrl } from '../../functions/isSafeMapUrl'
import { resolveMapZoom } from '../../functions/resolveMapZoom'
import type { OpenStreetMapLoader } from './OpenStreetMapLoader'
import type { OpenStreetMapMarker } from './OpenStreetMapMarker'
import type {
  MapBounds,
  MapCircleOptions,
  MapCoordinates,
  MapOverlayHandle,
  MapPadding,
  MapPolygonOptions,
  MapPolylineOptions,
  MapType,
  MapViewOptions,
  MapViewportState,
  MapZoom
} from '../../types/mapsTypes'
import type {
  OpenStreetMapEvent,
  OpenStreetMapInstance,
  OpenStreetMapLayer,
  OpenStreetMapSdk
} from '../../types/openStreetMapTypes'

/** Default tile layer URLs for OpenStreetMap / Стандартные шаблоны тайлов OpenStreetMap */
const OSM_TILE_URLS: Record<MapType, string> = {
  roadmap: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  satellite: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  hybrid: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
  terrain: 'https://tile.opentopomap.org/{z}/{x}/{y}.png'
}

/** Shared OpenStreetMap data credit / Общая атрибуция данных OpenStreetMap */
const OPEN_STREET_MAP_CREDIT = '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>'

/** Trusted Leaflet credits by tile source / Доверенные подписи Leaflet по источнику тайлов */
const TILE_CREDITS: Readonly<Record<string, string>> = {
  [OSM_TILE_URLS.roadmap]: OPEN_STREET_MAP_CREDIT,
  // Satellite and hybrid share the World_Imagery MapServer copyrightText.
  [OSM_TILE_URLS.satellite]: 'Powered by <a href="https://www.esri.com/en-us/home">Esri</a>'
    + ' | Source: Esri, Vantor, Earthstar Geographics, and the GIS User Community',
  [OSM_TILE_URLS.terrain]: `${OPEN_STREET_MAP_CREDIT} | DEM: SRTM, Sonny`
    + ' | © <a href="https://opentopomap.org/">OpenTopoMap</a>'
    + ' (<a href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA</a>)'
}

/** Pattern matching Leaflet tile URL template placeholders (`{s}`, `{z}`, `{x}`, `{y}`, `{r}`, `{-y}`) / Шаблон плейсхолдеров URL тайлов Leaflet */
const TILE_TEMPLATE_PLACEHOLDER_PATTERN = /\{[a-zA-Z0-9_-]+\}/g

/** Default overlay color / Цвет слоёв по умолчанию */
const DEFAULT_OVERLAY_COLOR = '#2563eb'

/** Default stroke width for shapes / Толщина контура фигур по умолчанию */
const DEFAULT_STROKE_WEIGHT = 2

/** Default stroke width for polylines / Толщина линий по умолчанию */
const DEFAULT_POLYLINE_WEIGHT = 3

/** Default stroke opacity / Прозрачность контура по умолчанию */
const DEFAULT_STROKE_OPACITY = 0.9

/** Default fill opacity / Прозрачность заливки по умолчанию */
const DEFAULT_FILL_OPACITY = 0.2

/**
 * Interactive OpenStreetMap view powered by Leaflet JS.
 *
 * Интерактивная карта OpenStreetMap на базе Leaflet JS.
 */
export class OpenStreetMapView extends MapViewAbstract<OpenStreetMapInstance, OpenStreetMapMarker> {
  /** Loaded Leaflet SDK / Загруженный SDK Leaflet */
  private sdk?: OpenStreetMapSdk

  /** Active base tile layer / Активный базовый слой тайлов */
  private tileLayer?: OpenStreetMapLayer

  /**
   * Constructor
   * @param loader OpenStreetMap loader / загрузчик OpenStreetMap
   * @param element container DOM element / DOM-контейнер карты
   * @param options view options / параметры отображения
   * @param errorCenter error reporting instance / экземпляр центра ошибок
   */
  constructor(
    protected readonly loader: OpenStreetMapLoader,
    element?: HTMLElement,
    options?: MapViewOptions,
    errorCenter?: ErrorCenterInstance
  ) {
    super(element, options, errorCenter)
  }

  /**
   * Moves the Leaflet map center.
   *
   * Перемещает центр карты Leaflet.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param center target center coordinates / целевые координаты центра
   */
  protected updateCenter(map: OpenStreetMapInstance, center: MapCoordinates): void {
    map.setView([center.latitude, center.longitude], map.getZoom())
  }

  /**
   * Switches the active base tile layer.
   *
   * Переключает активный базовый слой тайлов.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param mapType target base layer type / целевой тип базового слоя
   */
  protected updateMapType(map: OpenStreetMapInstance, mapType: MapType): void {
    this.setTileLayer(map, mapType)
  }

  /**
   * Changes Leaflet zoom level.
   *
   * Изменяет уровень масштаба Leaflet.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param zoom semantic preset or numeric zoom / пресет или числовой масштаб
   */
  protected updateZoom(map: OpenStreetMapInstance, zoom: MapZoom): void {
    map.setZoom(resolveMapZoom(zoom))
  }

  /**
   * Fits viewport to bounds with pixel padding.
   *
   * Подстраивает область просмотра под границы с отступами в пикселях.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param bounds target bounding box / целевые границы
   * @param padding normalized pixel padding / нормализованные отступы
   */
  protected applyFitBounds(
    map: OpenStreetMapInstance,
    bounds: MapBounds,
    padding: Required<MapPadding>
  ): void {
    map.fitBounds(
      [
        [bounds.southwest.latitude, bounds.southwest.longitude],
        [bounds.northeast.latitude, bounds.northeast.longitude]
      ],
      {
        paddingTopLeft: [padding.left, padding.top],
        paddingBottomRight: [padding.right, padding.bottom]
      }
    )
  }

  /**
   * Flies camera smoothly to center and optional zoom.
   *
   * Плавно переносит камеру в целевой центр с необязательным изменением масштаба.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param center destination coordinates / целевые координаты
   * @param zoom optional zoom level / необязательный масштаб
   */
  protected applyFlyTo(map: OpenStreetMapInstance, center: MapCoordinates, zoom?: MapZoom): void {
    map.flyTo(
      [center.latitude, center.longitude],
      zoom !== undefined ? resolveMapZoom(zoom) : map.getZoom()
    )
  }

  /**
   * Smoothly pans the map to center.
   *
   * Плавно перемещает карту к указанному центру.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param center destination coordinates / целевые координаты
   */
  protected applyPanTo(map: OpenStreetMapInstance, center: MapCoordinates): void {
    map.panTo([center.latitude, center.longitude])
  }

  /**
   * Triggers Leaflet container layout recalculation.
   *
   * Пересчитывает размеры контейнера карты Leaflet.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   */
  protected applyResize(map: OpenStreetMapInstance): void {
    map.invalidateSize()
  }

  /**
   * Subscribes to clicks on the map canvas.
   *
   * Подписывается на клики по карте.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param listener coordinates callback / обработчик координат клика
   * @returns unsubscribe callback / функция отписки
   */
  protected bindClick(
    map: OpenStreetMapInstance,
    listener: (coordinates: MapCoordinates) => void
  ): () => void {
    const handler = (event: OpenStreetMapEvent): void => {
      if (event.latlng && Number.isFinite(event.latlng.lat) && Number.isFinite(event.latlng.lng)) {
        listener({ latitude: event.latlng.lat, longitude: event.latlng.lng })
      }
    }

    map.on('click', handler)
    return (): void => {
      map.off('click', handler)
    }
  }

  /**
   * Subscribes to viewport moveend events.
   *
   * Подписывается на завершение перемещения области просмотра.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param listener viewport state callback / обработчик состояния области просмотра
   * @returns unsubscribe callback / функция отписки
   */
  protected bindMoveEnd(
    map: OpenStreetMapInstance,
    listener: (state: MapViewportState) => void
  ): () => void {
    const handler = (): void => {
      const center = map.getCenter()
      const zoom = map.getZoom()

      if (
        !Number.isFinite(center.lat)
        || !Number.isFinite(center.lng)
        || !Number.isFinite(zoom)
      ) {
        return
      }

      listener({
        center: { latitude: center.lat, longitude: center.lng },
        zoom,
        bounds: this.readBounds(map)
      })
    }

    map.on('moveend', handler)
    return (): void => {
      map.off('moveend', handler)
    }
  }

  /**
   * Subscribes to zoomend events.
   *
   * Подписывается на изменение масштаба карты.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param listener zoom level callback / обработчик масштаба
   * @returns unsubscribe callback / функция отписки
   */
  protected bindZoomChange(
    map: OpenStreetMapInstance,
    listener: (zoom: number) => void
  ): () => void {
    const handler = (): void => {
      const zoom = map.getZoom()

      if (Number.isFinite(zoom)) {
        listener(zoom)
      }
    }

    map.on('zoomend', handler)
    return (): void => {
      map.off('zoomend', handler)
    }
  }

  /**
   * Adds a circle overlay to the map.
   *
   * Добавляет слой круга на карту.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param id overlay identifier / идентификатор слоя
   * @param center circle center / центр круга
   * @param radiusMeters circle radius in meters / радиус круга в метрах
   * @param options circle styling options / параметры стиля круга
   * @returns overlay handle or undefined / дескриптор слоя или undefined
   */
  protected createCircle(
    map: OpenStreetMapInstance,
    id: string,
    center: MapCoordinates,
    radiusMeters: number,
    options: MapCircleOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const layer = this.sdk.circle([center.latitude, center.longitude], {
      radius: radiusMeters,
      color: options.strokeColor ?? DEFAULT_OVERLAY_COLOR,
      weight: options.strokeWeight ?? DEFAULT_STROKE_WEIGHT,
      opacity: options.strokeOpacity ?? DEFAULT_STROKE_OPACITY,
      fillColor: options.fillColor ?? DEFAULT_OVERLAY_COLOR,
      fillOpacity: options.fillOpacity ?? DEFAULT_FILL_OPACITY
    }).addTo(map)

    return {
      id,
      remove: (): void => {
        layer.remove()
      }
    }
  }

  /**
   * Creates the native Leaflet map instance and attaches the initial tile layer.
   *
   * Создаёт нативный экземпляр карты Leaflet и подключает начальный слой тайлов.
   * @param element container DOM element / DOM-контейнер карты
   * @param center initial map center / начальный центр карты
   * @param zoom initial zoom level / начальный масштаб
   * @returns created Leaflet map instance / созданный экземпляр карты Leaflet
   */
  protected async createMap(
    element: HTMLElement,
    center: MapCoordinates,
    zoom: MapZoom
  ): Promise<OpenStreetMapInstance> {
    const sdk = await this.loader.load()
    const interactive = this.options.interactive ?? true
    const controls = this.options.controls
    const map = sdk.map(element, {
      center: [center.latitude, center.longitude],
      zoom: resolveMapZoom(zoom),
      ...(this.options.minZoom !== undefined && Number.isFinite(this.options.minZoom) && {
        minZoom: this.options.minZoom
      }),
      ...(this.options.maxZoom !== undefined && Number.isFinite(this.options.maxZoom) && {
        maxZoom: this.options.maxZoom
      }),
      zoomControl: controls?.zoom ?? true,
      dragging: interactive,
      scrollWheelZoom: interactive,
      doubleClickZoom: interactive,
      touchZoom: interactive,
      boxZoom: interactive,
      keyboard: interactive
    })

    this.sdk = sdk

    try {
      this.setTileLayer(map, this.mapType)

      if (controls?.scale) {
        sdk.control.scale().addTo(map)
      }
    } catch (error) {
      this.destroyMap(map)
      new ErrorCenterThrowInstance(this.errorCenter).handle(
        { group: 'maps', code: 'render', details: error },
        error
      )
    }

    return map
  }

  /**
   * Creates the Leaflet marker collection.
   *
   * Создаёт коллекцию меток Leaflet.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @returns marker collection / коллекция меток
   */
  protected createMarkers(map: OpenStreetMapInstance): OpenStreetMapMarkerCollection {
    if (!this.sdk) {
      return new ErrorCenterThrowInstance(this.errorCenter).on({
        group: 'maps',
        code: 'sdkUnavailable',
        message: 'Leaflet SDK is not initialized'
      })
    }

    return new OpenStreetMapMarkerCollection(this.sdk, map)
  }

  /**
   * Adds a polygon overlay to the map.
   *
   * Добавляет слой многоугольника на карту.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param id overlay identifier / идентификатор слоя
   * @param points polygon vertices / вершины многоугольника
   * @param options polygon styling options / параметры стиля многоугольника
   * @returns overlay handle or undefined / дескриптор слоя или undefined
   */
  protected createPolygon(
    map: OpenStreetMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolygonOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const layer = this.sdk.polygon(
      points.map(point => [point.latitude, point.longitude] as const),
      {
        color: options.strokeColor ?? DEFAULT_OVERLAY_COLOR,
        weight: options.strokeWeight ?? DEFAULT_STROKE_WEIGHT,
        opacity: options.strokeOpacity ?? DEFAULT_STROKE_OPACITY,
        fillColor: options.fillColor ?? DEFAULT_OVERLAY_COLOR,
        fillOpacity: options.fillOpacity ?? DEFAULT_FILL_OPACITY
      }
    ).addTo(map)

    return {
      id,
      remove: (): void => {
        layer.remove()
      }
    }
  }

  /**
   * Adds a polyline overlay to the map.
   *
   * Добавляет слой линии на карту.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param id overlay identifier / идентификатор слоя
   * @param points polyline coordinates / точки линии
   * @param options polyline styling options / параметры стиля линии
   * @returns overlay handle or undefined / дескриптор слоя или undefined
   */
  protected createPolyline(
    map: OpenStreetMapInstance,
    id: string,
    points: readonly MapCoordinates[],
    options: MapPolylineOptions
  ): MapOverlayHandle | undefined {
    if (!this.sdk) {
      return undefined
    }

    const layer = this.sdk.polyline(
      points.map(point => [point.latitude, point.longitude] as const),
      {
        color: options.color ?? DEFAULT_OVERLAY_COLOR,
        weight: options.weight ?? DEFAULT_POLYLINE_WEIGHT,
        opacity: options.opacity ?? DEFAULT_STROKE_OPACITY,
        ...(options.dashed && { dashArray: '6 6' })
      }
    ).addTo(map)

    return {
      id,
      remove: (): void => {
        layer.remove()
      }
    }
  }

  /**
   * Destroys Leaflet map resources and clears SDK and tile layer references.
   *
   * Освобождает ресурсы карты Leaflet и очищает ссылки на SDK и слой тайлов.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   */
  protected destroyMap(map: OpenStreetMapInstance): void {
    const activeTileLayer = this.tileLayer
    this.tileLayer = undefined
    this.sdk = undefined

    activeTileLayer?.remove()
    map.remove()
  }

  /**
   * Reads visible map bounds safely.
   *
   * Безопасно читает видимые границы карты.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @returns visible bounds or undefined / видимые границы или undefined
   */
  protected readBounds(map: OpenStreetMapInstance): MapBounds | undefined {
    try {
      const bounds = map.getBounds()
      const northeast = bounds?.getNorthEast()
      const southwest = bounds?.getSouthWest()

      if (
        !northeast
        || !southwest
        || !Number.isFinite(northeast.lat)
        || !Number.isFinite(northeast.lng)
        || !Number.isFinite(southwest.lat)
        || !Number.isFinite(southwest.lng)
      ) {
        return undefined
      }

      return {
        northeast: { latitude: northeast.lat, longitude: northeast.lng },
        southwest: { latitude: southwest.lat, longitude: southwest.lng }
      }
    } catch {
      return undefined
    }
  }

  /**
   * Validates that a custom tile URL template uses a safe protocol after normalizing Leaflet placeholders.
   *
   * Проверяет безопасность протокола пользовательского шаблона URL тайлов после нормализации плейсхолдеров Leaflet.
   * @param url candidate tile URL template / проверяемый шаблон URL тайлов
   * @returns true if safe / true, если шаблон безопасен
   */
  private isSafeTileUrl(url: string): boolean {
    const normalizedUrl = url.replace(TILE_TEMPLATE_PLACEHOLDER_PATTERN, 'a')
    return isSafeMapUrl(normalizedUrl, false)
  }

  /**
   * Replaces the active base tile layer on the Leaflet map.
   *
   * Заменяет активный базовый слой тайлов на карте Leaflet.
   * @param map Leaflet map instance / экземпляр карты Leaflet
   * @param mapType target base layer type / целевой тип базового слоя
   */
  private setTileLayer(map: OpenStreetMapInstance, mapType: MapType): void {
    if (!this.sdk) {
      return
    }

    const previousTileLayer = this.tileLayer
    this.tileLayer = undefined
    previousTileLayer?.remove()

    const tileUrl = this.resolveTileUrl(mapType)
    this.tileLayer = this.sdk.tileLayer(tileUrl, { attribution: this.resolveAttribution(tileUrl) }).addTo(map)
  }

  /**
   * Keeps built-in provider links and escapes custom attribution as plain text.
   *
   * Сохраняет ссылки встроенных поставщиков и экранирует пользовательский текст.
   * @param tileUrl resolved tile template / выбранный шаблон тайлов
   * @returns safe Leaflet attribution / безопасная атрибуция для Leaflet
   */
  private resolveAttribution(tileUrl: string): string {
    const customAttribution = encodeAttribute(this.loader.getOptions().attribution?.trim())
    return [TILE_CREDITS[tileUrl], customAttribution].filter(Boolean).join(' | ')
  }

  /**
   * Resolves a validated tile template URL for the given map type.
   *
   * Возвращает проверенный шаблон URL тайлов для указанного типа карты.
   * @param mapType base map layer type / тип базового слоя карты
   * @returns safe tile URL template / безопасный шаблон URL тайлов
   */
  private resolveTileUrl(mapType: MapType): string {
    const loaderOptions = this.loader.getOptions()

    if (mapType === 'roadmap') {
      const roadmapUrl = loaderOptions.tileUrl?.trim()

      if (roadmapUrl && this.isSafeTileUrl(roadmapUrl)) {
        return roadmapUrl
      }
    }

    const typedUrl = loaderOptions.tileUrls?.[mapType]?.trim()

    if (typedUrl && this.isSafeTileUrl(typedUrl)) {
      return typedUrl
    }

    return OSM_TILE_URLS[mapType]
  }
}
