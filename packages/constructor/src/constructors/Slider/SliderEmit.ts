// ai-none

import type { ConstrEmit } from '@dxtmisha/functional'

import type { ModelValueInclude } from '../../classes/ModelValueInclude'

import type { SliderThumbMax } from './SliderThumbMax'
import type { SliderThumbMin } from './SliderThumbMin'
import type { SliderValue } from './SliderValue'

import type { SliderEventDetail, SliderValueType } from './basicTypes'
import type { SliderEmits } from './types'
import type { SliderProps } from './props'

/**
 * Dispatches slider input and change events in detailed and lightweight forms.
 * The detailed event includes mark positions and metadata, while the lightweight event carries the model value.
 *
 * Отправляет подробные и упрощённые события ввода и изменения слайдера.
 * Подробное событие содержит позиции и данные меток, а упрощённое передаёт значение модели.
 */
export class SliderEmit {
  /**
   * Initializes the event dispatcher with lazy access to the slider state.
   *
   * Настраивает отправку событий с отложенным доступом к состоянию слайдера.
   * @param props input properties / входящие свойства
   * @param maxElement getter returning max thumb handle manager / функция, возвращающая менеджер максимального ползунка
   * @param minElement getter returning min thumb handle manager / функция, возвращающая менеджер минимального ползунка
   * @param model getter returning model value helper / функция, возвращающая помощник значения модели
   * @param value getter returning the source of current mark positions / функция, возвращающая источник текущих позиций меток
   * @param emits optional event dispatcher / необязательная функция отправки событий
   */
  constructor(
    protected readonly props: Readonly<SliderProps>,
    protected readonly maxElement: () => SliderThumbMax,
    protected readonly minElement: () => SliderThumbMin,
    protected readonly model: () => ModelValueInclude<SliderValueType>,
    protected readonly value: () => SliderValue,
    protected readonly emits?: ConstrEmit<SliderEmits>
  ) {
  }

  /**
   * Sends the detailed event first and then its lightweight counterpart when the model has a value.
   *
   * При наличии значения модели сначала отправляет подробное событие, затем упрощённое.
   * @param eventName input for live updates or change for commits / input для текущих изменений или change для подтверждения
   */
  emit(eventName: 'input' | 'change'): void {
    const value = this.model().get()

    if (value !== undefined) {
      const detail = this.getDetail()

      if (eventName === 'input') {
        this.emits?.('input', detail)
        this.emits?.('inputLite', value)
      } else if (eventName === 'change') {
        this.emits?.('change', detail)
        this.emits?.('changeLite', value)
      }
    }
  }

  /**
   * Builds detail object payload for events.
   *
   * Формирует объект деталей для событий.
   * @returns event detail object / объект деталей события
   */
  protected getDetail(): SliderEventDetail {
    if (this.props.multiple) {
      return this.getDetailMultiple()
    }

    return this.getDetailSingle()
  }

  /**
   * Builds detail object payload for multiple range mode.
   *
   * Формирует объект деталей для режима диапазона.
   * @returns event detail object for range / объект деталей для диапазона
   */
  protected getDetailMultiple(): SliderEventDetail {
    const minItem = this.minElement().getItem()
    const maxItem = this.maxElement().getItem()
    const valueItem = this.value()

    return {
      mark: [
        valueItem.min,
        valueItem.max
      ],
      item: [
        minItem,
        maxItem
      ],
      value: [
        minItem.value,
        maxItem.value
      ]
    }
  }

  /**
   * Builds detail object payload for single thumb mode.
   *
   * Формирует объект деталей для одиночного режима.
   * @returns event detail object for single mode / объект деталей для одиночного режима
   */
  protected getDetailSingle(): SliderEventDetail {
    const maxItem = this.maxElement().getItem()

    return {
      mark: this.value().max,
      item: maxItem,
      value: maxItem.value
    }
  }
}
