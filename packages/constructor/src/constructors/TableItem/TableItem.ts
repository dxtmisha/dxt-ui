import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract,
  getObjectNoUndefined
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { DescriptionInclude } from '../../classes/DescriptionInclude'
import { LabelInclude } from '../../classes/LabelInclude'

import { SkeletonInclude } from '../Skeleton'

import type { AriaList } from '../../types/ariaTypes'
import type { TableItemProps } from './props'
import type { TableItemComponents, TableItemEmits, TableItemSlots } from './types'

/** TableItem dependency constructors type / Тип конструкторов зависимостей TableItem */
export type TableItemConstructors = {
  /** Description constructor / Конструктор описания */
  description: typeof DescriptionInclude
  /** Label constructor / Конструктор метки */
  label: typeof LabelInclude
  /** Skeleton constructor / Конструктор скелетона */
  skeleton: typeof SkeletonInclude
}

/**
 * Shared logic for a table cell constructor (TableItem).
 * Provides lazy coordination for label, description, skeleton, HTML bindings, and ARIA attributes.
 *
 * Общая логика конструктора ячейки таблицы (TableItem).
 * Обеспечивает ленивую координацию метки, описания, скелетона, HTML-привязок и ARIA-атрибутов.
 */
export abstract class TableItemAbstract<
  E extends HTMLElement = HTMLElement,
  COMP extends TableItemComponents = TableItemComponents,
  EMITS extends TableItemEmits = TableItemEmits,
  SLOTS extends TableItemSlots = TableItemSlots,
  P extends TableItemProps = TableItemProps,
  CONSTRUCTORS extends TableItemConstructors & Record<string, new (...parameters: never[]) => unknown> = TableItemConstructors
> extends DesignLogicAbstract<
    E,
    COMP,
    EMITS,
    SLOTS,
    P,
    CONSTRUCTORS
  > {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected readonly sharedItems = {
    description: {
      item: DescriptionInclude,
      canCreate: () => DescriptionInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        () => this.callInstance('skeleton', item => item)
      ]
    },
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        undefined,
        undefined,
        () => this.callInstance('skeleton', item => item)
      ]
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
  } satisfies ConstrItems<TableItemConstructors>

  /**
   * Computed ARIA attributes for the table cell.
   *
   * Вычисляемые ARIA-атрибуты для ячейки таблицы.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.selected((this.isAriaSelected() && this.props.selected) || undefined),
      ...AriaStaticInclude.disabled(Boolean(this.props.disabled))
    }
  }

  /**
   * Computed HTML attributes and bindings for the main element.
   *
   * Вычисляемые HTML-атрибуты и привязки для главного элемента.
   * @returns HTML attributes and bindings object / объект HTML-атрибутов и привязок
   */
  get binds(): ConstrBind {
    return getObjectNoUndefined({
      'colspan': this.props.colspan,
      'rowspan': this.props.rowspan,
      'data-index': this.props.index,
      'data-value': this.props.value,
      'data-sticky-top': this.props.stickyTop ? 'active' : undefined,
      'key': this.props.keyItem,
      ...this.aria
    })
  }

  /**
   * Returns the HTML tag for the table cell.
   *
   * Возвращает HTML-тег для ячейки таблицы.
   * @returns HTML tag name / имя HTML-тега
   */
  get tag(): string {
    return this.props.tag || 'td'
  }

  /**
   * Checks whether the cell role supports `aria-selected`. A plain data cell does not,
   * the selected state of a row is announced by the row itself.
   *
   * Проверяет, поддерживает ли роль ячейки `aria-selected`. Обычная ячейка данных не поддерживает,
   * выбранное состояние строки озвучивает сама строка.
   * @returns true for header cells / true для ячеек-заголовков
   */
  protected isAriaSelected(): boolean {
    return this.tag === 'th'
  }

  /**
   * Parses a positive span value (>= 2) for WAI-ARIA `aria-colspan` / `aria-rowspan`.
   *
   * Разбирает положительное значение объединения (>= 2) для WAI-ARIA `aria-colspan` / `aria-rowspan`.
   * @param value raw colspan or rowspan prop / исходное значение colspan или rowspan
   * @returns integer span >= 2 or undefined / целое значение >= 2 или undefined
   */
  protected getSpanValue(value?: string | number): number | undefined {
    if (value === undefined || value === '') {
      return undefined
    }

    const parsed = Number(value)

    return Number.isFinite(parsed) && parsed >= 2
      ? Math.floor(parsed)
      : undefined
  }
}

/**
 * Class representing a table cell constructor (TableItem).
 * Provides lazy coordination for label, description, skeleton, HTML bindings, and ARIA attributes.
 *
 * Класс, представляющий конструктор ячейки таблицы (TableItem).
 * Обеспечивает ленивую координацию метки, описания, скелетона, HTML-привязок и ARIA-атрибутов.
 */
export class TableItem extends TableItemAbstract {
  /** Complete dependency map / Полная карта зависимостей */
  protected override readonly constructorItems: ConstrItems<TableItemConstructors> = this.sharedItems
}
