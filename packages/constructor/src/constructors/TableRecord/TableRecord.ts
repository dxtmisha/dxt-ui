import { computed, type VNode } from 'vue'
import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract,
  getObjectNoUndefined,
  isFilledOrNumber,
  isObjectNotArray,
  isString,
  type SortColumnItem
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'

import { TableHeaderItemInclude } from '../TableHeaderItem'
import { TableItemInclude } from '../TableItem'

import type { AriaList } from '../../types/ariaTypes'
import type { TableRecordFootCellAttrs } from './basicTypes'
import type { TableRecordProps } from './props'
import type { TableRecordComponents, TableRecordEmits, TableRecordSlots } from './types'

/** TableRecord dependency constructors type / Тип конструкторов зависимостей TableRecord */
export type TableRecordConstructors = {
  /** Table header item include constructor / Конструктор включения ячейки шапки таблицы */
  tableHeaderItem: typeof TableHeaderItemInclude
  /** Table item include constructor / Конструктор включения ячейки таблицы */
  tableItem: typeof TableItemInclude
}

/**
 * Shared logic for a table record constructor (TableRecord).
 * Provides lazy coordination for rendering table items, header items, row bindings, and ARIA attributes.
 *
 * Общая логика конструктора записи таблицы (TableRecord).
 * Обеспечивает ленивую координацию рендеринга ячеек таблицы, ячеек шапки, привязок строки и ARIA-атрибутов.
 * @template E root HTML element type / тип корневого HTML-элемента
 * @template COMP sub-components map type / тип карты субкомпонентов
 * @template SLOTS component slots type / тип слотов компонента
 * @template P component properties type / тип свойств компонента
 * @template CONSTRUCTORS dependency constructors map type / тип карты конструкторов зависимостей
 */
export abstract class TableRecordAbstract<
  E extends HTMLElement = HTMLElement,
  COMP extends TableRecordComponents = TableRecordComponents,
  SLOTS extends TableRecordSlots = TableRecordSlots,
  P extends TableRecordProps = TableRecordProps,
  CONSTRUCTORS extends TableRecordConstructors & Record<string, new (...parameters: never[]) => unknown> = TableRecordConstructors
> extends DesignLogicAbstract<
    E,
    COMP,
    TableRecordEmits,
    SLOTS,
    P,
    CONSTRUCTORS
  > {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected readonly sharedItems = {
    tableHeaderItem: {
      item: TableHeaderItemInclude,
      canCreate: () => Boolean(this.components?.is('tableHeaderItem')),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        { onSort: (item: SortColumnItem) => this.emits?.('sort', item) },
        this.slots
      ]
    },
    tableItem: {
      item: TableItemInclude,
      canCreate: () => Boolean(this.components?.is('tableItem')),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        undefined,
        this.slots
      ]
    }
  } satisfies ConstrItems<TableRecordConstructors>

  /** Cached last visible column key before trailing `*none` cells / Кэшированный ключ последней видимой колонки перед завершающими ячейками `*none` */
  protected readonly lastVisibleColumn = computed<string | undefined>(() => this.getLastVisibleColumn())

  /**
   * Computed ARIA attributes for the table record row.
   *
   * Вычисляемые ARIA-атрибуты для строки записи таблицы.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...AriaStaticInclude.selected(this.props.selected || undefined),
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
    return {
      ...getObjectNoUndefined({ 'data-key': this.key }),
      ...this.aria
    }
  }

  /**
   * Returns the key identifier of the row element.
   * Prefers explicit `props.index` and falls back to own `item.index` or `item.value` scalar identifiers.
   *
   * Возвращает ключ-идентификатор элемента строки.
   * Отдаёт приоритет явному `props.index` и при его отсутствии использует собственные скалярные поля `item.index` или `item.value`.
   * @returns key identifier or undefined / ключ-идентификатор или undefined
   */
  get key(): string | undefined {
    const explicitKey = this.resolveKeyValue(this.props.index)

    if (explicitKey !== undefined) {
      return explicitKey
    }

    const record = this.props.item

    if (isObjectNotArray(record)) {
      if (Object.hasOwn(record, 'index')) {
        const indexKey = this.resolveKeyValue(record.index)

        if (indexKey !== undefined) {
          return indexKey
        }
      }

      if (Object.hasOwn(record, 'value')) {
        const valueKey = this.resolveKeyValue(record.value)

        if (valueKey !== undefined) {
          return valueKey
        }
      }
    }

    return undefined
  }

  /**
   * Returns the row element tag.
   *
   * Возвращает тег элемента строки.
   * @returns row tag / тег строки
   */
  get tag(): string {
    return 'tr'
  }

  /**
   * Determines whether to render the row cells.
   *
   * Определяет, нужно ли отрисовать ячейки строки.
   * @returns true for ordinary table rows / true для обычных строк таблицы
   */
  isRender(): boolean {
    return true
  }

  /**
   * Renders the column cell depending on whether it is a header cell or a data cell.
   *
   * Рендерит ячейку колонки в зависимости от того, является ли она ячейкой заголовка или данных.
   * @param index column index / индекс колонки
   * @returns rendered virtual node or undefined / отрендеренная виртуальная нода или undefined
   */
  renderColumn(index: string): VNode | undefined {
    const rowKey = this.key
    const cellKey = rowKey !== undefined ? `${rowKey}__${index}` : index
    const cell = this.getCell(index)
    const hideTrailingDivider = index === this.lastVisibleColumn.value
      && !(
        isObjectNotArray(cell)
        && Object.hasOwn(cell, 'dividerX')
        && cell.dividerX !== undefined
      )

    if (this.isHeaderColumn(index)) {
      const hasExplicitScope = isObjectNotArray(cell)
        && Object.hasOwn(cell, 'scope')
        && cell.scope !== undefined
      const scope = hasExplicitScope
        ? undefined
        : this.props.isHeader
          ? 'col'
          : (!this.props.isFoot ? 'row' : undefined)
      const isFoot = this.props.isFoot ? true : undefined
      const footCellAttrs = this.props.isFoot ? this.getFootCellAttrs(index) : undefined
      const extraAttrs = scope || isFoot || hideTrailingDivider
        ? {
            ...footCellAttrs,
            ...(scope ? { scope } : {}),
            ...(isFoot ? { isFoot } : {}),
            ...(hideTrailingDivider ? { dividerX: false } : {})
          }
        : undefined

      return this.callInstance(
        'tableHeaderItem',
        item => item.renderItem(
          cellKey,
          index,
          this.props.item,
          extraAttrs
        )
      )
    }

    return this.callInstance(
      'tableItem',
      item => item.renderItem(
        cellKey,
        index,
        this.props.item,
        hideTrailingDivider ? { dividerX: false } : undefined
      )
    )
  }

  /**
   * Returns the tag and scope of a footer cell. Flex rows have no native cells and need neither,
   * the native table row overrides this.
   *
   * Возвращает тег и scope ячейки подвала. У flex-строк нет нативных ячеек, и им не нужно ни то, ни другое,
   * нативная строка таблицы переопределяет этот метод.
   * @param _index column index / индекс колонки
   * @returns cell attributes or undefined / атрибуты ячейки или undefined
   */
  protected getFootCellAttrs(_index: string): TableRecordFootCellAttrs | undefined {
    return undefined
  }

  /**
   * Checks whether the column should be rendered as a header cell.
   *
   * Проверяет, должна ли колонка рендериться как ячейка-заголовок.
   * @param index column index / индекс колонки
   * @returns true if header column / true, если колонка является заголовком
   */
  protected isHeaderColumn(index: string): boolean {
    if (this.props.isHeader || this.props.isFoot) {
      return true
    }

    const cell = this.getCell(index)

    return isObjectNotArray(cell) && Boolean(cell.isHeader)
  }

  /**
   * Safely reads an own cell value from the row data object.
   *
   * Безопасно читает собственное значение ячейки из объекта данных строки.
   * @param index column index / индекс колонки
   * @returns cell value or undefined / значение ячейки или undefined
   */
  protected getCell(index: string): unknown {
    const record = this.props.item

    if (
      isObjectNotArray(record)
      && Object.hasOwn(record, index)
    ) {
      return record[index]
    }

    return undefined
  }

  /**
   * Resolves the last non-`*none` column key ONLY when the row ends with one or more `*none` cells.
   * Returns `undefined` in `O(1)` for ordinary rows where `:not(:last-child)` already handles dividers.
   *
   * Определяет ключ последней не-`*none` колонки ТОЛЬКО если строка заканчивается одной или несколькими `*none`-ячейками.
   * Возвращает `undefined` за `O(1)` для обычных строк, где разделители уже обрабатываются `:not(:last-child)`.
   * @returns last visible column key before trailing `*none` cells, or undefined / ключ последней видимой колонки или undefined
   */
  protected getLastVisibleColumn(): string | undefined {
    const columns = this.props.columns

    if (!columns || columns.length < 2) {
      return undefined
    }

    const lastColumn = columns[columns.length - 1]

    if (lastColumn === undefined || this.getCell(lastColumn) !== '*none') {
      return undefined
    }

    for (let columnIndex = columns.length - 2; columnIndex >= 0; columnIndex--) {
      const candidate = columns[columnIndex]

      if (candidate !== undefined && this.getCell(candidate) !== '*none') {
        return candidate
      }
    }

    return undefined
  }

  /**
   * Resolves a scalar key candidate (non-empty string or finite number) to a string identifier.
   *
   * Преобразует скалярный кандидат ключа (непустую строку или конечное число) в строковый идентификатор.
   * @param value candidate key value / проверяемое значение ключа
   * @returns normalized string key or undefined / нормализованный строковый ключ или undefined
   */
  protected resolveKeyValue(value: unknown): string | undefined {
    if (isString(value) && value !== '') {
      return value
    }

    if (typeof value === 'number' && Number.isFinite(value)) {
      return String(value)
    }

    return undefined
  }
}

/**
 * Class representing a table record constructor (TableRecord).
 * Provides lazy coordination for rendering table items, header items, row bindings, and ARIA attributes.
 *
 * Класс, представляющий конструктор записи таблицы (TableRecord).
 * Обеспечивает ленивую координацию рендеринга ячеек таблицы, ячеек шапки, привязок строки и ARIA-атрибутов.
 */
export class TableRecord extends TableRecordAbstract {
  /** Complete dependency map / Полная карта зависимостей */
  protected override readonly constructorItems: ConstrItems<TableRecordConstructors> = this.sharedItems

  /** First footer column with content, its cell is the header of the row / Первая колонка подвала с содержимым, её ячейка — заголовок строки */
  protected readonly footHeaderColumn = computed<string | undefined>(() => this.props.columns?.find((column) => {
    const cell = this.getCell(column)

    return cell !== '*none' && isFilledOrNumber(cell)
  }))

  /**
   * Makes the first cell with content the header of the footer row and the other cells data cells.
   * A cell that declares its own `tag` or `scope` keeps them.
   *
   * Делает первую ячейку с содержимым заголовком строки подвала, а остальные — ячейками данных.
   * Ячейка со своими `tag` или `scope` сохраняет их.
   * @param index column index / индекс колонки
   * @returns cell attributes or undefined / атрибуты ячейки или undefined
   */
  protected override getFootCellAttrs(index: string): TableRecordFootCellAttrs | undefined {
    const cell = this.getCell(index)

    if (isObjectNotArray(cell)) {
      if (cell.tag !== undefined || cell.scope !== undefined) {
        return undefined
      }

      if (cell.isHeader) {
        return { scope: 'row' }
      }
    }

    return index === this.footHeaderColumn.value
      ? { scope: 'row' }
      : { tag: 'td' }
  }
}
