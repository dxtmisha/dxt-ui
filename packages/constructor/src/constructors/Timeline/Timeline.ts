import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract,
  isArray,
  isString
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { SkeletonInclude } from '../Skeleton'

import type { AriaList } from '../../types/ariaTypes'
import type { TimelineItem, TimelineSlotData, TimelineStatus } from './basicTypes'
import type { TimelineProps } from './props'
import type { TimelineComponents, TimelineEmits, TimelineSlots } from './types'

/** Timeline dependency constructors type / Тип конструкторов зависимостей Timeline */
export type TimelineConstructors = {
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * Timeline orchestrator class for order tracking, delivery events, and activity history.
 *
 * Класс-оркестратор Timeline для трекинга доставки, статусов заказа и истории событий.
 */
export class Timeline extends DesignLogicAbstract<
  HTMLOListElement,
  TimelineComponents,
  TimelineEmits,
  TimelineSlots,
  TimelineProps,
  TimelineConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<TimelineConstructors> = {
    skeleton: {
      item: SkeletonInclude,
      canCreate: () => SkeletonInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        ['classBackground']
      ]
    }
  }

  /**
   * ARIA attributes for the root ordered list.
   *
   * ARIA-атрибуты для корневого упорядоченного списка.
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  get aria(): AriaList {
    return AriaStaticInclude.label(this.props.ariaLabel)
  }

  /**
   * Bindings for the root element.
   *
   * Привязки для корневого элемента.
   * @returns root bindings / привязки корневого элемента
   */
  get binds(): ConstrBind {
    return {
      ...this.aria,
      ...(this.props.direction === 'horizontal' ? { tabindex: 0 } : {})
    }
  }

  /**
   * Dynamic classes for the root element.
   *
   * Динамические классы для корневого элемента.
   * @returns classes object / объект классов
   */
  get classes(): ConstrClassObject {
    return {
      ...this.callInstance('skeleton', item => item.classes, {})
    }
  }

  /**
   * Checks whether the given item is active.
   *
   * Проверяет, является ли запись активной.
   * @param item entry data / данные записи
   * @returns true when active / true, если активна
   */
  isItemActive(item: TimelineItem): boolean {
    return Boolean(item.active) || item.status === 'active'
  }

  /**
   * Checks whether a pending entry should be appended.
   *
   * Проверяет, нужно ли добавить ожидающий элемент в конец списка.
   * @returns true when pending is enabled / true при включённом pending
   */
  hasPending(): boolean {
    return Boolean(this.props.pending) || Boolean(this.slots?.pending)
  }

  /**
   * Returns ARIA attributes for an individual timeline item.
   *
   * Возвращает ARIA-атрибуты для отдельной записи таймлайна.
   * @param item entry data / данные записи
   * @returns ARIA attributes map / карта ARIA-атрибутов
   */
  getItemAria(item: TimelineItem): AriaList {
    return this.isItemActive(item)
      ? AriaStaticInclude.current('step')
      : {}
  }

  /**
   * Builds dynamic classes for an individual timeline item.
   *
   * Формирует динамические классы для отдельной записи таймлайна.
   * @param item entry data / данные записи
   * @param index item index / индекс записи
   * @param isLast whether item is last / последняя ли запись
   * @returns class object / объект классов
   */
  getItemClasses(item: TimelineItem, index: number, isLast: boolean): ConstrClassObject {
    const status = this.getItemStatus(item)

    return {
      [this.naming.getStatusClass('status', status)]: true,
      [this.naming.getStatusClass('active')]: this.isItemActive(item),
      [this.naming.getStatusClass('last')]: isLast,
      [this.naming.getStatusClass('odd')]: index % 2 === 1
    }
  }

  /**
   * Returns ordered items respecting the `reverse` prop.
   *
   * Возвращает упорядоченные записи с учётом свойства `reverse`.
   * @returns ordered items array / массив записей в порядке отображения
   */
  getItems(): TimelineItem[] {
    const items = isArray(this.props.items) ? this.props.items : []
    return this.props.reverse ? [...items].reverse() : [...items]
  }

  /**
   * Resolves the effective semantic status for a timeline item.
   *
   * Определяет итоговый семантический статус записи таймлайна.
   * @param item entry data / данные записи
   * @returns semantic status / семантический статус
   */
  getItemStatus(item: TimelineItem): TimelineStatus {
    if (item.status) {
      return item.status
    }

    return item.active ? 'active' : 'default'
  }

  /**
   * Builds dynamic classes for the trailing pending timeline entry.
   *
   * Формирует динамические классы для завершающего ожидающего элемента таймлайна.
   * @returns class object / объект классов
   */
  getPendingClasses(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('last')]: true
    }
  }

  /**
   * Returns text label for the pending entry when provided as a string.
   *
   * Возвращает текст ожидающего элемента, если он передан строкой.
   * @returns pending label or empty string / подпись pending или пустая строка
   */
  getPendingLabel(): string {
    return isString(this.props.pending) ? this.props.pending : ''
  }

  /**
   * Builds slot context data for a timeline item.
   *
   * Формирует контекст слота для записи таймлайна.
   * @param item entry data / данные записи
   * @param index item index / индекс записи
   * @param isLast whether item is last / последняя ли запись
   * @returns slot data object / объект данных слота
   */
  getSlotData(item: TimelineItem, index: number, isLast: boolean): TimelineSlotData {
    return {
      index,
      item,
      status: this.getItemStatus(item),
      active: this.isItemActive(item),
      isLast
    }
  }
}
