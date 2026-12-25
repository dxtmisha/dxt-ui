// ai-none

import type { EnabledInclude } from '../../classes/EnabledInclude'

import type { SliderElement } from './SliderElement'
import type { SliderEmit } from './SliderEmit'
import type { SliderFocus } from './SliderFocus'
import type { SliderMarks } from './SliderMarks'
import type { SliderValue } from './SliderValue'

/**
 * Moves the active slider thumb from keyboard steps or pointer coordinates.
 * Step navigation emits input and change events, while pointer movement emits input events.
 *
 * Перемещает активный ползунок шагами с клавиатуры или по координатам указателя.
 * При пошаговом перемещении отправляет события input и change, а при движении указателя — input.
 */
export class SliderGo {
  /**
   * Initializes navigation with lazy access to slider state, geometry, and events.
   *
   * Настраивает навигацию с отложенным доступом к состоянию, геометрии и событиям слайдера.
   * @param emitsItem getter returning the slider event dispatcher / функция, возвращающая диспетчер событий слайдера
   * @param enabled getter returning enabled state manager / функция, возвращающая менеджер активности
   * @param focus getter returning handle focus manager / функция, возвращающая менеджер фокуса ползунков
   * @param marks getter returning marks calculation manager / функция, возвращающая менеджер вычисления меток
   * @param sliderElement getter returning element layout manager / функция, возвращающая менеджер верстки и координат
   * @param value getter returning slider value bounds manager / функция, возвращающая менеджер значений слайдера
   */
  constructor(
    protected readonly emitsItem: () => SliderEmit,
    protected readonly enabled: () => EnabledInclude,
    protected readonly focus: () => SliderFocus,
    protected readonly marks: () => SliderMarks,
    protected readonly sliderElement: () => SliderElement,
    protected readonly value: () => SliderValue
  ) { }

  /**
   * Updates the active thumb when the slider is enabled and its track can be measured; emits input on a new value.
   *
   * Обновляет активный ползунок, когда слайдер активен и доступна дорожка; при новом значении отправляет input.
   * @param coordinate pointer client coordinate along the track axis / координата указателя в области просмотра вдоль оси дорожки
   */
  updateFromCoordinate(coordinate: number): void {
    if (!this.enabled().isEnabled) {
      return
    }

    const sliderElement = this.sliderElement()
    const sliderRectangle = sliderElement.rectangle

    if (sliderRectangle) {
      const percentage = sliderElement.getMovePercent(coordinate, sliderRectangle)
      const markValue = this.marks().toMark(percentage)

      if (this.value().set(markValue, this.focus().get())) {
        this.emitsItem().emit('input')
      }
    }
  }

  /**
   * Moves the active thumb one step down or to the preceding mark when snapping is enabled.
   *
   * Перемещает активный ползунок на шаг вниз или на предыдущую метку при включённой привязке.
   */
  decrease(): void {
    this.go(false)
  }

  /**
   * Moves the active thumb one step up or to the next mark when snapping is enabled.
   *
   * Перемещает активный ползунок на шаг вверх или на следующую метку при включённой привязке.
   */
  increase(): void {
    this.go(true)
  }

  /**
   * Navigates active thumb value by direction.
   *
   * Изменяет значение активного ползунка в указанном направлении.
   * @param isIncrease true to move to a higher value, false to move to a lower value / true для увеличения значения, false для уменьшения
   */
  protected go(isIncrease: boolean): void {
    if (this.enabled().isEnabled) {
      const focus = this.focus()
      const valueItem = this.value()
      const emitsItem = this.emitsItem()
      const currentActiveValue = focus.isMin() ? valueItem.min : valueItem.max
      const targetValue = this.marks().getMarkNeighbor(currentActiveValue, isIncrease)

      if (valueItem.set(targetValue, focus.get())) {
        emitsItem.emit('input')
        emitsItem.emit('change')
      }
    }
  }
}
