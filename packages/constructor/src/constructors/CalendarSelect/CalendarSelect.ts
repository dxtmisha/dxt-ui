import { computed, type Ref } from 'vue'
import {
  type ConstrEmit,
  type ConstrItems,
  type DesignComp,
  DesignLogicAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { ModelValueInclude } from '../../classes/ModelValueInclude'
import { TextInclude } from '../../classes/TextInclude'
import { CalendarInclude, type CalendarValue } from '../Calendar'
import { MotionAxisInclude } from '../MotionAxis'
import { ScrollbarInclude } from '../Scrollbar'
import { CalendarSelectPeriod } from './CalendarSelectPeriod'
import { CalendarSelectView } from './CalendarSelectView'

import type { CalendarSelectProps } from './props'
import type {
  CalendarSelectComponents,
  CalendarSelectEmits,
  CalendarSelectSlots
} from './types'

/** CalendarSelect dependency constructors type / Тип конструкторов зависимостей CalendarSelect */
export type CalendarSelectConstructors = {
  /** Calendar include constructor / Конструктор включения календаря */
  calendar: typeof CalendarInclude
  /** Model value synchronizer constructor / Конструктор синхронизации значения модели */
  model: typeof ModelValueInclude<CalendarValue>
  /** MotionAxis include constructor / Конструктор включения MotionAxis */
  motionAxis: typeof MotionAxisInclude
  /** Period grid generator constructor / Конструктор генератора сеток месяцев и лет */
  period: typeof CalendarSelectPeriod
  /** Scrollbar include constructor / Конструктор включения Scrollbar */
  scrollbar: typeof ScrollbarInclude
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
  /** View state helper constructor / Конструктор помощника состояния отображения */
  view: typeof CalendarSelectView
}

/**
 * Orchestrator class for CalendarSelect combining single-month Calendar, header controls,
 * and animated month/year drill-down grids.
 *
 * Класс-оркестратор для CalendarSelect, объединяющий одномесячный Calendar, элементы управления
 * заголовка и анимированные сетки выбора месяца и года.
 */
export class CalendarSelect extends DesignLogicAbstract<
  HTMLDivElement,
  CalendarSelectComponents,
  CalendarSelectEmits,
  CalendarSelectSlots,
  CalendarSelectProps,
  CalendarSelectConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию */
  protected override readonly constructorItems: ConstrItems<CalendarSelectConstructors> = {
    calendar: {
      item: CalendarInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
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
          axis: 'z',
          direction: this.i('view').transitionDirection.value
        }),
        undefined,
        undefined,
        () => this.i('view').activeViewMode.value
      ]
    },
    period: {
      item: CalendarSelectPeriod,
      parameters: () => [
        this.props,
        () => this.i('view'),
        this.isMounted
      ]
    },
    scrollbar: {
      item: ScrollbarInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    },
    view: {
      item: CalendarSelectView,
      parameters: () => [
        this.props,
        this.emits,
        this.isMounted
      ]
    }
  }

  /**
   * Constructor for CalendarSelect.
   *
   * Конструктор для CalendarSelect.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<CalendarSelectProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<CalendarSelectComponents, CalendarSelectProps>,
    slots?: CalendarSelectSlots,
    emits?: ConstrEmit<CalendarSelectEmits>,
    constructors?: Partial<CalendarSelectConstructors>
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
   * Sets the selected date or range value and emits model updates.
   *
   * Устанавливает выбранное значение даты или диапазона и отправляет обновления модели.
   * @param value target calendar value / целевое значение календаря
   */
  setValue(value?: CalendarValue): void {
    this.i('model').set(value)
  }

  /**
   * Clears the selected value.
   *
   * Очищает выбранное значение.
   */
  clear(): void {
    this.i('model').set(undefined)
  }
}
