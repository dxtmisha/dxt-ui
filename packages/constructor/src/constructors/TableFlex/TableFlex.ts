import { type ConstrBind, type ConstrStyles, getElementId } from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { CaptionInclude } from '../../classes/CaptionInclude'
import { Table, TableColumns } from '../Table'

import type { AriaList } from '../../types/ariaTypes'

/**
 * Class representing a flex table constructor (TableFlex).
 * Coordinates flex table rendering, ARIA table/caption semantics, and div-based tag overrides, inheriting logic from Table.
 *
 * Класс, представляющий конструктор флекс-таблицы (TableFlex).
 * Координирует рендеринг флекс-таблицы, ARIA-семантику таблицы/подписи и переопределения тегов на div, наследуя логику Table.
 */
export class TableFlex extends Table {
  /** Unique element ID for linking the caption to the flex table / Уникальный идентификатор элемента для связи подписи с флекс-таблицей */
  protected readonly captionElementId: string = getElementId()

  /**
   * Computed ARIA attributes for the flex table element.
   * Links `aria-labelledby` to the caption element when a non-decorative caption is present.
   *
   * Вычисляемые ARIA-атрибуты для элемента флекс-таблицы.
   * Связывает `aria-labelledby` с элементом подписи при наличии недекоративной подписи.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.role('table'),
      ...AriaStaticInclude.labelledby(this.captionId)
    }
  }

  /**
   * Computed ARIA attributes for flex table section wrappers (`header`, `items`, `foot`).
   *
   * Вычисляемые ARIA-атрибуты для обёрток секций флекс-таблицы (`header`, `items`, `foot`).
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get ariaSection(): AriaList {
    return AriaStaticInclude.role('rowgroup')
  }

  /**
   * Computed HTML attributes and bindings for the flex table element.
   *
   * Вычисляемые HTML-атрибуты и привязки для элемента флекс-таблицы.
   * @returns HTML attributes and bindings object / объект HTML-атрибутов и привязок
   */
  override get binds(): ConstrBind {
    return {
      ...super.binds,
      ...this.aria
    }
  }

  /**
   * Computed HTML attributes and bindings for flex table section wrappers (`header`, `items`, `foot`).
   *
   * Вычисляемые HTML-атрибуты и привязки для обёрток секций флекс-таблицы (`header`, `items`, `foot`).
   * @returns HTML attributes and bindings object / объект HTML-атрибутов и привязок
   */
  override get bindsSection(): ConstrBind {
    return {
      ...super.bindsSection,
      ...this.ariaSection
    }
  }

  /**
   * Computed HTML attributes and ARIA role for the flex table caption element.
   * Returns an empty object when no caption is present or when `captionDecorative` is enabled.
   *
   * Вычисляемые HTML-атрибуты и ARIA-роль для элемента подписи флекс-таблицы.
   * Возвращает пустой объект, если подпись отсутствует или включён режим `captionDecorative`.
   * @returns caption attributes and bindings object / объект атрибутов и привязок подписи
   */
  get captionBinds(): ConstrBind {
    const captionId = this.captionId

    if (!captionId) {
      return {}
    }

    return {
      id: captionId,
      ...AriaStaticInclude.role('caption')
    }
  }

  /**
   * Returns the caption element ID when a non-decorative caption is rendered.
   *
   * Возвращает идентификатор элемента подписи, если отображается недекоративная подпись.
   * @returns caption element ID or undefined / идентификатор элемента подписи или undefined
   */
  get captionId(): string | undefined {
    if (
      CaptionInclude.is(this.props, this.slots)
      && !this.props.captionDecorative
    ) {
      return this.captionElementId
    }

    return undefined
  }

  /**
   * Computed inline styles for the flex table wrapper.
   * Maps `columnsWidth` into `--<design>-tableFlex-sys-columns` and, when multi-row `rowspan` merging
   * is present without explicit widths, publishes `--<design>-tableFlex-sys-columnsCount`.
   *
   * Вычисляемые встроенные стили для обёртки флекс-таблицы.
   * Преобразует `columnsWidth` в `--<design>-tableFlex-sys-columns`, а при объединении строк (`rowspan`)
   * без явных ширин передаёт `--<design>-tableFlex-sys-columnsCount`.
   * @returns styles object / объект стилей
   */
  get styles(): ConstrStyles {
    if (this.props.columnsWidth) {
      const template = this.callInstance('columns', item => item.gridTemplateColumns)

      if (template) {
        return {
          [this.naming.getStyle('columns')]: template
        }
      }
    }

    if (
      TableColumns.hasRowspan(this.props.header)
      || TableColumns.hasRowspan(this.props.foot)
      || Boolean(this.slots?.header || this.slots?.foot)
    ) {
      const columnsCount = this.callInstance('columns', item => item.list.length, 0)

      if (columnsCount > 0) {
        return {
          [this.naming.getStyle('columnsCount')]: String(columnsCount)
        }
      }
    }

    return {}
  }

  /**
   * Returns the HTML tag for the table.
   *
   * Возвращает HTML-тег для таблицы.
   * @returns HTML tag name / имя HTML-тега
   */
  override get tag(): string {
    return 'div'
  }

  /**
   * Returns the HTML tag for the table caption.
   *
   * Возвращает HTML-тег для подписи таблицы.
   * @returns HTML tag name / имя HTML-тега
   */
  override get tagCaption(): string {
    return 'div'
  }

  /**
   * Returns the HTML tag for the table colgroup.
   *
   * Возвращает HTML-тег для colgroup таблицы.
   * @returns HTML tag name or undefined / имя HTML-тега или undefined
   */
  override get tagColgroup(): string | undefined {
    return undefined
  }

  /**
   * Returns the HTML tag for the table foot.
   *
   * Возвращает HTML-тег для подвала таблицы.
   * @returns HTML tag name / имя HTML-тега
   */
  override get tagFoot(): string {
    return 'div'
  }

  /**
   * Returns the HTML tag for the table header.
   *
   * Возвращает HTML-тег для шапки таблицы.
   * @returns HTML tag name / имя HTML-тега
   */
  override get tagHeader(): string {
    return 'div'
  }

  /**
   * Returns the HTML tag for the table items.
   *
   * Возвращает HTML-тег для элементов таблицы.
   * @returns HTML tag name / имя HTML-тега
   */
  override get tagItems(): string {
    return 'div'
  }

  /**
   * Returns the HTML tag for a virtual scroll spacer element in flex tables.
   *
   * Возвращает HTML-тег для элемента-распорки виртуальной прокрутки во флекс-таблице.
   * @returns HTML tag name / имя HTML-тега
   */
  override get tagSpacer(): string {
    return 'div'
  }

  /**
   * Omits inner cell tag for div-based virtual scroll spacers in flex tables.
   *
   * Исключает внутренний тег ячейки для div-распорок виртуальной прокрутки во флекс-таблице.
   * @returns undefined / undefined
   */
  override get tagSpacerCell(): string | undefined {
    return undefined
  }

  /**
   * Returns the CSS custom property that holds the least width of a flexible column of the flex table.
   * Every row is a separate grid, so the minimum must be a length common to all rows, not the content width.
   *
   * Возвращает CSS-переменную с наименьшей шириной гибкой колонки флекс-таблицы.
   * Каждая строка — отдельная сетка, поэтому минимум должен быть общей для всех строк длиной, а не шириной содержимого.
   * @returns custom property name / имя переменной
   */
  protected override getColumnMinimumWidthProperty(): string {
    return this.naming.getStyle('columnMinWidth')
  }
}
