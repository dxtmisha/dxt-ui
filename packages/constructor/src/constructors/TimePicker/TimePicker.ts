import { computed, type Ref } from 'vue'
import {
  type ConstrClassObject,
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { ModelValueInclude } from '../../classes/ModelValueInclude'
import { TextInclude } from '../../classes/TextInclude'
import { ActionsInclude } from '../Actions'
import { BarsInclude } from '../Bars'
import { ClockDialInclude } from '../ClockDial'
import { ClockPeriodInclude } from '../ClockPeriod'
import { TimePickerDisplay } from './TimePickerDisplay'
import { TimePickerLimits } from './TimePickerLimits'
import { TimePickerState } from './TimePickerState'

import type { TimePickerProps } from './props'
import type {
  TimePickerComponents,
  TimePickerEmits,
  TimePickerSlots
} from './types'

/** TimePicker dependency constructors type / Тип конструкторов зависимостей TimePicker */
export type TimePickerConstructors = {
  /** Actions include constructor / Конструктор включения Actions */
  actions: typeof ActionsInclude
  /** Bars include constructor / Конструктор включения Bars */
  bars: typeof BarsInclude
  /** ClockDial include constructor / Конструктор включения ClockDial */
  clockDial: typeof ClockDialInclude
  /** ClockPeriod include constructor / Конструктор включения ClockPeriod */
  clockPeriod: typeof ClockPeriodInclude
  /** Display data constructor / Конструктор данных отображения */
  display: typeof TimePickerDisplay
  /** Restrictions helper constructor / Конструктор ограничений */
  limits: typeof TimePickerLimits
  /** Model value synchronizer constructor / Конструктор синхронизации значения модели */
  model: typeof ModelValueInclude<string>
  /** Draft state constructor / Конструктор состояния выбора */
  state: typeof TimePickerState
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * Orchestrator class for TimePicker composing the unit boxes, the period switch,
 * the clock dial, keyboard input, an optional bar and confirmation actions.
 *
 * Класс-оркестратор TimePicker, объединяющий ячейки времени, переключатель периода,
 * циферблат, ввод с клавиатуры, опциональную верхнюю панель и кнопки подтверждения.
 */
export class TimePicker extends DesignLogicAbstract<
  HTMLDivElement,
  TimePickerComponents,
  TimePickerEmits,
  TimePickerSlots,
  TimePickerProps,
  TimePickerConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<TimePickerConstructors> = {
    actions: {
      item: ActionsInclude,
      canCreate: () => this.props.showActions !== false,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          list: [
            {
              label: this.i('text').cancel,
              value: 'cancel',
              index: 'cancel',
              disabled: this.props.disabled,
              onClick: () => this.i('state').cancel()
            },
            {
              label: this.i('text').ok,
              value: 'confirm',
              index: 'confirm',
              disabled: Boolean(this.props.disabled || this.props.readonly || !this.i('state').isValid()),
              onClick: () => this.i('state').confirm()
            }
          ]
        }),
        undefined,
        this.emits
      ]
    },
    bars: {
      item: BarsInclude,
      canCreate: () => BarsInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        undefined,
        undefined,
        this.emits
      ]
    },
    clockDial: {
      item: ClockDialInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    clockPeriod: {
      item: ClockPeriodInclude,
      canCreate: () => !this.i('display').is24(),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    display: {
      item: TimePickerDisplay,
      parameters: () => [
        this.props,
        () => this.i('limits'),
        () => this.i('state'),
        () => this.i('text')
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
        computed(() => this.props.modelValue ?? this.props.value),
        () => this.props.readonly
      ]
    },
    state: {
      item: TimePickerState,
      parameters: () => [
        this.props,
        () => this.i('limits'),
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
   * Constructor for TimePicker.
   *
   * Конструктор для TimePicker.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<TimePickerProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<TimePickerComponents, TimePickerProps>,
    slots?: TimePickerSlots,
    emits?: ConstrEmit<TimePickerEmits>,
    constructors?: Partial<TimePickerConstructors>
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
   * Dynamic modifier classes including inputMode (`_class: false` in properties.json).
   *
   * Динамические классы-модификаторы, включая inputMode (`_class: false` в properties.json).
   * @returns class object / объект классов
   */
  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('inputMode')]: this.i('state').mode === 'input'
    }
  }

  /**
   * Applies a value of the clock dial.
   *
   * Применяет значение циферблата.
   * @param value dial value / значение циферблата
   */
  readonly onDialInput = (value: number): void => {
    this.i('state').setDialValue(value, this.i('display').is24())
  }

  /**
   * Moves to the next unit after a completed dial selection, or confirms with autoConfirm.
   *
   * После завершённого выбора на циферблате переходит к следующей единице или подтверждает при autoConfirm.
   */
  readonly onDialPick = (): void => {
    const state = this.i('state')

    if (!state.nextView() && this.props.autoConfirm) {
      state.confirm()
    }
  }
}
