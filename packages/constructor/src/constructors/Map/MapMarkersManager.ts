import { computed, ref } from 'vue'
import { type ConstrEmit, ErrorCenter } from '@dxtmisha/functional'
import type { MapCoordinates, MapMarkerIcon, MapMarkerOptions, MapViewAny } from '@dxtmisha/maps'

import type { MapMarkerItem } from '../../types/mapTypes'
import type { MapPropsBasic } from './props'
import type { MapEmits } from './types'

/**
 * Marker collection synchronizer for the master Map constructor.
 * Merges declarative `props.markers` and slot-composed `MapMarker` registrations,
 * reconciling them cleanly against the active `MapViewAny` instance.
 *
 * Синхронизатор коллекции меток для главного конструктора Map.
 * Объединяет декларативные `props.markers` и вложенные регистрации `MapMarker`,
 * синхронизируя их с активным экземпляром `MapViewAny`.
 */
export class MapMarkersManager {
  /** Slot-composed marker registry keyed by stable id / Реестр вложенных меток по стабильному идентификатору */
  protected readonly slotMarkers = new Map<string, MapMarkerItem>()

  /** Reactive revision counter bumped whenever `slotMarkers` changes / Реактивная ревизия для отслеживания изменений `slotMarkers` */
  protected readonly slotRevision = ref<number>(0)

  /** Currently rendered marker IDs mapped to provider marker IDs / Карта локальных ID к ID меток в провайдере */
  protected readonly renderedIds = new Map<string, string>()

  /** Latest rendered marker definitions keyed by local id / Актуальные определения отрисованных меток по локальному ID */
  protected readonly renderedMarkers = new Map<string, MapMarkerItem>()

  /** Monotonic sync revision to drop stale async addMarker completions / Ревизия синхронизации для отбрасывания устаревших асинхронных addMarker */
  protected syncRevision: number = 0

  /** Active serialized sync promise preventing overlapping addMarker races / Активный промис синхронизации для предотвращения гонок addMarker */
  protected activeSync?: Promise<void>

  /** Whether the serialized sync loop is currently executing / Выполняется ли сейчас цикл синхронизации */
  protected isSyncRunning: boolean = false

  /** Flag indicating another sync pass is queued behind the active pass / Флаг наличия отложенного прохода синхронизации */
  protected hasPendingSync: boolean = false

  /**
   * Constructor for MapMarkersManager.
   *
   * Конструктор для MapMarkersManager.
   * @param props map component properties / свойства компонента карты
   * @param getMapView active map view getter / геттер активного экземпляра карты
   * @param emits map event emitter / эмиттер событий карты
   */
  constructor(
    protected readonly props: Readonly<MapPropsBasic>,
    protected readonly getMapView: () => MapViewAny | undefined,
    protected readonly emits?: ConstrEmit<MapEmits>
  ) {}

  /** Reactive total count of active declarative and slot markers / Реактивное количество активных меток */
  readonly count = computed<number>(() => {
    void this.slotRevision.value
    return this.collectEntries().size
  })

  /**
   * Checks whether at least one declarative or slot marker is registered.
   *
   * Проверяет, зарегистрирована ли хотя бы одна метка.
   * @returns true if markers exist / true, если метки есть
   */
  hasMarkers(): boolean {
    return this.count.value > 0
  }

  /**
   * Returns coordinates of the first valid declarative or slot-registered marker if available.
   *
   * Возвращает координаты первой валидной декларативной или вложенной метки при наличии.
   * @returns first marker coordinates or undefined / координаты первой метки или undefined
   */
  getFirstCoordinates(): MapMarkerItem['coordinates'] | undefined {
    const firstEntry = this.collectEntries().values().next().value
    return firstEntry?.coordinates
  }

  /**
   * Clears all managed markers from the active map view and resets internal tracking.
   *
   * Удаляет все управляемые метки с активной карты и очищает внутренний учёт.
   */
  clearRendered(): void {
    this.syncRevision += 1
    this.hasPendingSync = false
    const mapView = this.getMapView()

    if (mapView) {
      for (const providerId of this.renderedIds.values()) {
        try {
          mapView.removeMarker(providerId)
        } catch (error) {
          ErrorCenter.on({
            group: 'maps',
            code: 'mapMarkerSync',
            details: error
          })
        }
      }
    }

    this.renderedIds.clear()
    this.renderedMarkers.clear()
  }

  /**
   * Registers or updates a slot-composed marker and reconciles with the active map view.
   *
   * Регистрирует или обновляет вложенную метку и синхронизирует её с активной картой.
   * @param id marker identifier / идентификатор метки
   * @param marker marker definition / описание метки
   */
  register(id: string, marker: MapMarkerItem): void {
    this.slotMarkers.set(id, marker)
    this.slotRevision.value += 1
    void this.sync()
  }

  /**
   * Reconciles all declarative and slot markers onto the active `MapViewAny`.
   * Serializes concurrent calls so overlapping async `addMarker` completions never remove live markers.
   *
   * Синхронизирует все декларативные и слотовые метки с активной картой `MapViewAny`.
   * Сериализует параллельные вызовы, чтобы устаревшие `addMarker` не удаляли актуальные метки.
   */
  sync(): Promise<void> {
    this.syncRevision += 1
    this.hasPendingSync = true

    if (this.activeSync && this.isSyncRunning) {
      return this.activeSync
    }

    this.isSyncRunning = true
    const promise = this.runSyncLoop()

    if (this.isSyncRunning) {
      this.activeSync = promise
    }

    return promise
  }

  /**
   * Unregisters a slot-composed marker and removes it from the active map view.
   *
   * Удаляет регистрацию вложенной метки и убирает её с активной карты.
   * @param id marker identifier / идентификатор метки
   */
  unregister(id: string): void {
    if (this.slotMarkers.delete(id)) {
      this.slotRevision.value += 1
      void this.sync()
    }
  }

  /**
   * Checks whether two marker icon configurations are visually identical.
   *
   * Проверяет, совпадают ли визуальные параметры двух иконок меток.
   * @param left first icon configuration / первая конфигурация иконки
   * @param right second icon configuration / вторая конфигурация иконки
   * @returns true if icons match / true, если иконки совпадают
   */
  protected isIconEqual(left?: MapMarkerIcon, right?: MapMarkerIcon): boolean {
    if (left === right) {
      return true
    }

    if (!left || !right) {
      return false
    }

    return left.url === right.url
      && left.width === right.width
      && left.height === right.height
      && left.anchorX === right.anchorX
      && left.anchorY === right.anchorY
  }

  /**
   * Checks whether two marker definitions share identical non-updatable visual options.
   *
   * Проверяет, совпадают ли неизменяемые через `updateMarker` визуальные параметры двух меток.
   * @param previous previously rendered marker / ранее отрисованная метка
   * @param next next desired marker / новая целевая метка
   * @returns true if marker can be updated in-place / true, если метку можно обновить без пересоздания
   */
  protected isMarkerVisualEqual(previous: MapMarkerItem | undefined, next: MapMarkerItem): boolean {
    if (!previous) {
      return false
    }

    return previous.title === next.title
      && previous.description === next.description
      && previous.label === next.label
      && previous.color === next.color
      && previous.zIndex === next.zIndex
      && this.isIconEqual(previous.icon, next.icon)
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
   * Collects combined valid marker definitions from `props.markers` and `slotMarkers`.
   *
   * Собирает объединённый набор валидных меток из `props.markers` и `slotMarkers`.
   * @returns ordered marker entries map / упорядоченная карта меток
   */
  protected collectEntries(): Map<string, MapMarkerItem> {
    const entries = new Map<string, MapMarkerItem>()
    const propMarkers = this.props.markers ?? []

    for (let index = 0; index < propMarkers.length; index += 1) {
      const marker = propMarkers[index]

      if (marker && this.isValidCoordinates(marker.coordinates)) {
        const id = marker.id ?? `prop-marker-${index}`
        entries.set(id, marker)
      }
    }

    for (const [id, marker] of this.slotMarkers.entries()) {
      if (this.isValidCoordinates(marker.coordinates)) {
        entries.set(id, marker)
      }
    }

    return entries
  }

  /**
   * Executes queued reconciliation passes sequentially until no pending sync remains.
   *
   * Последовательно выполняет проходы синхронизации, пока не останется отложенных запросов.
   */
  protected async runSyncLoop(): Promise<void> {
    try {
      while (this.hasPendingSync) {
        this.hasPendingSync = false
        const revision = this.syncRevision
        const mapView = this.getMapView()

        if (!mapView || !mapView.isReady()) {
          continue
        }

        const desired = this.collectEntries()

        for (const [localId, providerId] of Array.from(this.renderedIds.entries())) {
          if (!desired.has(localId)) {
            try {
              mapView.removeMarker(providerId)
            } catch (error) {
              ErrorCenter.on({
                group: 'maps',
                code: 'mapMarkerSync',
                details: error
              })
            }
            this.renderedIds.delete(localId)
            this.renderedMarkers.delete(localId)
          }
        }

        for (const [localId, marker] of desired.entries()) {
          if (revision !== this.syncRevision || this.getMapView() !== mapView || !mapView.isReady()) {
            break
          }

          const existingProviderId = this.renderedIds.get(localId)
          const previousMarker = this.renderedMarkers.get(localId)

          if (existingProviderId && mapView.getMarker(existingProviderId)) {
            if (this.isMarkerVisualEqual(previousMarker, marker)) {
              this.renderedMarkers.set(localId, marker)
              mapView.updateMarker(existingProviderId, {
                position: marker.coordinates,
                draggable: marker.draggable
              })

              if (marker.openPopup) {
                mapView.getMarker(existingProviderId)?.openPopup()
              } else if (previousMarker?.openPopup) {
                mapView.getMarker(existingProviderId)?.closePopup()
              }

              continue
            }

            try {
              mapView.removeMarker(existingProviderId)
            } catch (error) {
              ErrorCenter.on({
                group: 'maps',
                code: 'mapMarkerSync',
                details: error
              })
            }
            this.renderedIds.delete(localId)
            this.renderedMarkers.delete(localId)
          }

          const options: MapMarkerOptions = {
            id: localId,
            title: marker.title,
            description: marker.description,
            label: marker.label,
            icon: marker.icon,
            color: marker.color,
            draggable: marker.draggable,
            zIndex: marker.zIndex,
            onClick: () => {
              const latest = this.renderedMarkers.get(localId) ?? marker
              latest.onClick?.()
              this.emits?.('markerClick', {
                id: localId,
                coordinates: latest.coordinates,
                marker: latest
              })
            },
            onDragEnd: (coordinates) => {
              const latest = this.renderedMarkers.get(localId) ?? marker
              latest.onDragEnd?.(coordinates)
              this.emits?.('markerDragEnd', {
                id: localId,
                coordinates,
                marker: latest
              })
            }
          }

          let createdId: string | undefined

          try {
            createdId = await mapView.addMarker(marker.coordinates, options)
          } catch (error) {
            ErrorCenter.on({
              group: 'maps',
              code: 'mapMarkerSync',
              details: error
            })
            continue
          }

          if (revision !== this.syncRevision || this.getMapView() !== mapView || !mapView.isReady()) {
            if (createdId && this.getMapView() === mapView && this.renderedIds.get(localId) !== createdId) {
              try {
                mapView.removeMarker(createdId)
              } catch (error) {
                ErrorCenter.on({
                  group: 'maps',
                  code: 'mapMarkerSync',
                  details: error
                })
              }
            }
            break
          }

          if (createdId) {
            this.renderedIds.set(localId, createdId)
            this.renderedMarkers.set(localId, marker)

            if (marker.openPopup) {
              mapView.getMarker(createdId)?.openPopup()
            }
          }
        }
      }
    } finally {
      this.isSyncRunning = false
      this.activeSync = undefined
    }
  }
}
