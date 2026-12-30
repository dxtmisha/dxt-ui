import { ref, shallowRef, watch } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleAbstract,
  isString
} from '@dxtmisha/functional'
import type {
  MapCoordinates,
  MapPlaceData,
  PlaceAbstract,
  PlaceSuggestion
} from '@dxtmisha/maps'

import { ModelInclude } from '../../classes/ModelInclude'
import { InputPlaceService } from './InputPlaceService'

import type {
  InputPlaceSelectEvent,
  InputPlaceValue,
  InputPlaceValueMode
} from './basicTypes'
import type { InputPlacePropsBasic } from './props'
import type { InputPlaceEmits } from './types'

/**
 * State coordinator for InputPlace supporting dual v-model modes (`string` and `object`),
 * visible input display text, live PlaceAbstract model, serializable MapPlaceData,
 * and synchronized `v-model:place` / `v-model:coordinates` bindings.
 *
 * Координатор состояния InputPlace, поддерживающий два режима v-model (`string` и `object`),
 * отображаемый текст поля, живую модель PlaceAbstract, снимок MapPlaceData
 * и синхронизированные привязки `v-model:place` / `v-model:coordinates`.
 */
export class InputPlaceState extends DesignLifecycleAbstract {
  /** Visible text displayed inside the input control / Видимый текст внутри поля ввода */
  readonly displayText = ref<string>('')

  /** Currently selected live PlaceAbstract model / Текущая выбранная модель PlaceAbstract */
  readonly selectedPlace = shallowRef<PlaceAbstract<unknown> | undefined>()

  /** Currently selected serializable MapPlaceData snapshot / Текущий снимок данных MapPlaceData */
  readonly selectedData = ref<MapPlaceData | undefined>()

  /** Currently selected autocomplete suggestion / Текущая выбранная подсказка автодополнения */
  readonly selectedSuggestion = shallowRef<PlaceSuggestion | undefined>()

  /** Currently selected geographic coordinates / Текущие выбранные географические координаты */
  readonly selectedCoordinates = ref<MapCoordinates | undefined>()

  /** Model emitter for v-model:place / Эмиттер модели для v-model:place */
  protected readonly placeModel: ModelInclude<MapPlaceData | undefined>

  /** Model emitter for v-model:coordinates / Эмиттер модели для v-model:coordinates */
  protected readonly coordinatesModel: ModelInclude<MapCoordinates | undefined>

  /** Guard preventing echoed undefined prop updates from wiping active user-typed display text / Защита от сброса введённого пользователем текста при обратном обновлении пропа undefined */
  protected pendingUserTextSync: boolean = false

  /**
   * Constructor for InputPlaceState.
   *
   * Конструктор для InputPlaceState.
   * @param props component properties / свойства компонента
   * @param service place service adapter getter / геттер адаптера сервиса мест
   * @param emits component event emitter / эмиттер событий компонента
   */
  constructor(
    protected readonly props: Readonly<InputPlacePropsBasic>,
    protected readonly service: () => InputPlaceService,
    protected readonly emits?: ConstrEmit<InputPlaceEmits>
  ) {
    super()

    this.placeModel = new ModelInclude<MapPlaceData | undefined>('place', emits)
    this.coordinatesModel = new ModelInclude<MapCoordinates | undefined>('coordinates', emits)

    this.syncFromProps()
  }

  /**
   * Checks whether primary v-model operates in `'object'` mode.
   *
   * Проверяет, работает ли основной v-model в режиме `'object'`.
   * @returns true when valueMode is `'object'` / true, если valueMode равен `'object'`
   */
  isObjectMode(): boolean {
    return this.getValueMode() === 'object'
  }

  /**
   * Returns the model value formatted according to active `valueMode`.
   *
   * Возвращает значение модели в соответствии с активным `valueMode`.
   * @param textValue visible/specific string value / видимое/конкретное строковое значение
   * @param data optional place snapshot / необязательный снимок данных о месте
   * @returns formatted model value / отформатированное значение модели
   */
  getModelValue(
    textValue: string = this.displayText.value,
    data: MapPlaceData | undefined = this.selectedData.value
  ): InputPlaceValue {
    if (this.isObjectMode()) {
      return data
    }

    return textValue
  }

  /**
   * Returns active primary v-model mode.
   *
   * Возвращает активный режим основного v-model.
   * @returns 'string' or 'object' / 'string' или 'object'
   */
  getValueMode(): InputPlaceValueMode {
    return this.props.valueMode ?? 'string'
  }

  /**
   * Applies a selected place snapshot and optional live place model, updating display text,
   * named models (`place`, `coordinates`), and returning the full selection event payload.
   *
   * Применяет выбранный снимок места и необязательную модель места, обновляя видимый текст,
   * именованные модели (`place`, `coordinates`) и возвращая полные данные события выбора.
   * @param data serializable place snapshot / сериализуемый снимок данных места
   * @param place optional live place model / необязательная живая модель места
   * @param suggestion optional source suggestion / необязательная исходная подсказка
   * @returns selection event payload / данные события выбора
   */
  applySelectedPlace(
    data: MapPlaceData,
    place?: PlaceAbstract<unknown>,
    suggestion?: PlaceSuggestion
  ): InputPlaceSelectEvent {
    const placeType = this.service().getPlaceType()
    const extractedValue = this.service().extractValueFromData(data, placeType)

    this.pendingUserTextSync = false
    this.displayText.value = extractedValue
    this.selectedData.value = data
    this.selectedPlace.value = place
    this.selectedSuggestion.value = suggestion
    this.selectedCoordinates.value = data.coordinates

    this.placeModel.emit(data)
    this.coordinatesModel.emit(data.coordinates)

    return {
      value: extractedValue,
      data,
      place,
      suggestion,
      coordinates: data.coordinates,
      placeType
    }
  }

  /**
   * Applies user-typed text into visible display state and invalidates stale selected place
   * metadata if the text diverged from the previously selected label.
   *
   * Обновляет видимый текст при ручном вводе пользователя и сбрасывает устаревшие данные выбранного места,
   * если текст разошёлся с предыдущим выбранным значением.
   * @param textValue raw input string / строка ввода пользователя
   * @returns corresponding primary v-model value / соответствующее значение основного v-model
   */
  applyUserText(textValue: string): InputPlaceValue {
    this.displayText.value = textValue

    if (this.selectedData.value) {
      const currentExtracted = this.service().extractValueFromData(this.selectedData.value)

      if (textValue !== currentExtracted) {
        this.pendingUserTextSync = textValue.length > 0 && (
          this.isObjectMode()
          || this.props.place !== undefined
          || this.props.modelPlace !== undefined
        )
        this.selectedPlace.value = undefined
        this.selectedData.value = undefined
        this.selectedSuggestion.value = undefined
        this.selectedCoordinates.value = undefined
        this.placeModel.emit(undefined)
        this.coordinatesModel.emit(undefined)
      }
    }

    return this.getModelValue(textValue, this.selectedData.value)
  }

  /**
   * Resets visible text and all selected place/coordinate refs, emitting empty named models.
   *
   * Сбрасывает видимый текст и все ссылки выбранного места/координат, эмитируя пустые именованные модели.
   */
  clear(): void {
    this.pendingUserTextSync = false
    this.displayText.value = ''
    this.selectedPlace.value = undefined
    this.selectedData.value = undefined
    this.selectedSuggestion.value = undefined
    this.selectedCoordinates.value = undefined

    this.placeModel.emit(undefined)
    this.coordinatesModel.emit(undefined)
  }

  /**
   * Registers reactive watchers syncing external v-model props into internal state.
   *
   * Регистрирует реактивные наблюдатели синхронизации внешних пропсов v-model во внутреннее состояние.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()
    this.registerWatch(
      watch(
        [
          () => this.props.modelValue,
          () => this.props.value,
          () => this.props.modelPlace,
          () => this.props.place,
          () => this.props.modelCoordinates,
          () => this.props.coordinates
        ],
        () => {
          this.syncFromProps()
        }
      )
    )
  }

  /**
   * Releases model watcher resources on unmount.
   *
   * Освобождает ресурсы наблюдателей моделей при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.placeModel.destroy()
    this.coordinatesModel.destroy()
  }

  /**
   * Synchronizes internal display text, place snapshot, and coordinates from incoming props.
   *
   * Синхронизирует внутренний видимый текст, снимок места и координаты из входящих пропсов.
   */
  protected syncFromProps(): void {
    const incomingValue = this.props.value !== undefined ? this.props.value : this.props.modelValue
    const incomingPlace = this.props.place !== undefined ? this.props.place : this.props.modelPlace
    const incomingCoordinates = this.props.coordinates !== undefined
      ? this.props.coordinates
      : this.props.modelCoordinates

    if (InputPlaceService.isPlaceData(incomingValue)) {
      this.pendingUserTextSync = false

      if (incomingValue !== this.selectedData.value) {
        this.selectedPlace.value = undefined
        this.selectedSuggestion.value = undefined
      }

      this.selectedData.value = incomingValue
      this.displayText.value = this.service().extractValueFromData(incomingValue)
      this.selectedCoordinates.value = incomingCoordinates ?? incomingValue.coordinates
      return
    }

    if (incomingPlace && InputPlaceService.isPlaceData(incomingPlace)) {
      this.pendingUserTextSync = false

      if (incomingPlace !== this.selectedData.value) {
        this.selectedPlace.value = undefined
        this.selectedSuggestion.value = undefined
      }

      this.selectedData.value = incomingPlace
      this.selectedCoordinates.value = incomingCoordinates ?? incomingPlace.coordinates
      this.displayText.value = isString(incomingValue)
        ? incomingValue
        : this.service().extractValueFromData(incomingPlace)
      return
    }

    if (isString(incomingValue)) {
      this.pendingUserTextSync = false
      this.displayText.value = incomingValue

      if (this.selectedData.value) {
        const currentExtracted = this.service().extractValueFromData(this.selectedData.value)

        if (incomingValue !== currentExtracted) {
          this.selectedData.value = undefined
          this.selectedPlace.value = undefined
          this.selectedSuggestion.value = undefined
          this.selectedCoordinates.value = incomingCoordinates
          return
        }
      }

      if (incomingCoordinates !== undefined) {
        this.selectedCoordinates.value = incomingCoordinates
      }

      return
    }

    if (incomingValue === undefined) {
      if (this.pendingUserTextSync) {
        this.pendingUserTextSync = false
      } else {
        this.displayText.value = ''
      }

      this.selectedData.value = undefined
      this.selectedPlace.value = undefined
      this.selectedSuggestion.value = undefined
      this.selectedCoordinates.value = incomingCoordinates
    }
  }
}
