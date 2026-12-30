import { getCurrentInstance, useId, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  getElementId
} from '@dxtmisha/functional'
import type { MapCoordinates } from '@dxtmisha/maps'

import type { MapContextInclude } from '../../classes/Map/MapContextInclude'
import type { ModelInclude } from '../../classes/ModelInclude'
import type { MapMarkerItem } from '../../types/mapTypes'

import type { MapMarkerPropsBasic } from './props'
import type { MapMarkerEmits } from './types'

/**
 * Lifecycle registration controller for MapMarker.
 * Registers, reactively updates, and unregisters the declarative marker in ancestor `MapContext`.
 *
 * Контроллер жизненного цикла регистрации для MapMarker.
 * Регистрирует, реактивно обновляет и удаляет декларативную метку в родительском `MapContext`.
 */
export class MapMarkerRegistration extends DesignLifecycleAbstract {
  /** Fallback SSR-safe deterministic marker identifier / Резервный SSR-безопасный идентификатор метки */
  protected readonly fallbackId: string

  /**
   * Constructor for MapMarkerRegistration.
   *
   * Конструктор для MapMarkerRegistration.
   * @param props marker properties / свойства метки
   * @param context map context resolver getter / геттер резолвера контекста карты
   * @param model coordinates model synchronization getter / геттер помощника синхронизации v-model:coordinates
   * @param emits event emitter / эмиттер событий
   */
  constructor(
    protected readonly props: Readonly<MapMarkerPropsBasic>,
    protected readonly context: () => MapContextInclude,
    protected readonly model: () => ModelInclude<MapCoordinates | undefined>,
    protected readonly emits?: ConstrEmit<MapMarkerEmits>
  ) {
    super()

    const baseId = getCurrentInstance() ? useId() : getElementId()
    this.fallbackId = `map-marker-${baseId}`
  }

  /**
   * Returns resolved stable marker identifier.
   *
   * Возвращает стабильный идентификатор метки.
   * @returns marker identifier / идентификатор метки
   */
  getId(): string {
    return this.props.id !== undefined && this.props.id.length > 0
      ? this.props.id
      : this.fallbackId
  }

  /**
   * Synchronizes the current marker definition with parent `MapContext`.
   *
   * Синхронизирует текущее описание метки с родительским `MapContext`.
   */
  sync(): void {
    const context = this.context()
    const coordinates = this.props.coordinates ?? this.props.modelCoordinates

    if (
      !coordinates
      || !Number.isFinite(coordinates.latitude)
      || !Number.isFinite(coordinates.longitude)
    ) {
      context.unregisterMarker()
      return
    }

    const id = this.getId()
    const markerItem: MapMarkerItem = {
      id,
      coordinates,
      title: this.props.title,
      description: this.props.description,
      label: this.props.label,
      icon: this.props.icon,
      color: this.props.color,
      draggable: this.props.draggable,
      zIndex: this.props.zIndex,
      openPopup: this.props.openPopup,
      onClick: () => {
        this.emits?.('click', {
          id: this.getId(),
          coordinates: this.props.coordinates ?? this.props.modelCoordinates ?? coordinates,
          marker: markerItem
        })
      },
      onDragEnd: (nextCoordinates) => {
        this.model().emit(nextCoordinates)
        this.emits?.('dragEnd', {
          id: this.getId(),
          coordinates: nextCoordinates,
          marker: markerItem
        })
      }
    }

    context.registerMarker(id, markerItem)
  }

  /**
   * Registers the marker on mount and watches all marker props for live updates.
   *
   * Регистрирует метку при монтировании и отслеживает изменения всех свойств метки.
   */
  override readonly onMounted = (): void => {
    this.sync()
    this.stopWatch()
    this.registerWatch(
      watch(
        () => [
          this.props.id,
          this.props.coordinates?.latitude,
          this.props.coordinates?.longitude,
          this.props.modelCoordinates?.latitude,
          this.props.modelCoordinates?.longitude,
          this.props.title,
          this.props.description,
          this.props.label,
          this.props.icon?.url,
          this.props.icon?.width,
          this.props.icon?.height,
          this.props.icon?.anchorX,
          this.props.icon?.anchorY,
          this.props.color,
          this.props.draggable,
          this.props.zIndex,
          this.props.openPopup
        ],
        () => {
          this.sync()
        }
      )
    )
  }

  /**
   * Unregisters the marker on unmount.
   *
   * Удаляет регистрацию метки при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.context().unregisterMarker()
  }
}
