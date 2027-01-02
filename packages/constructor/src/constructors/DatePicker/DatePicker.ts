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
import { ActionsInclude, type ActionsPropsInclude } from '../Actions'
import { BarsInclude } from '../Bars'
import type { CalendarValue } from '../Calendar'
import { CalendarMultipleInclude } from '../CalendarMultiple'
import { CalendarSelectInclude } from '../CalendarSelect'
import { MotionAxisInclude } from '../MotionAxis'
import { DatePickerDisplay } from './DatePickerDisplay'
import { DatePickerState } from './DatePickerState'

import type { DatePickerProps } from './props'
import type {
  DatePickerComponents,
  DatePickerEmits,
  DatePickerSlots
} from './types'

/** DatePicker dependency constructors type / Тип конструкторов зависимостей DatePicker */
export type DatePickerConstructors = {
  /** Actions include constructor / Конструктор включения Actions */
  actions: typeof ActionsInclude
  /** Bars include constructor / Конструктор включения Bars */
  bars: typeof BarsInclude
  /** CalendarMultiple include constructor / Конструктор включения CalendarMultiple */
  calendarMultiple: typeof CalendarMultipleInclude
  /** CalendarSelect include constructor / Конструктор включения CalendarSelect */
  calendarSelect: typeof CalendarSelectInclude
  /** Header display formatter constructor / Конструктор форматирования заголовка */
  display: typeof DatePickerDisplay
  /** Model value synchronizer constructor / Конструктор синхронизации значения модели */
  model: typeof ModelValueInclude<CalendarValue>
  /** MotionAxis include constructor / Конструктор включения MotionAxis */
  motionAxis: typeof MotionAxisInclude
  /** Draft/committed state helper constructor / Конструктор состояния выбора */
  state: typeof DatePickerState
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * Orchestrator class for DatePicker composing summary header, calendar/range view,
 * manual date inputs, optional bars, and confirmation actions.
 *
 * Класс-оркестратор DatePicker, объединяющий заголовок, календарь/диапазон,
 * поля ручного ввода, опциональную верхнюю панель и кнопки подтверждения.
 */
export class DatePicker extends DesignLogicAbstract<
  HTMLDivElement,
  DatePickerComponents,
  DatePickerEmits,
  DatePickerSlots,
  DatePickerProps,
  DatePickerConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию */
  protected override readonly constructorItems: ConstrItems<DatePickerConstructors> = {
    actions: {
      item: ActionsInclude,
      canCreate: () => this.props.showActions !== false,
      parameters: () => [
        () => this.getActionsProps(),
        this.naming,
        this.components,
        () => {
          const list = [
            {
              label: this.i('text').cancel,
              value: 'cancel',
              index: 'cancel',
              disabled: this.props.disabled,
              onClick: () => this.i('state').cancel()
            },
            {
              label: this.props.range ? this.i('text').save : this.i('text').ok,
              value: 'confirm',
              index: 'confirm',
              disabled: Boolean(this.props.disabled || this.props.readonly || !this.i('state').isValid.value),
              onClick: () => this.i('state').confirm()
            }
          ]

          return { list: this.props.isSkeleton ? ActionsInclude.toSkeletonList(list) : list }
        },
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
    calendarMultiple: {
      item: CalendarMultipleInclude,
      canCreate: () => Boolean(this.props.range),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    calendarSelect: {
      item: CalendarSelectInclude,
      canCreate: () => !this.props.range,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    display: {
      item: DatePickerDisplay,
      parameters: () => [
        this.props,
        () => this.i('state'),
        () => this.i('text')
      ]
    },
    model: {
      item: ModelValueInclude<CalendarValue>,
      parameters: () => [
        'value',
        this.emits,
        undefined,
        computed(() => this.props.modelValue ?? this.props.value),
        () => this.props.readonly
      ]
    },
    motionAxis: {
      item: MotionAxisInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          axis: 'z'
        }),
        undefined,
        undefined,
        () => this.i('state').mode
      ]
    },
    state: {
      item: DatePickerState,
      parameters: () => [
        this.props,
        () => this.i('model'),
        this.emits
      ]
    },
    text: TextInclude.getConstrItem(this.props)
  }

  /**
   * Constructor for DatePicker.
   *
   * Конструктор для DatePicker.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<DatePickerProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<DatePickerComponents, DatePickerProps>,
    slots?: DatePickerSlots,
    emits?: ConstrEmit<DatePickerEmits>,
    constructors?: Partial<DatePickerConstructors>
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
   * Returns the button props, with skeleton buttons in the loading state.
   *
   * Возвращает свойства кнопок, в состоянии загрузки — с кнопками-скелетонами.
   * @returns actions inclusion properties / свойства подключения действий
   */
  protected getActionsProps(): ActionsPropsInclude {
    return this.props.isSkeleton
      ? ActionsInclude.getSkeletonProps(this.props)
      : this.props
  }
}
