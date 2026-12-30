import { ErrorCenter } from '@dxtmisha/functional'
import type { MapCoordinates, MapOverlayHandle, MapViewAny } from '@dxtmisha/maps'

import type { MapOverlayItem } from '../../types/mapTypes'
import type { MapPropsBasic } from './props'

/**
 * Geometric overlay synchronizer for the master Map constructor.
 * Reconciles declarative `polylines`, `polygons`, `circles` props and slot-composed `MapOverlay`
 * registrations against the active `MapViewAny`.
 *
 * Синхронизатор геометрических слоёв для главного конструктора Map.
 * Синхронизирует декларативные `polylines`, `polygons`, `circles` и вложенные `MapOverlay`
 * с активным экземпляром `MapViewAny`.
 */
export class MapOverlaysManager {
  /** Slot-composed overlay registry keyed by stable id / Реестр вложенных слоёв по стабильному идентификатору */
  protected readonly slotOverlays = new Map<string, MapOverlayItem>()

  /** Rendered overlay handles keyed by composite `type:id` key / Отрисованные дескрипторы слоёв по составному ключу `type:id` */
  protected readonly renderedHandles = new Map<string, MapOverlayHandle>()

  /**
   * Constructor for MapOverlaysManager.
   *
   * Конструктор для MapOverlaysManager.
   * @param props map component properties / свойства компонента карты
   * @param getMapView active map view getter / геттер активного экземпляра карты
   */
  constructor(
    protected readonly props: Readonly<MapPropsBasic>,
    protected readonly getMapView: () => MapViewAny | undefined
  ) {}

  /**
   * Removes all rendered overlay handles from the active map view.
   *
   * Удаляет все отрисованные геометрические слои с активной карты.
   */
  clearRendered(): void {
    for (const handle of this.renderedHandles.values()) {
      try {
        handle.remove()
      } catch (error) {
        ErrorCenter.on({
          group: 'maps',
          code: 'mapOverlaySync',
          details: error
        })
      }
    }

    this.renderedHandles.clear()
  }

  /**
   * Registers or updates a slot-composed overlay and reconciles with the active map view.
   *
   * Регистрирует или обновляет вложенный слой и синхронизирует его с активной картой.
   * @param overlay overlay definition / описание слоя
   */
  register(overlay: MapOverlayItem): void {
    this.slotOverlays.set(overlay.id, overlay)
    this.sync()
  }

  /**
   * Rebuilds all active overlays on the active `MapViewAny`.
   *
   * Пересобирает все активные геометрические слои на активной карте `MapViewAny`.
   */
  sync(): void {
    const mapView = this.getMapView()

    if (!mapView || !mapView.isReady()) {
      return
    }

    this.clearRendered()

    const items = this.collectEntries()

    for (const [overlayKey, overlay] of items.entries()) {
      let handle: MapOverlayHandle | undefined

      try {
        if (overlay.type === 'polyline') {
          handle = mapView.addPolyline(overlay.points, {
            id: overlay.id,
            color: overlay.color,
            weight: overlay.weight,
            opacity: overlay.opacity,
            dashed: overlay.dashed
          })
        } else if (overlay.type === 'polygon') {
          handle = mapView.addPolygon(overlay.points, {
            id: overlay.id,
            strokeColor: overlay.strokeColor,
            strokeWeight: overlay.strokeWeight,
            strokeOpacity: overlay.strokeOpacity,
            fillColor: overlay.fillColor,
            fillOpacity: overlay.fillOpacity
          })
        } else if (overlay.type === 'circle') {
          handle = mapView.addCircle(overlay.center, overlay.radius, {
            id: overlay.id,
            strokeColor: overlay.strokeColor,
            strokeWeight: overlay.strokeWeight,
            strokeOpacity: overlay.strokeOpacity,
            fillColor: overlay.fillColor,
            fillOpacity: overlay.fillOpacity
          })
        }
      } catch (error) {
        ErrorCenter.on({
          group: 'maps',
          code: 'mapOverlaySync',
          details: error
        })
        continue
      }

      if (handle) {
        this.renderedHandles.set(overlayKey, handle)
      }
    }
  }

  /**
   * Unregisters a slot-composed overlay and removes it from the active map view.
   *
   * Удаляет регистрацию вложенного слоя и убирает его с активной карты.
   * @param id overlay identifier / идентификатор слоя
   */
  unregister(id: string): void {
    if (this.slotOverlays.delete(id)) {
      this.sync()
    }
  }

  /**
   * Validates that a coordinate pair has finite numeric latitude and longitude.
   *
   * Проверяет, что пара координат содержит конечные числа широты и долготы.
   * @param coordinates coordinate pair to validate / проверяемые координаты
   * @returns true if coordinates are finite / true, если координаты конечны
   */
  protected isValidCoordinates(coordinates?: MapCoordinates): coordinates is MapCoordinates {
    return coordinates !== undefined
      && Number.isFinite(coordinates.latitude)
      && Number.isFinite(coordinates.longitude)
  }

  /**
   * Collects combined valid overlay definitions from declarative props and `slotOverlays`,
   * deduplicated by composite `type:id` key so slot overlays override prop overlays cleanly.
   *
   * Собирает объединённый набор валидных слоёв из декларативных пропсов и `slotOverlays`
   * с дедупликацией по составному ключу `type:id`.
   * @returns ordered map of overlay items keyed by `type:id` / упорядоченная карта слоёв по ключу `type:id`
   */
  protected collectEntries(): Map<string, MapOverlayItem> {
    const entries = new Map<string, MapOverlayItem>()
    const polylines = this.props.polylines ?? []

    for (let index = 0; index < polylines.length; index += 1) {
      const polyline = polylines[index]

      if (
        polyline
        && polyline.points.length >= 2
        && polyline.points.every(point => this.isValidCoordinates(point))
      ) {
        const id = polyline.id ?? `prop-polyline-${index}`
        entries.set(`polyline:${id}`, {
          ...polyline,
          type: 'polyline',
          id
        })
      }
    }

    const polygons = this.props.polygons ?? []

    for (let index = 0; index < polygons.length; index += 1) {
      const polygon = polygons[index]

      if (
        polygon
        && polygon.points.length >= 3
        && polygon.points.every(point => this.isValidCoordinates(point))
      ) {
        const id = polygon.id ?? `prop-polygon-${index}`
        entries.set(`polygon:${id}`, {
          ...polygon,
          type: 'polygon',
          id
        })
      }
    }

    const circles = this.props.circles ?? []

    for (let index = 0; index < circles.length; index += 1) {
      const circle = circles[index]

      if (
        circle
        && this.isValidCoordinates(circle.center)
        && Number.isFinite(circle.radius)
        && circle.radius > 0
      ) {
        const id = circle.id ?? `prop-circle-${index}`
        entries.set(`circle:${id}`, {
          ...circle,
          type: 'circle',
          id
        })
      }
    }

    for (const overlay of this.slotOverlays.values()) {
      entries.set(`${overlay.type}:${overlay.id}`, overlay)
    }

    return entries
  }
}
