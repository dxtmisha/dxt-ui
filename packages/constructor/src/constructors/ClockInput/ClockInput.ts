import { computed, type Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName,
  isString
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { ModelValueInclude } from '../../classes/ModelValueInclude'
import { TextInclude } from '../../classes/TextInclude'
import { ClockPeriodInclude } from '../ClockPeriod'
import { TimePickerLimits } from '../TimePicker/TimePickerLimits'
import { TimePickerValue } from '../TimePicker/TimePickerValue'
import { ClockInputDisplay } from './ClockInputDisplay'
import { ClockInputEvent } from './ClockInputEvent'
import { ClockInputState } from './ClockInputState'

import type { AriaList } from '../../types/ariaTypes'
import type { ClockInputSegment } from './basicTypes'
import type { ClockInputProps } from './props'
import type {
  ClockInputComponents,
  ClockInputEmits,
  ClockInputSlots
} from './types'

/** ClockInput dependency constructors type / Тип конструкторов зависимостей ClockInput */
export type ClockInputConstructors = {
  /** ClockPeriod include constructor / Конструктор включения ClockPeriod */
  clockPeriod: typeof ClockPeriodInclude
  /** Display data constructor / Конструктор данных отображения */
  display: typeof ClockInputDisplay
  /** Typing and keyboard events constructor / Конструктор событий набора и клавиатуры */
  event: typeof ClockInputEvent
  /** Restrictions helper constructor / Конструктор ограничений */
  limits: typeof TimePickerLimits
  /** Model value synchronizer constructor / Конструктор синхронизации значения модели */
  model: typeof ModelValueInclude<string>
  /** Units state constructor / Конструктор состояния единиц */
  state: typeof ClockInputState
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * Orchestrator class for ClockInput: the time units shown as text fields or as buttons.
 *
 * Класс-оркестратор ClockInput: единицы времени в виде текстовых полей или кнопок.
 */
export class ClockInput extends DesignLogicAbstract<
  HTMLDivElement,
  ClockInputComponents,
  ClockInputEmits,
  ClockInputSlots,
  ClockInputProps,
  ClockInputConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ClockInputConstructors> = {
    clockPeriod: {
      item: ClockPeriodInclude,
      canCreate: () => this.i('display').isPeriodVisible(),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    display: {
      item: ClockInputDisplay,
      parameters: () => [
        this.props,
        () => this.i('limits'),
        () => this.i('state'),
        () => this.i('text')
      ]
    },
    event: {
      item: ClockInputEvent,
      parameters: () => [
        this.element,
        () => this.i('display'),
        () => this.i('limits'),
        () => this.i('state'),
        this.emits
      ]
    },
    limits: {
      item: TimePickerLimits,
      parameters: () => [this.props]
    },
    model: {
      item: ModelValueInclude<string>,
      parameters: () => [
        'value',
        this.emits,
        undefined,
        computed(() => this.toModel()),
        () => this.props.readonly
      ]
    },
    state: {
      item: ClockInputState,
      parameters: () => [
        this.props,
        () => this.i('model'),
        this.emits
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }

  /**
   * Constructor for ClockInput.
   *
   * Конструктор для ClockInput.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<ClockInputProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<ClockInputComponents, ClockInputProps>,
    slots?: ClockInputSlots,
    emits?: ConstrEmit<ClockInputEmits>,
    constructors?: Partial<ClockInputConstructors>
  ) {
    super(
      props,
      element,
      naming,
      components,
      slots,
      emits,
      constructors
    )
  }

  /**
   * ARIA attributes of the group of units.
   *
   * ARIA-атрибуты группы единиц.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('group'),
      'aria-label': this.i('display').label
    }
  }

  /**
   * ARIA attributes of a decorative element: the separator and the caption.
   *
   * ARIA-атрибуты декоративного элемента: разделителя и подписи.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get ariaDecoration(): AriaList {
    return AriaStaticInclude.hidden()
  }

  /**
   * ARIA attributes of the button of a unit.
   *
   * ARIA-атрибуты кнопки единицы.
   * @param segment unit data / данные единицы
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  getAriaButton(segment: ClockInputSegment): AriaList {
    return {
      ...AriaStaticInclude.pressed(segment.isSelected),
      ...AriaStaticInclude.label(`${segment.label}: ${segment.text}`)
    }
  }

  /**
   * ARIA attributes of the numeric field of a unit.
   *
   * ARIA-атрибуты числового поля единицы.
   * @param segment unit data / данные единицы
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  getAriaField(segment: ClockInputSegment): AriaList {
    return {
      ...AriaStaticInclude.role('spinbutton'),
      ...AriaStaticInclude.label(segment.label),
      ...AriaStaticInclude.valueMinMax(segment.value, segment.min, segment.max),
      'aria-invalid': AriaStaticInclude.isTrueOrFalse(this.i('display').isInvalid(segment.view))
    }
  }

  /**
   * Returns the canonical string of the external value.
   *
   * Возвращает каноническую строку внешнего значения.
   * @returns time string or undefined / строка времени или undefined
   */
  protected toModel(): string | undefined {
    const value = this.props.modelValue ?? this.props.value

    if (value === undefined || isString(value)) {
      return value
    }

    const { hour, minute = 0, second = 0 } = value

    return hour === undefined
      ? undefined
      : TimePickerValue.serialize({ hour, minute, second }, this.props.showSeconds)
  }
}
