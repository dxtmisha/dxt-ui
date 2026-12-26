import { computed, ref, type Ref } from 'vue'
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
import {
  type CalendarDateString,
  CalendarInclude,
  type CalendarValue
} from '../Calendar'
import { CalendarWeekdaysInclude } from '../CalendarWeekdays'
import { MotionAxisInclude } from '../MotionAxis'
import { MotionScrollInclude } from '../MotionScroll'
import { CalendarMultipleLayout } from './CalendarMultipleLayout'
import { CalendarMultipleMonths } from './CalendarMultipleMonths'

import type { CalendarMultipleProps } from './props'
import type {
  CalendarMultipleComponents,
  CalendarMultipleEmits,
  CalendarMultipleSlots
} from './types'

/** CalendarMultiple dependency constructors type / Тип конструкторов зависимостей CalendarMultiple */
export type CalendarMultipleConstructors = {
  /** Calendar include constructor / Конструктор включения Calendar */
  calendar: typeof CalendarInclude
  /** Responsive layout controller constructor / Конструктор контроллера адаптивной раскладки */
  layout: typeof CalendarMultipleLayout
  /** Model value synchronizer constructor / Конструктор синхронизации значения модели */
  model: typeof ModelValueInclude<CalendarValue>
  /** Visible months calculator constructor / Конструктор расчёта отображаемых месяцев */
  months: typeof CalendarMultipleMonths
  /** MotionAxis include constructor / Конструктор включения MotionAxis */
  motionAxis: typeof MotionAxisInclude
  /** MotionScroll include constructor / Конструктор включения MotionScroll */
  motionScroll: typeof MotionScrollInclude
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
  /** CalendarWeekdays include constructor / Конструктор включения CalendarWeekdays */
  weekdays: typeof CalendarWeekdaysInclude
}

/**
 * Orchestrator class for CalendarMultiple supporting desktop side-by-side months
 * and mobile infinite vertical scrolling with synchronized range hover previews.
 *
 * Класс-оркестратор для CalendarMultiple с поддержкой десктопного многоколоночного режима
 * и мобильного бесконечного вертикального скролла с общим предпросмотром диапазона.
 */
export class CalendarMultiple extends DesignLogicAbstract<
  HTMLDivElement,
  CalendarMultipleComponents,
  CalendarMultipleEmits,
  CalendarMultipleSlots,
  CalendarMultipleProps,
  CalendarMultipleConstructors
> {
  /** Synchronized hovered date shared across all visible month panels / Общая дата наведения для всех отображаемых месяцев */
  readonly hoveredDate = ref<CalendarDateString | undefined>(undefined)

  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию */
  protected override readonly constructorItems: ConstrItems<CalendarMultipleConstructors> = {
    calendar: {
      item: CalendarInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    layout: {
      item: CalendarMultipleLayout,
      conditions: () => this.props.layout === 'auto' || this.props.layout === undefined,
      parameters: () => [
        this.props,
        this.element,
        this.emits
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
    months: {
      item: CalendarMultipleMonths,
      parameters: () => [
        this.props,
        this.emits,
        this.isMounted
      ]
    },
    motionAxis: {
      item: MotionAxisInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          axis: 'x',
          direction: this.i('months').transitionDirection.value
        }),
        undefined,
        undefined,
        () => this.i('months').baseViewDate.value
      ]
    },
    motionScroll: {
      item: MotionScrollInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({
          page: this.i('months').scrollPage.value,
          minPage: this.i('months').minPage.value,
          maxPage: this.i('months').maxPage.value
        })
      ]
    },
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    },
    weekdays: {
      item: CalendarWeekdaysInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    }
  }

  /**
   * Constructor for CalendarMultiple.
   *
   * Конструктор для CalendarMultiple.
   * @param props component properties / свойства компонента
   * @param element root element ref / ссылка на корневой элемент
   * @param naming component naming helper / помощник именования компонента
   * @param components connected sub-components / подключённые субкомпоненты
   * @param slots component slots / слоты компонента
   * @param emits component event emitter / функция отправки событий компонента
   * @param constructors dependency constructor overrides / переопределения конструкторов зависимостей
   */
  constructor(
    props: Readonly<CalendarMultipleProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComp<CalendarMultipleComponents, CalendarMultipleProps>,
    slots?: CalendarMultipleSlots,
    emits?: ConstrEmit<CalendarMultipleEmits>,
    constructors?: Partial<CalendarMultipleConstructors>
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
   * Dynamic modifier classes including the resolved responsive layout (`_class: false` in properties.json).
   *
   * Динамические классы-модификаторы, включая вычисленную раскладку (`_class: false` в properties.json).
   * @returns class object / объект классов
   */
  get classes(): ConstrClassObject {
    const resolved = this.i('layout').resolvedLayout.value

    return {
      [this.naming.getStatusClass('layout', resolved)]: true
    }
  }

  /**
   * Sets the selected date or range value and emits model updates.
   *
   * Устанавливает выбранное значение даты или диапазона.
   * @param value target calendar value / целевое значение календаря
   */
  setValue(value?: CalendarValue): void {
    this.i('model').set(value)
  }

  /**
   * Clears the current selection.
   *
   * Очищает текущий выбор.
   */
  clear(): void {
    this.i('model').set(undefined)
  }
}
