import { ref, watch } from 'vue'
import { DesignLifecycleDelayAbstract } from '@dxtmisha/functional'

import type { FieldEventInclude } from '../../classes/Field/FieldEventInclude'
import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'

import type { InputSearchProps } from './props'

/**
 * Class for managing search input queries, debouncing, and search lifecycle.
 * Coordinates debounce timers, minimum query length checks, draft text preservation during re-renders,
 * immediate flushing on Enter or change events, and automatic cleanup on unmount.
 *
 * Класс для управления поисковыми запросами ввода, задержкой debounce и жизненным циклом поиска.
 * Координирует таймеры debounce, проверку минимальной длины запроса, сохранение черновика текста при перерендерах,
 * немедленный сброс по нажатию Enter или событию change, а также автоматическую очистку при размонтировании.
 */
export class InputSearchQuery extends DesignLifecycleDelayAbstract {
  /** Search debounce loading status / Статус ожидания задержки поиска */
  readonly loading = ref<boolean>(false)

  /** Pending debounced input text preserving DOM input during re-renders / Незафиксированный текст поиска во время задержки debounce */
  readonly draft = ref<string | undefined>()

  /** Cached input event / Кэшированное событие ввода */
  protected eventItem?: InputEvent | Event = undefined

  /** Cached input data / Кэшированные данные ввода */
  protected data?: Record<string, unknown> = undefined

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param event object getter for working with field events / геттер объекта для работы с событиями поля
   * @param value optional object getter for watching external value updates / опциональный геттер значения для отслеживания внешних обновлений
   */
  constructor(
    protected readonly props: Readonly<InputSearchProps>,
    protected readonly event: () => FieldEventInclude,
    protected readonly value?: () => FieldValueInclude<string>
  ) {
    super()
  }

  /**
   * Triggering the change event after losing focus or committing value.
   *
   * Вызов события изменения после потери фокуса или подтверждения значения.
   * @param event event object / объект события
   */
  readonly onChange = (event?: InputEvent | Event): void => {
    if (this.hasTimeout()) {
      this.emitInput()
    }

    this.event().onChange(event)
  }

  /**
   * Triggering the event to delete all values and reset search.
   *
   * Вызов события для удаления всех значений и сброса поиска.
   * @param event event object / объект события
   */
  readonly onClear = (event?: MouseEvent): void => {
    this.stopTimer()
    this.event().onClear(event)
  }

  /**
   * Input event handler for typing in search field with debouncing.
   *
   * Обработчик события ввода текста в поле поиска с задержкой debounce.
   * @param event event object / объект события
   * @param data object with custom data / объект с пользовательскими данными
   */
  readonly onInput = (
    event: InputEvent | Event,
    data?: Record<string, unknown>
  ): void => {
    this.stopTimer()

    if (!this.event().isEnabled()) {
      return
    }

    const value = this.getValue(event, data)
    const min = this.getMinQuery()

    if (
      value.length === 0
      || value.length >= min
    ) {
      const delay = this.getDelay()

      if (delay > 0) {
        this.eventItem = event
        this.data = data
        this.draft.value = value
        this.loading.value = true
        this.startTimeout(this.emitInput, delay)
      } else {
        this.event().onInput(event, data)
      }
    } else {
      this.draft.value = value
    }
  }

  /**
   * Keydown event handler for immediate search on Enter key.
   *
   * Обработчик события нажатия клавиш для немедленного поиска по нажатию Enter.
   * @param event keyboard event object / объект события клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (event.isComposing) {
      return
    }

    if (
      event.key === 'Enter'
      && this.hasTimeout()
    ) {
      this.emitInput()
    }
  }

  /**
   * Registers watcher to cancel pending debounce and clear stale draft on external value updates.
   *
   * Регистрирует наблюдатель для отмены отложенного debounce и сброса черновика при внешних обновлениях значения.
   */
  override readonly onMounted = (): void => {
    this.stopWatch()

    if (this.value) {
      this.registerWatch(
        watch(() => this.value?.()?.item.value, () => {
          this.stopTimer()
        })
      )
    }
  }

  /**
   * Cleans up active timers when the component unmounts.
   *
   * Очищает активные таймеры при размонтировании компонента.
   */
  override readonly onUnmounted = (): void => {
    this.stopTimer()
  }

  /**
   * Stops the active search delay timer and clears cached event data.
   *
   * Остановка активного таймера задержки поиска и очистка кэшированных данных события.
   */
  stopTimer(): void {
    if (
      this.hasTimeout()
      || this.loading.value
      || this.draft.value !== undefined
      || this.eventItem !== undefined
      || this.data !== undefined
    ) {
      this.stopTimeout()
      this.loading.value = false
      this.draft.value = undefined
      this.eventItem = undefined
      this.data = undefined
    }
  }

  /**
   * Returns the search input debounce delay.
   *
   * Возвращает задержку debounce для ввода поиска.
   * @returns debounce delay in milliseconds / задержка debounce в миллисекундах
   */
  protected getDelay(): number {
    const delay = Number(this.props.delay ?? 0)

    return Number.isFinite(delay) && delay > 0 ? delay : 0
  }

  /**
   * Returns the minimum query length to trigger search.
   *
   * Возвращает минимальную длину запроса для запуска поиска.
   * @returns minimum query length / минимальная длина запроса
   */
  protected getMinQuery(): number {
    const minQuery = Number(this.props.minQuery ?? 0)

    return Number.isFinite(minQuery) && minQuery > 0 ? minQuery : 0
  }

  /**
   * Returns the input value from event or data object.
   *
   * Возвращает значение ввода из объекта события или данных.
   * @param event event object / объект события
   * @param data object with custom data / объект с пользовательскими данными
   * @returns extracted string value / извлеченное строковое значение
   */
  protected getValue(
    event?: InputEvent | Event,
    data?: Record<string, unknown>
  ): string {
    return String(data?.value ?? (event?.target as HTMLInputElement | null)?.value ?? '')
  }

  /**
   * Emits the pending input event and clears cached data.
   *
   * Вызывает отложенное событие ввода и очищает кэшированные данные.
   */
  protected readonly emitInput = (): void => {
    if (this.eventItem) {
      const event = this.eventItem
      const data = this.data

      this.stopTimer()
      this.event().onInput(event, data)
    }
  }
}
