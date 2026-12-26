import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { SkeletonInclude } from '../Skeleton'

import { CalendarWeekdaysList } from './CalendarWeekdaysList'

import type { AriaList } from '../../types/ariaTypes'
import type { CalendarWeekdaysProps } from './props'
import type {
  CalendarWeekdaysComponents,
  CalendarWeekdaysEmits,
  CalendarWeekdaysSlots
} from './types'

/** CalendarWeekdays dependency constructors type / Тип конструкторов зависимостей CalendarWeekdays */
export type CalendarWeekdaysConstructors = {
  /** Weekday header list helper constructor / Конструктор помощника списка дней недели */
  list: typeof CalendarWeekdaysList
  /** Skeleton loading state include constructor / Конструктор помощника скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * Standalone reusable calendar weekday header row orchestrator.
 * Manages localized weekday labels, rotation, WAI-ARIA row semantics, and skeleton loading.
 *
 * Самостоятельный переиспользуемый оркестратор строки заголовков дней недели.
 * Управляет локализованными подписями, порядком дней недели, семантикой WAI-ARIA row и скелетоном.
 */
export class CalendarWeekdays extends DesignLogicAbstract<
  HTMLDivElement,
  CalendarWeekdaysComponents,
  CalendarWeekdaysEmits,
  CalendarWeekdaysSlots,
  CalendarWeekdaysProps,
  CalendarWeekdaysConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<CalendarWeekdaysConstructors> = {
    list: {
      item: CalendarWeekdaysList,
      parameters: () => [this.props]
    },
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classTextVariant']
      ]
    }
  }

  /**
   * Returns WAI-ARIA row attributes for the weekday header container.
   *
   * Возвращает атрибуты WAI-ARIA row для контейнера заголовков дней недели.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return AriaStaticInclude.role('row')
  }

  /**
   * Returns attribute bindings for the root row element.
   *
   * Возвращает привязки атрибутов для корневого элемента строки.
   * @returns root element bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  /**
   * Returns dynamic root classes such as skeleton state modifiers.
   *
   * Возвращает динамические классы корневого элемента, например модификаторы скелетона.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return this.callInstance('skeleton', item => item.classes, {})
  }
}
