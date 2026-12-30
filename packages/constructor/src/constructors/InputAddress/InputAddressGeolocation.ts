import { ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  DesignLifecycleAbstract,
  ErrorCenter
} from '@dxtmisha/functional'
import {
  MapGeolocation,
  type MapGeolocationOptions,
  type MapPlaceData,
  useMapGeolocation
} from '@dxtmisha/maps'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import type { FieldEventInclude } from '../../classes/Field/FieldEventInclude'
import type { TextInclude } from '../../classes/TextInclude'
import type { MapGeolocationContract, MapGeolocationEvent } from '../../types/mapTypes'
import type { InputPlaceQuery, InputPlaceService } from '../InputPlace'

import type { InputAddressPropsBasic } from './props'
import type { InputAddressEmits } from './types'

/**
 * Geolocation helper for InputAddress.
 * Resolves the user's current position, reverse-geocodes it into a structured place,
 * commits the address into InputPlace state, and emits `locate`.
 *
 * Помощник геолокации для InputAddress.
 * Определяет текущую позицию пользователя, выполняет обратное геокодирование в объект места,
 * записывает адрес в состояние InputPlace и эмитирует событие `locate`.
 */
export class InputAddressGeolocation extends DesignLifecycleAbstract {
  /**
   * Checks whether the geolocation feature is enabled via props.
   *
   * Проверяет, включена ли функция геолокации через свойства.
   * @param props component properties / свойства компонента
   * @returns true if geolocation button is shown / true, если кнопка геолокации отображается
   */
  static is(props: Readonly<InputAddressPropsBasic>): boolean {
    return Boolean(props.showGeolocation)
  }

  /** Whether a geolocation lookup is currently in progress / Выполняется ли сейчас определение геолокации */
  readonly loading = ref<boolean>(false)

  /** Guard indicating the component has unmounted / Флаг размонтирования компонента */
  protected isDisposed: boolean = false

  /** Monotonic request generation token guarding stale async completions / Монотонный счётчик поколений запросов для защиты от устаревших ответов */
  protected requestId: number = 0

  /**
   * Constructor for InputAddressGeolocation.
   *
   * Конструктор для InputAddressGeolocation.
   * @param props component properties / свойства компонента
   * @param event field event controller getter / геттер контроллера событий поля
   * @param query autocomplete query manager getter / геттер менеджера запросов автодополнения
   * @param service places service adapter getter / геттер сервисного адаптера
   * @param text localized text resolver getter / геттер локализованных текстов
   * @param emits component event emitter / эмиттер событий компонента
   */
  constructor(
    protected readonly props: Readonly<InputAddressPropsBasic>,
    protected readonly event: () => FieldEventInclude,
    protected readonly query: () => InputPlaceQuery,
    protected readonly service: () => InputPlaceService,
    protected readonly text: () => TextInclude,
    protected readonly emits?: ConstrEmit<InputAddressEmits>
  ) {
    super()
  }

  /**
   * Bindings for the geolocation trigger button.
   *
   * Привязки для кнопки запуска геолокации.
   * @returns button bindings / привязки кнопки
   */
  get buttonBinds(): ConstrBind {
    const label = this.text().mapGeolocation
    const loading = this.loading.value

    return {
      ...AriaStaticInclude.label(label),
      ...(loading ? AriaStaticInclude.busy(true) : {}),
      type: 'button',
      ...(this.props.iconGeolocation !== undefined ? { icon: this.props.iconGeolocation } : {}),
      loading,
      disabled: Boolean(this.props.buttonAttrs?.disabled) || !this.event().isEnabled() || loading,
      onClick: this.onClick
    }
  }

  /**
   * Detects current browser position and reverse-geocodes it into an address,
   * updating `v-model`, `v-model:place`, `v-model:coordinates`, and emitting `locate` and `select`.
   *
   * Определяет текущую позицию браузера и выполняет обратное геокодирование в адрес,
   * обновляя `v-model`, `v-model:place`, `v-model:coordinates` и эмитируя `locate` и `select`.
   * @param domEvent optional triggering DOM event / необязательное DOM-событие
   * @returns geolocation event payload or undefined / данные события геолокации или undefined
   */
  async locate(domEvent?: Event): Promise<MapGeolocationEvent | undefined> {
    if (this.isDisposed || !this.event().isEnabled() || this.loading.value) {
      return undefined
    }

    const geolocation = this.resolveGeolocation()

    if (!geolocation) {
      return undefined
    }

    const currentRequestId = ++this.requestId
    this.loading.value = true

    try {
      const place = await geolocation.getPlace(this.props.geolocationOptions)

      if (!this.isActiveRequest(currentRequestId) || !this.event().isEnabled()) {
        return undefined
      }

      if (place && place.hasData()) {
        const data = place.toJSON()
        const coordinates = data.coordinates ?? await geolocation.getCoordinates(this.getFallbackCoordinatesOptions())

        if (!this.isActiveRequest(currentRequestId) || !this.event().isEnabled()) {
          return undefined
        }

        const normalizedData: MapPlaceData = coordinates && !data.coordinates
          ? { ...data, coordinates }
          : data

        this.query().commitPlace(normalizedData, place, undefined, domEvent)

        const payload: MapGeolocationEvent = {
          coordinates: normalizedData.coordinates ?? { latitude: 0, longitude: 0 },
          place,
          data: normalizedData
        }

        this.emits?.('locate', payload)
        return payload
      }

      const coordinates = await geolocation.getCoordinates(this.getFallbackCoordinatesOptions())

      if (!this.isActiveRequest(currentRequestId) || !this.event().isEnabled() || !coordinates) {
        return undefined
      }

      const payload: MapGeolocationEvent = { coordinates }
      this.emits?.('locate', payload)
      return payload
    } catch (error) {
      if (this.isActiveRequest(currentRequestId)) {
        ErrorCenter.on({
          group: 'maps',
          code: 'addressGeolocation',
          details: error
        })
        this.emits?.('error', {
          query: '',
          serverQuery: '',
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
   * Click handler invoking current-location detection.
   *
   * Обработчик клика для запуска определения текущего местоположения.
   * @param domEvent optional DOM event / необязательное DOM-событие
   */
  readonly onClick = (domEvent?: Event): void => {
    domEvent?.stopPropagation()
    void this.locate(domEvent)
  }

  /**
   * Marks geolocation helper active on mount.
   *
   * Отмечает помощник геолокации активным при монтировании.
   */
  override readonly onMounted = (): void => {
    this.isDisposed = false
  }

  /**
   * Marks geolocation helper disposed on unmount.
   *
   * Отмечает помощник геолокации удалённым при размонтировании.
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
   * Builds options for fallback `getCoordinates` calls after `getPlace` has already attempted lookup.
   * Clears `force: true` so a single user click never triggers a second browser geolocation prompt.
   *
   * Формирует параметры для резервного вызова `getCoordinates` после попытки `getPlace`.
   * Сбрасывает `force: true`, чтобы один клик пользователя не вызывал повторный запрос геолокации браузера.
   * @returns geolocation options for fallback coordinates lookup / параметры геолокации для резервного получения координат
   */
  protected getFallbackCoordinatesOptions(): MapGeolocationOptions | undefined {
    if (this.props.geolocationOptions?.force) {
      return {
        ...this.props.geolocationOptions,
        force: false
      }
    }

    return this.props.geolocationOptions
  }

  /**
   * Resolves the geolocation service from `props.geolocation`, `props.placesService`, or `useMapGeolocation`.
   *
   * Разрешает сервис геолокации из `props.geolocation`, `props.placesService` или `useMapGeolocation`.
   * @returns geolocation instance or undefined / экземпляр геолокации или undefined
   */
  protected resolveGeolocation(): MapGeolocationContract | undefined {
    if (this.props.geolocation) {
      return this.props.geolocation
    }

    if (this.props.placesService) {
      return new MapGeolocation(this.props.placesService)
    }

    try {
      return useMapGeolocation({
        provider: this.props.provider,
        countryCode: this.props.providerCountryCode,
        rules: this.props.rules,
        withPlacesService: true
      })
    } catch (error) {
      ErrorCenter.on({
        group: 'maps',
        code: 'addressGeolocationResolve',
        details: error
      })

      const fallbackService = this.service().resolveService()
      return fallbackService ? new MapGeolocation(fallbackService) : undefined
    }
  }
}
