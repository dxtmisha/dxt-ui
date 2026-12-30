import { ref } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  ErrorCenter
} from '@dxtmisha/functional'
import { useMapGeolocation } from '@dxtmisha/maps'

import type { MapContextInclude } from '../../classes/Map/MapContextInclude'
import type { MapGeolocationContract, MapGeolocationEvent } from '../../types/mapTypes'

import type { MapControlGeolocationPropsBasic } from './props'
import type { MapControlGeolocationEmits } from './types'

/**
 * Geolocation action controller for MapControlGeolocation.
 * Delegates to parent `MapContext.locateUser` when inside `Map`, or uses standalone
 * `props.geolocation` / `useMapGeolocation`, guarding against unmount races.
 *
 * Контроллер действия геолокации для MapControlGeolocation.
 * Делегирует вызов в родительский `MapContext.locateUser` внутри `Map` или использует автономный
 * `props.geolocation` / `useMapGeolocation` с защитой от гонок при размонтировании.
 */
export class MapControlGeolocationAction extends DesignLifecycleAbstract {
  /** Local loading state / Локальное состояние загрузки */
  readonly loading = ref<boolean>(false)

  /** Guard indicating unmount / Флаг размонтирования */
  protected isDisposed: boolean = false

  /** Monotonic request generation token guarding stale async completions / Монотонный счётчик поколений запросов для защиты от устаревших ответов */
  protected requestId: number = 0

  /**
   * Constructor for MapControlGeolocationAction.
   *
   * Конструктор для MapControlGeolocationAction.
   * @param props component properties / свойства компонента
   * @param context map context resolver getter / геттер резолвера контекста карты
   * @param emits component event emitter / эмиттер событий компонента
   */
  constructor(
    protected readonly props: Readonly<MapControlGeolocationPropsBasic>,
    protected readonly context: () => MapContextInclude,
    protected readonly emits?: ConstrEmit<MapControlGeolocationEmits>
  ) {
    super()
  }

  /**
   * Checks whether geolocation lookup is active locally or in parent context.
   *
   * Проверяет, выполняется ли геолокация локально или в родительском контексте.
   * @returns true if locating / true, если выполняется поиск
   */
  isLoading(): boolean {
    return this.loading.value || this.context().isLocating()
  }

  /**
   * Locates current user coordinates (and optionally reverse-geocodes place),
   * centering the map when `flyTo !== false` and emitting `locate`.
   *
   * Определяет текущие координаты пользователя (и опционально выполняет обратное геокодирование),
   * перемещая карту при `flyTo !== false` и эмитируя `locate`.
   * @returns geolocation event payload or undefined / данные геолокации или undefined
   */
  async locate(): Promise<MapGeolocationEvent | undefined> {
    const context = this.context()

    if (this.isDisposed || context.isDisabled() || this.isLoading()) {
      return undefined
    }

    const currentRequestId = ++this.requestId
    this.loading.value = true

    try {
      let payload: MapGeolocationEvent | undefined

      if (!this.props.geolocation && context.hasContext()) {
        payload = await context.locateUser(
          this.props.geolocationOptions,
          Boolean(this.props.resolvePlace),
          this.props.flyTo !== false,
          this.props.zoom
        )
      } else {
        payload = await this.locateStandalone(currentRequestId)

        if (!this.isActiveRequest(currentRequestId)) {
          return undefined
        }

        if (payload && this.props.flyTo !== false && context.hasContext()) {
          context.flyTo(payload.coordinates, this.props.zoom)
        }
      }

      if (!this.isActiveRequest(currentRequestId)) {
        return undefined
      }

      if (payload) {
        this.emits?.('locate', payload)
      }

      return payload
    } catch (error) {
      if (this.isActiveRequest(currentRequestId)) {
        ErrorCenter.on({
          group: 'maps',
          code: 'mapControlGeolocation',
          details: error
        })
        this.emits?.('error', {
          message: error instanceof Error ? error.message : String(error),
          error
        })
      }

      return undefined
    } finally {
      if (this.isActiveRequest(currentRequestId)) {
        this.loading.value = false
      }
    }
  }

  /**
   * Marks action active on mount.
   *
   * Отмечает контроллер активным при монтировании.
   */
  override readonly onMounted = (): void => {
    this.isDisposed = false
  }

  /**
   * Marks action disposed on unmount.
   *
   * Отмечает контроллер удалённым при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.isDisposed = true
    this.requestId += 1
    this.loading.value = false
  }

  /**
   * Checks whether an in-flight geolocation request is still active and matches the latest generation.
   *
   * Проверяет, актуален ли текущий асинхронный запрос геолокации.
   * @param requestId request generation identifier / идентификатор поколения запроса
   * @returns true if active / true, если запрос актуален
   */
  protected isActiveRequest(requestId: number): boolean {
    return !this.isDisposed && this.requestId === requestId
  }

  /**
   * Runs geolocation using explicit `props.geolocation` or `useMapGeolocation`.
   *
   * Выполняет геолокацию через явный `props.geolocation` или `useMapGeolocation`.
   * @param requestId request generation identifier / идентификатор поколения запроса
   * @returns geolocation event payload or undefined / данные геолокации или undefined
   */
  protected async locateStandalone(requestId: number): Promise<MapGeolocationEvent | undefined> {
    const geolocation = this.resolveGeolocation()

    if (!geolocation) {
      return undefined
    }

    if (this.props.resolvePlace) {
      const place = await geolocation.getPlace(this.props.geolocationOptions)

      if (!this.isActiveRequest(requestId)) {
        return undefined
      }

      if (place && place.hasData()) {
        const data = place.toJSON()
        const coordinates = data.coordinates ?? await geolocation.getCoordinates(this.props.geolocationOptions)

        if (!this.isActiveRequest(requestId) || !coordinates) {
          return undefined
        }

        return {
          coordinates,
          place,
          data: data.coordinates ? data : { ...data, coordinates }
        }
      }
    }

    const coordinates = await geolocation.getCoordinates(this.props.geolocationOptions)

    if (!this.isActiveRequest(requestId)) {
      return undefined
    }

    return coordinates ? { coordinates } : undefined
  }

  /**
   * Resolves geolocation service instance.
   *
   * Разрешает экземпляр сервиса геолокации.
   * @returns geolocation instance or undefined / экземпляр геолокации или undefined
   */
  protected resolveGeolocation(): MapGeolocationContract | undefined {
    if (this.props.geolocation) {
      return this.props.geolocation
    }

    const context = this.context()

    return useMapGeolocation({
      provider: this.props.provider ?? context.getProvider(),
      countryCode: this.props.providerCountryCode ?? context.getProviderCountryCode(),
      withPlacesService: Boolean(this.props.resolvePlace)
    })
  }
}
