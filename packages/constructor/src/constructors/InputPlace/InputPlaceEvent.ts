import type { ConstrEmit } from '@dxtmisha/functional'

import type { FieldChangeInclude } from '../../classes/Field/FieldChangeInclude'
import { FieldEventInclude } from '../../classes/Field/FieldEventInclude'
import type { FieldFormInclude } from '../../classes/Field/FieldFormInclude'
import type { FieldValidationInclude } from '../../classes/Field/FieldValidationInclude'
import type { FieldValueInclude } from '../../classes/Field/FieldValueInclude'
import type { FieldAllProps, FieldBasicEmits, FieldValidationItem } from '../../types/fieldTypes'
import type { InputPlaceQuery } from './InputPlaceQuery'
import type { InputPlaceService } from './InputPlaceService'
import type { InputPlaceState } from './InputPlaceState'

import type { InputPlaceDetail, InputPlaceValue } from './basicTypes'

/**
 * Specialized field event controller for InputPlace.
 * Enriches Field `input` / `change` event payloads with resolved place metadata (`place`, `data`,
 * `coordinates`, `placeType`, `serverQuery`) and exposes the visible display text as `valueInput`.
 *
 * Специализированный контроллер событий поля для InputPlace.
 * Дополняет события `input` / `change` поля метаданными места (`place`, `data`, `coordinates`,
 * `placeType`, `serverQuery`) и передаёт видимый текст ввода в `valueInput`.
 */
export class InputPlaceEvent extends FieldEventInclude {
  /**
   * Constructor for InputPlaceEvent.
   *
   * Конструктор для InputPlaceEvent.
   * @param props field properties / свойства поля
   * @param change field change tracker getter / геттер отслеживания изменений
   * @param query autocomplete query manager getter / геттер менеджера запросов автодополнения
   * @param service places service adapter getter / геттер адаптера сервиса мест
   * @param state place state coordinator getter / геттер координатора состояния места
   * @param value field value controller getter / геттер контроллера значения поля
   * @param validation optional field validation controller getter / необязательный геттер контроллера валидации
   * @param emits event emitter / эмиттер событий
   * @param form optional form controller getter / необязательный геттер контроллера формы
   */
  constructor(
    props: Readonly<FieldAllProps>,
    change: () => FieldChangeInclude,
    protected readonly query: () => InputPlaceQuery,
    protected readonly service: () => InputPlaceService,
    protected readonly state: () => InputPlaceState,
    value: () => FieldValueInclude<InputPlaceValue>,
    validation?: () => FieldValidationInclude | undefined,
    emits?: ConstrEmit<FieldBasicEmits>,
    form?: () => FieldFormInclude | undefined
  ) {
    super(
      props,
      change,
      value,
      validation,
      emits,
      form
    )
  }

  /**
   * Delegates field clear actions to the query manager so pending timers, suggestions,
   * and selected place metadata are reset consistently.
   *
   * Делегирует очистку поля менеджеру запросов для согласованного сброса таймеров,
   * подсказок и данных выбранного места.
   * @param event optional pointer or keyboard event / необязательное событие мыши или клавиатуры
   */
  override readonly onClear = (event?: MouseEvent | KeyboardEvent): void => {
    this.query().onClear(event)
  }

  /**
   * Returns enriched event data containing model value, visible text input, and place detail metadata.
   *
   * Возвращает расширенные данные события со значением модели, видимым текстом ввода и метаданными места.
   * @returns enriched field validation item / расширенные данные поля
   */
  protected override getData(): FieldValidationItem {
    const value = this.value()
    const state = this.state()
    const detail: InputPlaceDetail = {
      ...(this.props.detail ?? {}),
      place: state.selectedPlace.value,
      data: state.selectedData.value,
      suggestion: state.selectedSuggestion.value,
      coordinates: state.selectedCoordinates.value,
      placeType: this.service().getPlaceType(),
      serverQuery: this.query().serverQuery.value
    }

    return {
      value: value.itemByFull.value,
      valueInput: state.displayText.value,
      detail
    }
  }
}
