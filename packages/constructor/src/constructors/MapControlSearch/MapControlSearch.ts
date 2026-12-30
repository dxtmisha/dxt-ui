import { ref, type Ref, watch } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  DesignLogicAbstract,
  type DesignName,
  isDomRuntime,
  isFilled,
  isFunction,
  isNumber,
  isString
} from '@dxtmisha/functional'
import type {
  MapCoordinates,
  MapPlaceData,
  MapProviderName,
  MapZoom,
  PlaceSuggestion,
  PlaceType
} from '@dxtmisha/maps'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { FieldElementInclude } from '../../classes/Field/FieldElementInclude'
import { MapContextInclude } from '../../classes/Map/MapContextInclude'
import { ModelInclude } from '../../classes/ModelInclude'
import { TextInclude } from '../../classes/TextInclude'
import {
  type InputPlaceErrorEvent,
  InputPlaceInclude,
  type InputPlaceSelectEvent,
  type InputPlaceValue
} from '../InputPlace'

import type { AriaList } from '../../types/ariaTypes'
import type { MapControlSearchSlotData } from './basicTypes'
import type { MapControlSearchPropsBasic } from './props'
import type {
  MapControlSearchComponents,
  MapControlSearchEmits,
  MapControlSearchExpose,
  MapControlSearchSlots
} from './types'

/** Default marker identifier for search result pin / Идентификатор маркера результата поиска по умолчанию */
const DEFAULT_MARKER_ID = '__map-control-search-result__'

/** Fallback numeric zoom when placeType is not mapped / Запасной числовой масштаб при отсутствии placeType в карте */
const DEFAULT_ZOOM_FALLBACK = 15

/** Default target zoom levels by semantic place type when `zoom` prop is omitted / Масштаб по умолчанию в зависимости от типа места */
const DEFAULT_ZOOM_BY_PLACE_TYPE: Readonly<Record<PlaceType, number>> = {
  country: 5,
  region: 8,
  city: 12,
  district: 13,
  street: 15,
  address: 16,
  pointOfInterest: 16
}

/**
 * MapControlSearch dependency constructors type.
 *
 * Тип конструкторов зависимостей MapControlSearch.
 */
export type MapControlSearchConstructors = {
  /** Shared map context resolver constructor / Конструктор резолвера контекста карты */
  context: typeof MapContextInclude
  /** Coordinates v-model synchronization constructor / Конструктор синхронизации v-model:coordinates */
  coordinatesModel: typeof ModelInclude<MapCoordinates | undefined>
  /** Embedded InputPlace adapter constructor / Конструктор встроенного поля поиска мест InputPlace */
  inputPlace: typeof InputPlaceInclude
  /** Place v-model synchronization constructor / Конструктор синхронизации v-model:place */
  placeModel: typeof ModelInclude<MapPlaceData | undefined>
  /** Localized text resolver constructor / Конструктор локализованных текстов */
  text: typeof TextInclude
  /** Value v-model synchronization constructor / Конструктор синхронизации v-model / v-model:value */
  valueModel: typeof ModelInclude<InputPlaceValue>
}

/**
 * Logic orchestrator for the modular map place search control (`MapControlSearch`).
 * Wraps `InputPlace` and connects automatically to ancestor `Map` via `MapContext`:
 * inherits provider, country code, disabled state, and map center bias, flies the map
 * to selected places, and manages an optional search result marker with automatic cleanup.
 *
 * Оркестратор логики модульного контрола поиска мест на карте (`MapControlSearch`).
 * Оборачивает `InputPlace` и автоматически подключается к родительской карте `Map` через `MapContext`:
 * наследует провайдера, код страны, состояние отключения и центр карты для приоритета подсказок,
 * перелетает к найденному месту и управляет опциональным маркером результата с автоочисткой.
 */
export class MapControlSearch extends DesignLogicAbstract<
  HTMLDivElement,
  MapControlSearchComponents,
  MapControlSearchEmits,
  MapControlSearchSlots,
  MapControlSearchPropsBasic,
  MapControlSearchConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<MapControlSearchConstructors> = {
    context: {
      item: MapContextInclude,
      parameters: () => [
        () => ({
          disabled: this.props.disabled,
          provider: this.props.provider,
          providerCountryCode: this.props.providerCountryCode
        })
      ]
    },
    coordinatesModel: {
      item: ModelInclude<MapCoordinates | undefined>,
      parameters: () => [
        'coordinates',
        this.emits
      ]
    },
    inputPlace: {
      item: InputPlaceInclude,
      canCreate: () => Boolean(this.components?.is('inputPlace')),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => this.getInputPlaceBinds()
      ]
    },
    placeModel: {
      item: ModelInclude<MapPlaceData | undefined>,
      parameters: () => [
        'place',
        this.emits
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [
        this.props
      ]
    },
    valueModel: {
      item: ModelInclude<InputPlaceValue>,
      parameters: () => [
        'value',
        this.emits
      ]
    }
  }

  /** Re-entrancy guard preventing duplicate emits when `clear()` invokes embedded `InputPlace.clear()` / Флаг защиты от дублирования событий при вызове `InputPlace.clear()` из `clear()` */
  protected isClearing: boolean = false

  /**
   * Constructor for MapControlSearch.
   *
   * Конструктор для MapControlSearch.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components registered child components / зарегистрированные дочерние компоненты
   * @param slots component slots / слоты компонента
   * @param emits event emitter / эмиттер событий
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<MapControlSearchPropsBasic>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<MapControlSearchComponents, MapControlSearchPropsBasic>,
    slots?: MapControlSearchSlots,
    emits?: ConstrEmit<MapControlSearchEmits>,
    constructors?: Partial<MapControlSearchConstructors>
  ) {
    super(props, element, naming, components, slots, emits, constructors)

    this.i('context')
    this.currentValue.value = props.modelValue ?? props.value
    this.currentPlace.value = props.modelPlace ?? props.place
    this.currentCoordinates.value = props.modelCoordinates ?? props.coordinates ?? this.currentPlace.value?.coordinates

    watch(
      () => this.props.modelValue ?? this.props.value,
      (nextValue) => {
        if (nextValue !== this.currentValue.value) {
          this.currentValue.value = nextValue
        }
      }
    )

    watch(
      () => this.props.modelPlace ?? this.props.place,
      (nextPlace) => {
        if (nextPlace !== this.currentPlace.value) {
          this.currentPlace.value = nextPlace

          if (
            this.props.modelCoordinates === undefined
            && this.props.coordinates === undefined
          ) {
            this.currentCoordinates.value = nextPlace?.coordinates
          }
        }
      }
    )

    watch(
      () => this.props.modelCoordinates ?? this.props.coordinates,
      (nextCoordinates) => {
        if (nextCoordinates !== this.currentCoordinates.value) {
          this.currentCoordinates.value = nextCoordinates
        }
      }
    )

    watch(
      () => this.props.showMarker,
      (showMarker) => {
        if (showMarker === false) {
          this.i('context').unregisterMarker()
        }
      }
    )
  }

  /** Last selected coordinates / Последние найденные координаты */
  readonly currentCoordinates = ref<MapCoordinates | undefined>(undefined)

  /** Last selected place snapshot / Последний снимок найденного места */
  readonly currentPlace = ref<MapPlaceData | undefined>(undefined)

  /** Internal search value ref synchronized with props / Внутреннее значение поиска */
  readonly currentValue = ref<InputPlaceValue>(undefined)

  /**
   * ARIA attributes for the map search landmark container.
   *
   * ARIA-атрибуты для контейнера поиска на карте.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('search'),
      ...AriaStaticInclude.label(this.getPlaceholder()),
      ...AriaStaticInclude.disabled(this.isDisabled())
    }
  }

  /**
   * Root element bindings.
   *
   * Привязки корневого элемента.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  /**
   * Public exposed imperative API.
   *
   * Публичный экспортируемый императивный API.
   * @returns exposed API / экспортируемый API
   */
  get expose(): MapControlSearchExpose {
    return {
      clear: this.clear,
      focus: this.focus,
      blur: this.blur,
      search: this.search,
      getCoordinates: () => this.currentCoordinates.value,
      getPlace: () => this.currentPlace.value
    }
  }

  /**
   * Slot data object forwarded to custom `#default` slot.
   *
   * Объект данных, передаваемый в пользовательский слот `#default`.
   * @returns slot data / данные слота
   */
  get slotData(): MapControlSearchSlotData {
    return {
      value: this.currentValue.value,
      place: this.currentPlace.value,
      coordinates: this.currentCoordinates.value,
      disabled: this.isDisabled(),
      clear: this.clear
    }
  }

  /**
   * Checks whether control is disabled.
   *
   * Проверяет, отключён ли контрол.
   * @returns true if disabled / true, если отключён
   */
  isDisabled(): boolean {
    return this.i('context').isDisabled()
  }

  /**
   * Builds extra bindings passed to the embedded `InputPlace` component.
   *
   * Формирует дополнительные привязки для встроенного компонента `InputPlace`.
   * @returns InputPlace bindings / привязки для InputPlace
   */
  getInputPlaceBinds(): ConstrBind {
    const provider = this.getProvider()
    const providerCountryCode = this.getProviderCountryCode()
    const near = this.getNear()
    const placeholder = this.getPlaceholder()
    const hasCustomLabel = Boolean(this.props.inputPlaceAttrs?.label)

    return {
      'type': 'search',
      'value': this.currentValue.value,
      'placeholder': placeholder,
      'icon': this.props.iconSearch,
      'placeType': this.props.placeType ?? 'address',
      'strict': this.props.strict ?? false,
      'disabled': this.isDisabled(),
      'cancel': this.props.clearable !== false ? 'auto' : 'none',
      ...(placeholder && !hasCustomLabel
        ? {
            ...AriaStaticInclude.label(placeholder),
            inputAttrs: AriaStaticInclude.label(placeholder)
          }
        : {}),
      ...(this.currentPlace.value !== undefined ? { place: this.currentPlace.value } : {}),
      ...(this.currentCoordinates.value !== undefined ? { coordinates: this.currentCoordinates.value } : {}),
      ...(this.props.placesService ? { placesService: this.props.placesService } : {}),
      ...(provider ? { provider } : {}),
      ...(providerCountryCode ? { providerCountryCode } : {}),
      ...(this.props.rules ? { rules: this.props.rules } : {}),
      ...(isFilled(this.props.country) ? { country: this.props.country } : {}),
      ...(isFilled(this.props.countryCode) ? { countryCode: this.props.countryCode } : {}),
      ...(isFilled(this.props.region) ? { region: this.props.region } : {}),
      ...(isFilled(this.props.city) ? { city: this.props.city } : {}),
      ...(this.props.queryPrefix !== undefined ? { queryPrefix: this.props.queryPrefix } : {}),
      ...(isFilled(this.props.language) ? { language: this.props.language } : {}),
      ...(near ? { near } : {}),
      ...(this.props.radius !== undefined ? { radius: this.props.radius } : {}),
      ...(this.props.bounds ? { bounds: this.props.bounds } : {}),
      ...(this.props.limit !== undefined ? { limit: this.props.limit } : {}),
      ...(this.props.minQuery !== undefined ? { minQuery: this.props.minQuery } : {}),
      ...(this.props.delay !== undefined ? { delay: this.props.delay } : {}),
      'onUpdate:value': this.onValueUpdate,
      'onUpdate:place': this.onPlaceUpdate,
      'onUpdate:coordinates': this.onCoordinatesUpdate,
      'onSelect': this.onSelect,
      'onError': this.onError
    }
  }

  /**
   * Builds HTML and ARIA bindings for the native `<input type="search">` fallback.
   *
   * Формирует HTML- и ARIA-привязки для резервного нативного `<input type="search">`.
   * @returns native input bindings / привязки нативного поля ввода
   */
  getNativeInputBinds(): ConstrBind {
    const currentValue = this.currentValue.value
    const placeholder = this.getPlaceholder()
    const stringValue = isString(currentValue)
      ? currentValue
      : (
          currentValue?.formattedAddress
          ?? currentValue?.name
          ?? this.currentPlace.value?.formattedAddress
          ?? this.currentPlace.value?.name
          ?? ''
        )

    return {
      key: 'nativeSearchInput',
      type: 'search',
      value: stringValue,
      placeholder,
      disabled: this.isDisabled(),
      ...AriaStaticInclude.label(placeholder),
      onInput: this.onNativeInput,
      onCompositionend: this.onNativeCompositionend
    }
  }

  /**
   * Returns bias coordinates (explicit `near` prop or current center of parent Map).
   *
   * Возвращает опорные координаты для подсказок (проп `near` или текущий центр карты).
   * @returns coordinates or undefined / координаты или undefined
   */
  getNear(): MapCoordinates | undefined {
    return this.props.near ?? this.i('context').getCenter()
  }

  /**
   * Returns resolved search placeholder text.
   *
   * Возвращает текст плейсхолдера поля поиска.
   * @returns placeholder string / строка плейсхолдера
   */
  getPlaceholder(): string {
    return this.props.placeholder ?? this.i('text').mapSearch ?? ''
  }

  /**
   * Returns resolved map provider name (explicit prop or inherited from parent Map).
   *
   * Возвращает имя провайдера карт (из пропа или родительского Map).
   * @returns provider name or undefined / имя провайдера или undefined
   */
  getProvider(): MapProviderName | undefined {
    return this.i('context').getProvider()
  }

  /**
   * Returns resolved provider country code (explicit prop or inherited from parent Map).
   *
   * Возвращает код страны провайдера (из пропа или родительского Map).
   * @returns country code or undefined / код страны или undefined
   */
  getProviderCountryCode(): string | undefined {
    return this.i('context').getProviderCountryCode()
  }

  /**
   * Resolves the zoom level to apply when flying the map to a selected place.
   *
   * Определяет целевой масштаб при перелёте карты к выбранному месту.
   * @param event selected place event / событие выбора места
   * @returns target map zoom / целевой масштаб карты
   */
  getTargetZoom(event: InputPlaceSelectEvent): MapZoom {
    if (
      isString(this.props.zoom)
      || (isNumber(this.props.zoom) && Number.isFinite(this.props.zoom))
    ) {
      return this.props.zoom
    }

    return DEFAULT_ZOOM_BY_PLACE_TYPE[event.placeType] ?? DEFAULT_ZOOM_FALLBACK
  }

  /**
   * Clears the search input, resets state, removes any search marker, and emits clear/update events.
   *
   * Очищает поле поиска, сбрасывает состояние, удаляет маркер результата и эмитирует события очистки.
   */
  readonly clear = (): void => {
    this.currentValue.value = ''
    this.currentPlace.value = undefined
    this.currentCoordinates.value = undefined
    this.i('context').unregisterMarker()

    this.isClearing = true

    try {
      this.callInstance('inputPlace', item => item.getElement()?.clear?.())
    } finally {
      this.isClearing = false
    }

    this.emitValue('')
    this.i('placeModel').emit(undefined)
    this.i('coordinatesModel').emit(undefined)
    this.emits?.('clear')
  }

  /**
   * Focuses the underlying search input via `InputPlaceExpose.toFocus()` or native DOM fallback.
   *
   * Устанавливает фокус на поле поиска через `InputPlaceExpose.toFocus()` или нативный DOM-фолбэк.
   */
  readonly focus = (): void => {
    const inputPlace = this.callInstance('inputPlace', item => item.getElement())

    if (inputPlace && isFunction(inputPlace.toFocus)) {
      inputPlace.toFocus()
      return
    }

    FieldElementInclude.focusElement(inputPlace ?? this.element.value)
  }

  /**
   * Removes focus from the underlying search input.
   *
   * Снимает фокус с поля поиска.
   */
  readonly blur = (): void => {
    if (!isDomRuntime()) {
      return
    }

    const inputPlace = this.callInstance('inputPlace', item => item.getElement())
    const inputElement = FieldElementInclude.resolveElement(inputPlace)

    if (inputElement && isFunction(inputElement.blur)) {
      inputElement.blur()
      return
    }

    const activeElement = document.activeElement

    if (
      this.element.value
      && activeElement instanceof HTMLElement
      && this.element.value.contains(activeElement)
    ) {
      activeElement.blur()
    }
  }

  /**
   * Handles coordinates updates from embedded InputPlace.
   *
   * Обрабатывает обновление координат из InputPlace.
   * @param coordinates updated coordinates / обновлённые координаты
   */
  readonly onCoordinatesUpdate = (coordinates: MapCoordinates | undefined): void => {
    if (this.isClearing) {
      return
    }

    this.currentCoordinates.value = coordinates
    this.i('coordinatesModel').emit(coordinates)
  }

  /**
   * Forwards places service errors emitted by embedded InputPlace.
   *
   * Пробрасывает ошибки сервиса поиска мест из InputPlace.
   * @param event error event payload / данные события ошибки
   */
  readonly onError = (event: InputPlaceErrorEvent): void => {
    this.emits?.('error', event)
  }

  /**
   * Handles IME composition completion on the native fallback search input.
   *
   * Обрабатывает завершение IME-композиции на резервном нативном поле поиска.
   * @param event composition DOM event / DOM-событие завершения композиции
   */
  readonly onNativeCompositionend = (event: CompositionEvent): void => {
    if (this.isDisabled()) {
      return
    }

    const target = event.target as HTMLInputElement | null
    this.onValueUpdate(target?.value ?? '')
  }

  /**
   * Handles input events on the native fallback search input while guarding active IME composition.
   *
   * Обрабатывает ввод на резервном нативном поле поиска с защитой активной IME-композиции.
   * @param event input DOM event / DOM-событие ввода
   */
  readonly onNativeInput = (event: Event): void => {
    if (
      this.isDisabled()
      || (event as InputEvent).isComposing
    ) {
      return
    }

    const target = event.target as HTMLInputElement | null
    this.onValueUpdate(target?.value ?? '')
  }

  /**
   * Handles place snapshot updates from embedded InputPlace.
   *
   * Обрабатывает обновление снимка данных места из InputPlace.
   * @param place updated place data / обновлённые данные места
   */
  readonly onPlaceUpdate = (place: MapPlaceData | undefined): void => {
    if (this.isClearing) {
      return
    }

    this.currentPlace.value = place
    this.i('placeModel').emit(place)
  }

  /**
   * Handles selection of a place suggestion: updates state, moves parent map,
   * places/updates the optional search marker, and emits `select`.
   *
   * Обрабатывает выбор подсказки места: обновляет состояние, перемещает карту,
   * ставит/обновляет опциональный маркер поиска и эмитирует `select`.
   * @param event selected place event / событие выбора места
   */
  readonly onSelect = (event: InputPlaceSelectEvent): void => {
    if (this.isDisabled()) {
      return
    }

    const coordinates = event.coordinates ?? event.data.coordinates
    const hasValidCoordinates = Boolean(
      coordinates
      && Number.isFinite(coordinates.latitude)
      && Number.isFinite(coordinates.longitude)
    )
    const context = this.i('context')

    this.currentValue.value = event.value
    this.currentPlace.value = event.data
    this.currentCoordinates.value = hasValidCoordinates ? coordinates : undefined

    if (hasValidCoordinates && coordinates) {
      if (this.props.moveMap !== false) {
        context.flyTo(coordinates, this.getTargetZoom(event))
      }

      if (this.props.showMarker !== false) {
        const markerId = isFilled(this.props.markerId)
          ? this.props.markerId
          : DEFAULT_MARKER_ID

        context.registerMarker(markerId, {
          id: markerId,
          coordinates,
          title: event.data.name || event.value,
          description: event.data.formattedAddress || undefined
        })
      }
    } else {
      context.unregisterMarker()
    }

    this.emits?.('select', event)
  }

  /**
   * Handles value changes emitted by embedded InputPlace.
   *
   * Обрабатывает изменение значения из встроенного InputPlace.
   * @param nextValue updated input value / обновлённое значение
   */
  readonly onValueUpdate = (nextValue: InputPlaceValue): void => {
    if (this.isClearing) {
      return
    }

    const hadValue = isString(this.currentValue.value)
      ? this.currentValue.value.trim().length > 0
      : Boolean(this.currentValue.value)
    const isCleared = nextValue === undefined
      || (isString(nextValue) && nextValue.trim().length === 0)

    this.currentValue.value = nextValue
    this.emitValue(nextValue)

    if (isCleared && hadValue) {
      const hadPlace = this.currentPlace.value !== undefined
      const hadCoordinates = this.currentCoordinates.value !== undefined

      this.currentPlace.value = undefined
      this.currentCoordinates.value = undefined
      this.i('context').unregisterMarker()

      if (hadPlace) {
        this.i('placeModel').emit(undefined)
      }

      if (hadCoordinates) {
        this.i('coordinatesModel').emit(undefined)
      }

      this.emits?.('clear')
    }
  }

  /**
   * Triggers an immediate autocomplete query on the underlying InputPlace.
   *
   * Немедленно запускает поиск подсказок во встроенном InputPlace.
   * @param query optional query string / необязательная строка запроса
   * @returns resolved suggestions / найденные подсказки
   */
  readonly search = async (query?: string): Promise<PlaceSuggestion[]> => {
    const exposed = this.callInstance('inputPlace', item => item.getElement())

    if (!exposed || !isFunction(exposed.search)) {
      return []
    }

    return exposed.search(query)
  }

  /**
   * Emits both `update:value` and `update:modelValue`.
   *
   * Эмитирует одновременно `update:value` и `update:modelValue`.
   * @param value updated search value / обновлённое значение
   */
  protected emitValue(value: InputPlaceValue): void {
    this.i('valueModel').emit(value)
  }
}
