import { ref, shallowRef } from 'vue'
import {
  type ConstrEmit,
  DesignLifecycleDelayAbstract,
  ErrorCenter,
  isObjectNotArray,
  isString
} from '@dxtmisha/functional'
import type {
  MapPlaceData,
  PlaceAbstract,
  PlaceSuggestion
} from '@dxtmisha/maps'

import type { FieldEventInclude } from '../../classes/Field/FieldEventInclude'
import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import type { EventClickValue } from '../../types/eventClickTypes'
import type { MenuInclude } from '../Menu'
import type { InputPlaceService } from './InputPlaceService'
import type { InputPlaceState } from './InputPlaceState'

import type { InputPlaceSelectEvent, InputPlaceValue } from './basicTypes'
import type { InputPlacePropsBasic } from './props'
import type { InputPlaceEmits } from './types'

/**
 * Autocomplete query, debounce, and selection lifecycle manager for InputPlace.
 * Composes hidden server prefixes, enforces latest-request-wins ordering, coordinates dropdown
 * open/close state, fetches place details on selection, and emits both specific value and place objects.
 *
 * Менеджер запросов автодополнения, задержки debounce и выбора для InputPlace.
 * Формирует скрытые префиксы запросов, гарантирует порядок «последний запрос побеждает»,
 * управляет открытием/закрытием выпадающего списка, загружает полные данные о месте при выборе
 * и эмитирует как конкретное значение, так и объекты данных места.
 */
export class InputPlaceQuery extends DesignLifecycleDelayAbstract {
  /** Whether an autocomplete search request is currently running / Выполняется ли сейчас запрос автодополнения */
  readonly loading = ref<boolean>(false)

  /** Whether place details loading is currently running / Выполняется ли сейчас загрузка деталей выбранного места */
  readonly selecting = ref<boolean>(false)

  /** Latest autocomplete suggestions returned by places service / Последние подсказки автодополнения от сервиса мест */
  readonly suggestions = shallowRef<PlaceSuggestion[]>([])

  /** Whether at least one search completed for the current non-empty query / Завершён ли хотя бы один поиск по текущему запросу */
  readonly hasSearched = ref<boolean>(false)

  /** Latest server query string sent including hidden prefix / Последний отправленный серверный запрос со скрытым префиксом */
  readonly serverQuery = ref<string>('')

  /** Monotonic sequence counter enforcing latest-request-wins on autocomplete / Монотонный счётчик для защиты от устаревших ответов автодополнения */
  protected requestSequence: number = 0

  /** Monotonic sequence counter enforcing latest-selection-wins on details fetch / Монотонный счётчик для защиты от устаревших ответов загрузки деталей */
  protected selectionSequence: number = 0

  /** Guard indicating the component has unmounted / Флаг размонтирования компонента */
  protected isDisposed: boolean = false

  /** Guard indicating an active IME composition session (Vietnamese Telex/VNI, CJK) / Флаг активной IME-композиции (вьетнамский Telex/VNI, CJK) */
  protected isComposing: boolean = false

  /**
   * Constructor for InputPlaceQuery.
   *
   * Конструктор для InputPlaceQuery.
   * @param props component properties / свойства компонента
   * @param event field event controller getter / геттер контроллера событий поля
   * @param menu menu include adapter getter / геттер адаптера меню
   * @param service place service adapter getter / геттер сервисного адаптера
   * @param state place state coordinator getter / геттер координатора состояния
   * @param value field value controller getter / геттер контроллера значения поля
   * @param emits component event emitter / эмиттер событий компонента
   */
  constructor(
    protected readonly props: Readonly<InputPlacePropsBasic>,
    protected readonly event: () => FieldEventInclude,
    protected readonly menu: () => MenuInclude,
    protected readonly service: () => InputPlaceService,
    protected readonly state: () => InputPlaceState,
    protected readonly value: () => FieldValueInclude<InputPlaceValue>,
    protected readonly emits?: ConstrEmit<InputPlaceEmits>
  ) {
    super()
  }

  /**
   * Checks whether either autocomplete or details loading is currently in progress.
   *
   * Проверяет, выполняется ли сейчас запрос подсказок или деталей места.
   * @returns true if busy / true, если выполняется запрос
   */
  isBusy(): boolean {
    return this.loading.value || this.selecting.value
  }

  /**
   * Checks whether the dropdown menu is currently open.
   *
   * Проверяет, открыто ли выпадающее меню в данный момент.
   * @returns true if menu is open / true, если меню открыто
   */
  isMenuOpen(): boolean {
    return Boolean(this.menu()?.getElement()?.getOpen?.())
  }

  /**
   * Commits a resolved place model/data programmatically (used both after suggestion lookup and by subclasses such as InputAddress geolocation).
   *
   * Применяет разрешённые данные места программно (используется как после выбора подсказки, так и наследниками, например геолокацией в InputAddress).
   * @param data serializable place snapshot / сериализуемый снимок данных места
   * @param place optional live place model / необязательная живая модель места
   * @param suggestion optional source suggestion / необязательная исходная подсказка
   * @param domEvent optional triggering DOM event / необязательное DOM-событие
   * @returns emitted selection payload / отправленные данные выбора
   */
  commitPlace(
    data: MapPlaceData,
    place?: PlaceAbstract<unknown>,
    suggestion?: PlaceSuggestion,
    domEvent?: Event
  ): InputPlaceSelectEvent {
    this.cancelPending()

    const state = this.state()
    const selection = state.applySelectedPlace(data, place, suggestion)
    const modelValue = state.getModelValue(selection.value, selection.data)

    this.applyFieldValue(modelValue)
    this.event().onAndChange(domEvent)
    this.hasSearched.value = false
    this.emits?.('select', selection)
    this.closeMenu()

    return selection
  }

  /**
   * Handles input blur events.
   *
   * Обрабатывает потерю фокуса на поле ввода.
   * @param domEvent blur DOM event / DOM-событие потери фокуса
   */
  readonly onBlur = (domEvent: FocusEvent): void => {
    this.isComposing = false
    this.event().onBlur(domEvent)
  }

  /**
   * Handles native change events.
   *
   * Обрабатывает нативное событие change.
   * @param domEvent change DOM event / DOM-событие изменения
   */
  readonly onChange = (domEvent?: InputEvent | Event): void => {
    this.event().onChange(domEvent)
  }

  /**
   * Handles clear button action: cancels timers and in-flight requests, clears suggestions and place state.
   *
   * Обрабатывает очистку поля: отменяет таймеры и активные запросы, очищает подсказки и состояние места.
   * @param domEvent optional pointer or keyboard event / необязательное событие клика или клавиатуры
   */
  readonly onClear = (domEvent?: MouseEvent | KeyboardEvent): void => {
    if (!this.event().isEnabled()) {
      return
    }

    this.isComposing = false
    this.cancelPending()
    this.hasSearched.value = false
    this.serverQuery.value = ''
    this.suggestions.value = []
    this.closeMenu()
    this.state().clear()
    this.applyFieldValue(this.state().isObjectMode() ? undefined : '')
    this.event().onAndChange(domEvent)
  }

  /**
   * Handles IME composition completion: commits the finalized text and schedules autocomplete lookup.
   *
   * Обрабатывает завершение IME-композиции: применяет итоговый текст и запускает отложенный поиск.
   * @param domEvent composition end event / событие завершения IME-композиции
   */
  readonly onCompositionend = (domEvent: CompositionEvent): void => {
    this.isComposing = false

    if (!this.event().isEnabled()) {
      return
    }

    const inputElement = domEvent.target as HTMLInputElement | null
    this.processInput(inputElement?.value ?? '', domEvent)
  }

  /**
   * Handles IME composition start so intermediate diacritic keystrokes do not trigger premature queries or mutate input value.
   *
   * Обрабатывает начало IME-композиции, чтобы промежуточные символы не вызывали преждевременные запросы и не сбрасывали буфер ввода.
   */
  readonly onCompositionstart = (): void => {
    this.isComposing = true
    this.stopTimeout()
  }

  /**
   * Handles input focus events and optionally re-opens existing suggestions.
   *
   * Обрабатывает фокус на поле ввода и при необходимости повторно открывает список подсказок.
   * @param domEvent focus DOM event / DOM-событие фокуса
   */
  readonly onFocus = (domEvent: FocusEvent): void => {
    this.event().onFocus(domEvent)

    if (
      this.props.openOnFocus
      && this.event().isEnabled()
      && this.suggestions.value.length > 0
    ) {
      this.openMenu()
    }
  }

  /**
   * Handles native text input typing: updates visible display text, synchronizes v-model,
   * and schedules debounced autocomplete lookup when query meets `minQuery`.
   *
   * Обрабатывает ввод текста пользователем: обновляет видимый текст, синхронизирует v-model
   * и планирует отложенный запрос автодополнения при достижении `minQuery`.
   * @param domEvent input DOM event / DOM-событие ввода
   */
  readonly onInput = (domEvent: InputEvent | Event): void => {
    if (
      this.isComposing
      || (domEvent as InputEvent).isComposing
      || !this.event().isEnabled()
    ) {
      return
    }

    const inputElement = domEvent.target as HTMLInputElement | null
    this.processInput(inputElement?.value ?? '', domEvent)
  }

  /**
   * Handles keyboard navigation for the combobox input (ArrowDown, ArrowUp, Enter, Escape).
   *
   * Обрабатывает клавиатурную навигацию для поля combobox (ArrowDown, ArrowUp, Enter, Escape).
   * @param domEvent keyboard event / событие клавиатуры
   */
  readonly onKeydown = (domEvent: KeyboardEvent): void => {
    if (this.isComposing || domEvent.isComposing || !this.event().isEnabled()) {
      return
    }

    switch (domEvent.key) {
      case 'ArrowDown':
        if (this.suggestions.value.length > 0) {
          domEvent.preventDefault()

          if (!this.isMenuOpen()) {
            this.openMenu()
          }

          this.menu().getElement()?.next?.()
        }
        break
      case 'ArrowUp':
        if (this.suggestions.value.length > 0) {
          domEvent.preventDefault()

          if (!this.isMenuOpen()) {
            this.openMenu()
          }

          this.menu().getElement()?.previous?.()
        }
        break
      case 'Escape':
        if (this.isMenuOpen()) {
          domEvent.preventDefault()
          domEvent.stopPropagation()
          this.closeMenu()
        }
        break
      case 'Enter':
        if (this.hasTimeout()) {
          domEvent.preventDefault()
          domEvent.stopPropagation()
          void this.search(this.state().displayText.value)
        }
        break
    }
  }

  /**
   * Handles selection of a suggestion item from the Menu dropdown.
   *
   * Обрабатывает выбор подсказки из выпадающего списка Menu.
   * @param clickValue menu item click payload / данные клика по элементу меню
   */
  readonly onMenuSelect = async (clickValue: EventClickValue): Promise<void> => {
    if (!this.event().isEnabled()) {
      return
    }

    const suggestion = this.resolveSuggestionFromClick(clickValue)

    if (!suggestion) {
      return
    }

    this.stopTimeout()
    this.requestSequence += 1
    this.loading.value = false

    const service = this.service()
    const sequence = ++this.selectionSequence
    let resolvedPlace: PlaceAbstract<unknown> | undefined

    if (this.props.fetchDetails !== false) {
      const placesService = service.resolveService()

      if (placesService) {
        this.selecting.value = true

        try {
          resolvedPlace = await placesService.getPlaceById(
            suggestion.id,
            this.props.language ? { language: this.props.language } : undefined
          )
        } catch (error) {
          if (this.isDisposed || sequence !== this.selectionSequence) {
            return
          }

          ErrorCenter.on({
            group: 'maps',
            code: 'placesDetails',
            details: error
          })
          this.emits?.('error', {
            query: suggestion.title,
            serverQuery: this.serverQuery.value,
            error
          })
        } finally {
          if (sequence === this.selectionSequence) {
            this.selecting.value = false
          }
        }
      }
    }

    if (this.isDisposed || sequence !== this.selectionSequence) {
      return
    }

    const resolvedData = service.resolvePlaceData(resolvedPlace, suggestion) ?? service.createFallbackData(suggestion)
    this.commitPlace(resolvedData, resolvedPlace, suggestion)
  }

  /**
   * Marks the query controller active on mount.
   *
   * Отмечает контроллер запросов активным при монтировании.
   */
  override readonly onMounted = (): void => {
    this.isDisposed = false
  }

  /**
   * Cancels pending debounce timers and invalidates in-flight promises on unmount.
   *
   * Отменяет активные таймеры и делает недействительными незавершённые запросы при размонтировании.
   */
  override readonly onUnmounted = (): void => {
    this.isDisposed = true
    this.isComposing = false
    this.cancelPending()
  }

  /**
   * Executes an immediate autocomplete query against the connected places service
   * using hidden prefix composition and latest-request-wins sequencing.
   *
   * Выполняет немедленный запрос автодополнения к подключённому сервису мест
   * со скрытыми префиксами и защитой от устаревших ответов.
   * @param rawQuery optional visible query override (defaults to current display text) / необязательный видимый запрос
   * @returns resolved autocomplete suggestions / полученные подсказки автодополнения
   */
  async search(rawQuery: string = this.state().displayText.value): Promise<PlaceSuggestion[]> {
    this.stopTimeout()

    const visibleQuery = rawQuery.trim()

    if (!visibleQuery) {
      this.requestSequence += 1
      this.loading.value = false
      this.hasSearched.value = false
      this.serverQuery.value = ''
      this.suggestions.value = []
      this.closeMenu()
      return []
    }

    const service = this.service()
    const placesService = service.resolveService()

    if (!placesService) {
      this.requestSequence += 1
      this.loading.value = false
      this.hasSearched.value = false
      this.suggestions.value = []
      this.closeMenu()
      return []
    }

    const composedQuery = service.buildServerQuery(visibleQuery)
    const sequence = ++this.requestSequence

    this.serverQuery.value = composedQuery
    this.loading.value = true

    try {
      const results = await placesService.autocomplete(
        composedQuery,
        service.buildAutocompleteOptions()
      )

      if (this.isDisposed || sequence !== this.requestSequence) {
        return []
      }

      this.suggestions.value = results
      this.hasSearched.value = true
      this.loading.value = false
      this.emits?.('suggestions', results, composedQuery)

      if (results.length > 0 || this.props.textNotFound !== '') {
        this.openMenu()
      } else {
        this.closeMenu()
      }

      return results
    } catch (error) {
      if (this.isDisposed || sequence !== this.requestSequence) {
        return []
      }

      this.loading.value = false
      this.hasSearched.value = false
      this.suggestions.value = []
      this.closeMenu()
      ErrorCenter.on({
        group: 'maps',
        code: 'placesAutocomplete',
        details: error
      })
      this.emits?.('error', {
        query: visibleQuery,
        serverQuery: composedQuery,
        error
      })

      return []
    }
  }

  /**
   * Returns sanitized debounce delay in milliseconds.
   *
   * Возвращает корректную задержку debounce в миллисекундах.
   * @returns non-negative delay in milliseconds / неотрицательная задержка в миллисекундах
   */
  protected getDelay(): number {
    const delay = Number(this.props.delay ?? 300)

    return Number.isFinite(delay) && delay > 0 ? delay : 0
  }

  /**
   * Returns sanitized minimum character count before searching.
   *
   * Возвращает корректную минимальную длину запроса для запуска поиска.
   * @returns non-negative minimum query length / неотрицательная минимальная длина запроса
   */
  protected getMinQuery(): number {
    const minQuery = Number(this.props.minQuery ?? 2)

    return Number.isFinite(minQuery) && minQuery > 0 ? minQuery : 0
  }

  /**
   * Applies a model value into `FieldValueInclude`, delegating `undefined` to `clear()`
   * so `FieldValueInclude.isDifference(undefined)` does not fall back to `getOriginal()`.
   *
   * Применяет значение модели в `FieldValueInclude`, используя `clear()` для `undefined`,
   * чтобы `FieldValueInclude.isDifference(undefined)` не подставлял `getOriginal()`.
   * @param modelValue resolved primary model value / вычисленное значение основной модели
   */
  protected applyFieldValue(modelValue: InputPlaceValue): void {
    if (modelValue === undefined) {
      this.value().clear()
      return
    }

    this.value().set(modelValue)
  }

  /**
   * Cancels active debounce timer and invalidates in-flight search/details calls.
   *
   * Отменяет активный таймер debounce и аннулирует текущие асинхронные запросы.
   */
  protected cancelPending(): void {
    this.stopTimeout()
    this.requestSequence += 1
    this.selectionSequence += 1
    this.loading.value = false
    this.selecting.value = false
  }

  /**
   * Closes the suggestions dropdown menu.
   *
   * Закрывает выпадающее меню подсказок.
   */
  protected closeMenu(): void {
    this.menu()?.getElement()?.toClose?.()
  }

  /**
   * Opens the suggestions dropdown menu.
   *
   * Открывает выпадающее меню подсказок.
   */
  protected openMenu(): void {
    this.menu()?.getElement()?.toOpen?.()
  }

  /**
   * Applies committed user text, cancels stale details fetches, and schedules autocomplete lookup.
   *
   * Применяет введённый текст пользователя, отменяет устаревшие запросы деталей и планирует поиск подсказок.
   * @param textValue committed input text / введённый текст
   * @param domEvent triggering DOM event / исходное DOM-событие
   */
  protected processInput(
    textValue: string,
    domEvent: Event
  ): void {
    this.stopTimeout()
    this.selectionSequence += 1
    this.selecting.value = false

    const modelValue = this.state().applyUserText(textValue)

    this.applyFieldValue(modelValue)
    this.event().on(domEvent)

    const trimmed = textValue.trim()
    const minQuery = this.getMinQuery()

    if (trimmed.length === 0 || trimmed.length < minQuery) {
      this.requestSequence += 1
      this.loading.value = false
      this.hasSearched.value = false
      this.serverQuery.value = ''
      this.suggestions.value = []
      this.closeMenu()
      return
    }

    const delay = this.getDelay()

    if (delay > 0) {
      this.loading.value = true
      this.startTimeout(() => {
        void this.search(trimmed)
      }, delay)
    } else {
      void this.search(trimmed)
    }
  }

  /**
   * Resolves the original `PlaceSuggestion` from a Menu click event payload.
   *
   * Находит исходный объект `PlaceSuggestion` из данных клика по элементу Menu.
   * @param clickValue menu item click value / данные клика по элементу меню
   * @returns matching PlaceSuggestion or undefined / найденный PlaceSuggestion или undefined
   */
  protected resolveSuggestionFromClick(clickValue: EventClickValue): PlaceSuggestion | undefined {
    if (
      isObjectNotArray(clickValue.detail)
      && isObjectNotArray(clickValue.detail.suggestion)
    ) {
      return clickValue.detail.suggestion as PlaceSuggestion
    }

    const identifier = isString(clickValue.value) ? clickValue.value : undefined

    if (!identifier) {
      return undefined
    }

    return this.suggestions.value.find(item => item.id === identifier)
  }
}
