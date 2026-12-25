// ai-none

import { type ConstrBind, getKey } from '@dxtmisha/functional'

import type { EnabledInclude } from '../../classes/EnabledInclude'

import type { SliderDragEvent } from './SliderDragEvent'
import type { SliderElement } from './SliderElement'
import type { SliderEmit } from './SliderEmit'
import type { SliderFocus } from './SliderFocus'
import type { SliderGo } from './SliderGo'
import type { SliderMarksData } from './SliderMarksData'
import type { SliderThumbMax } from './SliderThumbMax'
import type { SliderThumbMin } from './SliderThumbMin'
import type { SliderTouch } from './SliderTouch'
import type { SliderValue } from './SliderValue'

import { SliderFocusType } from './basicTypes'
import type { SliderProps } from './props'

/** Page step fraction of the total value range (10%) / Доля шага страницы от общего диапазона значений (10%) */
const PAGE_STEP_FRACTION = 0.1

/**
 * Class for handling slider events and keyboard interaction.
 *
 * Класс для обработки событий и клавиатурной навигации слайдера.
 */
export class SliderEvent {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param props input data / входные данные
   * @param dragEvent getter returning drag event manager / функция, возвращающая менеджер событий перетаскивания
   * @param emitsItem getter returning event emission manager / функция, возвращающая менеджер эмита событий
   * @param enabled getter returning enabled state manager / функция, возвращающая менеджер активности
   * @param focus getter returning handle focus manager / функция, возвращающая менеджер фокуса ползунков
   * @param go getter returning navigation step manager / функция, возвращающая менеджер навигации и шагов
   * @param marksData getter returning marks calculation data manager / функция, возвращающая менеджер данных вычисления меток
   * @param maxElement getter returning max thumb handle manager / функция, возвращающая менеджер максимального ползунка
   * @param minElement getter returning min thumb handle manager / функция, возвращающая менеджер минимального ползунка
   * @param sliderElement getter returning element layout manager / функция, возвращающая менеджер верстки и координат
   * @param touch getter returning touch gesture manager / функция, возвращающая менеджер жеста касания
   * @param value getter returning slider value bounds manager / функция, возвращающая менеджер значений слайдера
   */
  constructor(
    protected readonly props: Readonly<SliderProps>,
    protected readonly dragEvent: () => SliderDragEvent,
    protected readonly emitsItem: () => SliderEmit,
    protected readonly enabled: () => EnabledInclude,
    protected readonly focus: () => SliderFocus,
    protected readonly go: () => SliderGo,
    protected readonly marksData: () => SliderMarksData,
    protected readonly maxElement: () => SliderThumbMax,
    protected readonly minElement: () => SliderThumbMin,
    protected readonly sliderElement: () => SliderElement,
    protected readonly touch: () => SliderTouch,
    protected readonly value: () => SliderValue
  ) { }

  /**
   * Returns object containing event handlers for minimum thumb handle element.
   *
   * Возвращает объект с обработчиками событий для элемента минимального ползунка.
   * @returns object with event handlers / объект с обработчиками событий
   */
  get eventsMin(): ConstrBind {
    return {
      onFocus: this.onFocusMin,
      onKeydown: this.onKeydown,
      onMousedown: this.onMousedownMin,
      onTouchstart: this.onMousedownMin
    }
  }

  /**
   * Returns object containing event handlers for maximum thumb handle element.
   *
   * Возвращает объект с обработчиками событий для элемента максимального ползунка.
   * @returns object with event handlers / объект с обработчиками событий
   */
  get eventsMax(): ConstrBind {
    return {
      onFocus: this.onFocusMax,
      onKeydown: this.onKeydown,
      onMousedown: this.onMousedownMax,
      onTouchstart: this.onMousedownMax
    }
  }

  /**
   * Focuses corresponding thumb element based on current focus type.
   * It follows a pointer press, so the keyboard focus ring is not requested.
   *
   * Фокусирует соответствующий элемент ползунка на основе текущего типа фокуса.
   * Вызывается после нажатия указателем, поэтому обводка клавиатурного фокуса не запрашивается.
   */
  focusElement(): void {
    const options: FocusOptions = { focusVisible: false }

    if (this.focus().isMin()) {
      this.minElement().focus(options)
    } else {
      this.maxElement().focus(options)
    }
  }

  /**
   * Handles focus event for minimum thumb handle.
   *
   * Обрабатывает событие фокуса для минимального ползунка.
   */
  readonly onFocusMin = (): void => {
    this.focus().set(SliderFocusType.min)
  }

  /**
   * Handles focus event for maximum thumb handle.
   *
   * Обрабатывает событие фокуса для максимального ползунка.
   */
  readonly onFocusMax = (): void => {
    this.focus().set(SliderFocusType.max)
  }

  /**
   * Handles keyboard navigation events on thumb handle buttons.
   *
   * Обрабатывает события клавиатурной навигации на кнопках ползунков.
   * @param event KeyboardEvent / событие клавиатуры
   */
  readonly onKeydown = (event: KeyboardEvent): void => {
    if (
      event.isComposing
      || event.altKey
      || event.ctrlKey
      || event.metaKey
      || !this.enabled().isEnabled
    ) {
      return
    }

    const key = getKey(event)
    const sliderElement = this.sliderElement()
    const isHorizontalRtl = !sliderElement.isVertical() && sliderElement.isRtl()

    switch (key) {
      case 'ArrowRight':
        event.preventDefault()
        if (isHorizontalRtl) {
          this.go().decrease()
        } else {
          this.go().increase()
        }
        break
      case 'ArrowLeft':
        event.preventDefault()
        if (isHorizontalRtl) {
          this.go().increase()
        } else {
          this.go().decrease()
        }
        break
      case 'ArrowUp':
        event.preventDefault()
        this.go().increase()
        break
      case 'ArrowDown':
        event.preventDefault()
        this.go().decrease()
        break
      case 'Home':
        event.preventDefault()
        this.set(this.marksData().minNumber)
        break
      case 'End':
        event.preventDefault()
        this.set(this.marksData().maxNumber)
        break
      case 'PageUp':
        event.preventDefault()
        if (this.marksData().isMagnet()) {
          this.go().increase()
        } else {
          this.page(true)
        }
        break
      case 'PageDown':
        event.preventDefault()
        if (this.marksData().isMagnet()) {
          this.go().decrease()
        } else {
          this.page(false)
        }
        break
    }
  }

  /**
   * Handles pointer start interaction (mousedown / touchstart); a touch acts once its direction is known.
   *
   * Обрабатывает начало взаимодействия (mousedown / touchstart); касание действует, когда ясно его направление.
   * @param event MouseEvent or TouchEvent / событие мыши или касания
   * @param forcedFocus optional explicit handle target / опциональная явная цель ползунка
   */
  readonly onMousedown = (
    event: MouseEvent | TouchEvent,
    forcedFocus?: SliderFocusType
  ): void => {
    if (
      !this.enabled().isEnabled
      || ('button' in event && event.button !== 0)
    ) {
      return
    }

    event.stopPropagation()

    if ('touches' in event) {
      this.touch().wait(event, coordinate => this.press(coordinate, forcedFocus))
      return
    }

    if (event.cancelable !== false) {
      event.preventDefault()
    }

    this.press(this.dragEvent().getCoordinates(event), forcedFocus)
  }

  /**
   * Handles pointer start interaction for minimum thumb handle.
   *
   * Обрабатывает начало взаимодействия указателем для минимального ползунка.
   * @param event MouseEvent or TouchEvent / событие мыши или касания
   */
  readonly onMousedownMin = (event: MouseEvent | TouchEvent): void => {
    this.onMousedown(event, SliderFocusType.min)
  }

  /**
   * Handles pointer start interaction for maximum thumb handle.
   *
   * Обрабатывает начало взаимодействия указателем для максимального ползунка.
   * @param event MouseEvent or TouchEvent / событие мыши или касания
   */
  readonly onMousedownMax = (event: MouseEvent | TouchEvent): void => {
    this.onMousedown(event, SliderFocusType.max)
  }

  /**
   * Sets value for active focused thumb and emits input and change events.
   *
   * Устанавливает значение для активного ползунка и вызывает события ввода и изменения.
   * @param value target numeric value / целевое числовое значение
   */
  protected set(value: number): void {
    const emitsItem = this.emitsItem()

    if (this.value().set(value, this.focus().get())) {
      emitsItem.emit('input')
      emitsItem.emit('change')
    }
  }

  /**
   * Navigates active thumb value by page step in direction.
   *
   * Изменяет значение активного ползунка на страницу (крупный шаг) в указанном направлении.
   * @param isIncrease direction flag / флаг направления
   */
  protected page(isIncrease: boolean): void {
    const marksData = this.marksData()
    const range = marksData.maxNumber - marksData.minNumber
    const step = marksData.stepNumber
    const pageStep = Math.max(step, Math.round((range * PAGE_STEP_FRACTION) / step) * step)
    const currentValue = this.focus().isMin() ? this.value().min : this.value().max
    const targetValue = marksData.roundValue(
      isIncrease ? currentValue + pageStep : currentValue - pageStep
    )

    this.set(targetValue)
  }

  /**
   * Presses the slider at a coordinate: focuses the thumb, moves it there and starts dragging.
   *
   * Нажимает на слайдер в координате: фокусирует ползунок, переносит его туда и начинает перетаскивание.
   * @param coordinate pointer coordinate along the track / координата указателя вдоль дорожки
   * @param forcedFocus optional explicit handle target / опциональная явная цель ползунка
   */
  protected press(coordinate: number, forcedFocus?: SliderFocusType): void {
    const previousValue = this.value().get()

    this.focus().set(forcedFocus ?? this.sliderElement().getTypeByCoordinate(coordinate))
    this.focusElement()
    this.go().updateFromCoordinate(coordinate)
    this.dragEvent().start(previousValue)
  }
}
