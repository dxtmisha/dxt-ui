import { getCurrentInstance, useId, watch } from 'vue'
import { DesignLifecycleAbstract, getElementId } from '@dxtmisha/functional'
import type { MapCoordinates } from '@dxtmisha/maps'

import type { MapContextInclude } from '../../classes/Map/MapContextInclude'
import type { MapOverlayItem } from '../../types/mapTypes'

import type { MapOverlayPropsBasic } from './props'

/**
 * Lifecycle registration controller for MapOverlay.
 * Registers, reactively updates, and unregisters a polyline, polygon, or circle in parent `MapContext`.
 *
 * Контроллер жизненного цикла регистрации для MapOverlay.
 * Регистрирует, реактивно обновляет и удаляет полилинию, многоугольник или круг в родительском `MapContext`.
 */
export class MapOverlayRegistration extends DesignLifecycleAbstract {
  /** Fallback SSR-safe deterministic overlay identifier / Резервный SSR-безопасный идентификатор слоя */
  protected readonly fallbackId: string

  /**
   * Constructor for MapOverlayRegistration.
   *
   * Конструктор для MapOverlayRegistration.
   * @param props overlay properties / свойства слоя
   * @param context map context resolver getter / геттер резолвера контекста карты
   */
  constructor(
    protected readonly props: Readonly<MapOverlayPropsBasic>,
    protected readonly context: () => MapContextInclude
  ) {
    super()

    const baseId = getCurrentInstance() ? useId() : getElementId()
    this.fallbackId = `map-overlay-${baseId}`
  }

  /**
   * Returns resolved stable overlay identifier.
   *
   * Возвращает стабильный идентификатор слоя.
   * @returns overlay identifier / идентификатор слоя
   */
  getId(): string {
    return this.props.id !== undefined && this.props.id.length > 0
      ? this.props.id
      : this.fallbackId
  }

  /**
   * Synchronizes the current overlay definition with parent `MapContext`.
   *
   * Синхронизирует текущее описание слоя с родительским `MapContext`.
   */
  sync(): void {
    const context = this.context()
    const overlay = this.buildOverlayItem()

    if (!overlay) {
      context.unregisterOverlay()
      return
    }

    context.registerOverlay(overlay)
  }

  /**
   * Registers the overlay on mount and watches geometry/styling props for live updates.
   *
   * Регистрирует слой при монтировании и отслеживает изменения геометрии и параметров отображения.
   */
  override readonly onMounted = (): void => {
    this.sync()
    this.stopWatch()
    this.registerWatch(
      watch(
        () => [
          this.props.id,
          this.props.type,
          this.props.points,
          this.props.center?.latitude,
          this.props.center?.longitude,
          this.props.radius,
          this.props.color,
          this.props.weight,
          this.props.opacity,
          this.props.dashed,
          this.props.strokeColor,
          this.props.strokeWeight,
          this.props.strokeOpacity,
          this.props.fillColor,
          this.props.fillOpacity
        ],
        () => {
          this.sync()
        },
        { deep: true }
      )
    )
  }

  /**
   * Unregisters the overlay on unmount.
   *
   * Удаляет регистрацию слоя при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.context().unregisterOverlay()
  }

  /**
   * Validates that a geographic coordinate pair contains finite latitude and longitude values.
   *
   * Проверяет, что пара географических координат содержит конечные значения широты и долготы.
   * @param coordinates coordinate pair to validate / проверяемая пара координат
   * @returns true if both latitude and longitude are finite numbers / true, если широта и долгота — конечные числа
   */
  protected isValidCoordinates(coordinates?: MapCoordinates): coordinates is MapCoordinates {
    return coordinates !== undefined
      && Number.isFinite(coordinates.latitude)
      && Number.isFinite(coordinates.longitude)
  }

  /**
   * Builds a validated `MapOverlayItem` payload from component props.
   *
   * Формирует проверенный объект `MapOverlayItem` из свойств компонента.
   * @returns validated overlay item or undefined if geometry is incomplete / объект слоя или undefined при неполной геометрии
   */
  protected buildOverlayItem(): MapOverlayItem | undefined {
    const id = this.getId()
    const type = this.props.type ?? 'polyline'

    if (type === 'circle') {
      if (
        !this.isValidCoordinates(this.props.center)
        || this.props.radius === undefined
        || !Number.isFinite(this.props.radius)
        || this.props.radius <= 0
      ) {
        return undefined
      }

      return {
        type: 'circle',
        id,
        center: this.props.center,
        radius: this.props.radius,
        strokeColor: this.props.strokeColor ?? this.props.color,
        strokeWeight: this.props.strokeWeight ?? this.props.weight,
        strokeOpacity: this.props.strokeOpacity ?? this.props.opacity,
        fillColor: this.props.fillColor,
        fillOpacity: this.props.fillOpacity
      }
    }

    if (
      !this.props.points
      || this.props.points.length < 2
      || !this.props.points.every(point => this.isValidCoordinates(point))
    ) {
      return undefined
    }

    if (type === 'polygon') {
      if (this.props.points.length < 3) {
        return undefined
      }

      return {
        type: 'polygon',
        id,
        points: this.props.points,
        strokeColor: this.props.strokeColor ?? this.props.color,
        strokeWeight: this.props.strokeWeight ?? this.props.weight,
        strokeOpacity: this.props.strokeOpacity ?? this.props.opacity,
        fillColor: this.props.fillColor,
        fillOpacity: this.props.fillOpacity
      }
    }

    return {
      type: 'polyline',
      id,
      points: this.props.points,
      color: this.props.color ?? this.props.strokeColor,
      weight: this.props.weight ?? this.props.strokeWeight,
      opacity: this.props.opacity ?? this.props.strokeOpacity,
      dashed: this.props.dashed
    }
  }
}
