// ai-none

import { getCurrentInstance, inject, type Ref } from 'vue'
import {
  type ConstrBind,
  type ConstrEmit,
  isObjectNotArray,
  type SortColumnItem,
  type SortDir
} from '@dxtmisha/functional'

import type { SortColumn } from '../../types/sortTypes'
import type { ChipPropsBasic } from '../Chip'
import type { TableHeaderItemProps } from './props'
import type { TableHeaderItemEmits } from './types'

/**
 * Class representing table header item sorting logic (TableHeaderItemSort).
 * Manages sorting column index name, sorting direction state, and toggle emissions.
 *
 * Класс, представляющий логику сортировки ячейки шапки таблицы (TableHeaderItemSort).
 * Управляет именем индекса колонки сортировки, состоянием направления сортировки и эмиссией переключений.
 */
export class TableHeaderItemSort {
  /**
   * Checks whether sorting controls are enabled for the table header item.
   *
   * Проверяет, включены ли элементы управления сортировкой для ячейки шапки таблицы.
   * @param props input properties / входные свойства
   * @returns true if sorting controls should be enabled / true, если элементы управления сортировкой должны быть включены
   */
  static is(props?: Readonly<TableHeaderItemProps>): boolean {
    return Boolean(props?.showSort) && !props?.isFoot
  }

  /** Reactive reference to currently selected sort column key / Реактивная ссылка на ключевой индекс текущей колонки сортировки */
  readonly sortColumn?: Ref<SortColumn | undefined>

  /** Reactive reference to current sort direction / Реактивная ссылка на текущее направление сортировки */
  readonly sortDir?: Ref<SortDir | undefined>

  /**
   * Constructor for TableHeaderItemSort.
   *
   * Конструктор для TableHeaderItemSort.
   * @param props input properties / входные свойства
   * @param emits callback function triggered on events / функция обратного вызова, запускаемая при событиях
   * @param sortColumn reactive reference to active sort column / реактивная ссылка на активную колонку сортировки
   * @param sortDir reactive reference to active sort direction / реактивная ссылка на активное направление сортировки
   */
  constructor(
    protected readonly props: Readonly<TableHeaderItemProps>,
    protected readonly emits?: ConstrEmit<TableHeaderItemEmits>,
    sortColumn?: Ref<SortColumn | undefined>,
    sortDir?: Ref<SortDir | undefined>
  ) {
    const hasInstance = Boolean(getCurrentInstance())

    this.sortColumn = sortColumn ?? (hasInstance ? inject('sortColumn', undefined) : undefined)
    this.sortDir = sortDir ?? (hasInstance ? inject('sortDir', undefined) : undefined)
  }

  /**
   * Returns column index name for sorting.
   *
   * Возвращает имя индекса колонки для сортировки.
   * @returns column index name / имя индекса колонки
   */
  get column(): string {
    return String(this.props.index ?? '')
  }

  /**
   * Returns current sorting direction.
   *
   * Возвращает текущее направление сортировки.
   * @returns sorting direction or undefined / направление сортировки или undefined
   */
  get dir(): SortDir | undefined {
    return this.sortDir?.value ?? this.props.sortDir
  }

  /**
   * Returns current sort column item status object.
   *
   * Возвращает текущий объект статуса колонки сортировки.
   * @returns sort column item object / объект элемента колонки сортировки
   */
  get item(): SortColumnItem {
    return {
      column: this.column,
      dir: this.dir
    }
  }

  /**
   * Checks whether the current column is sorted.
   *
   * Проверяет, отсортирована ли текущая колонка.
   * @returns sorting active status / статус активности сортировки
   */
  isSorted(): boolean {
    return Boolean(this.column)
      && this.getSortColumn() === this.column
      && Boolean(this.dir)
  }

  /**
   * Returns active sort column key from injected ref or props.
   *
   * Возвращает активный ключ колонки сортировки из инжектированного рефа или props.
   * @returns active sort column key / активный ключ колонки сортировки
   */
  getSortColumn(): string {
    return String(this.sortColumn?.value ?? this.props.sortColumn ?? '')
  }

  /**
   * Returns extra properties for chip component inclusion.
   * Forwards accessible label and disabled state alongside sorting icon and click handler.
   *
   * Возвращает дополнительные свойства для включения компонента чипа.
   * Передаёт доступную метку и состояние отключения вместе с иконкой сортировки и обработчиком клика.
   * @returns extra chip properties object / объект дополнительных свойств чипа
   */
  chipExtra(): Partial<ConstrBind<ChipPropsBasic>> {
    const ariaLabel = this.getAriaLabel()
    const extra: Partial<ConstrBind<ChipPropsBasic>> = {
      ...(ariaLabel ? { ariaLabel } : {}),
      ...(this.props.disabled ? { disabled: true } : {}),
      onClick: this.onSort
    }

    if (this.isSorted()) {
      const hasObjectArrow = isObjectNotArray(this.props.iconArrowUp)
        || isObjectNotArray(this.props.iconArrowDown)

      return {
        ...extra,
        icon: hasObjectArrow
          ? (this.dir === 'desc' ? this.props.iconArrowDown : this.props.iconArrowUp)
          : {
              icon: this.props.iconArrowUp,
              iconActive: this.props.iconArrowDown,
              active: this.dir === 'desc'
            },
        selected: true
      }
    }

    return {
      ...extra,
      icon: this.props.iconSort
    }
  }

  /**
   * Triggers sorting action: emits sort event with next direction in 3-state cycle.
   * Ignored when the header cell is disabled or lacks a column index.
   *
   * Запускает действие сортировки: вызывает событие sort со следующим направлением в цикле из 3 состояний.
   * Игнорируется, когда ячейка заголовка отключена или не имеет индекса колонки.
   */
  readonly onSort = (): void => {
    if (this.props.disabled || !this.column) {
      return
    }

    const dir = this.getNextDir()

    this.emits?.('sort', {
      column: dir ? this.column : undefined,
      dir
    })
  }

  /**
   * Resolves an accessible label for the sort control from the header label or column key.
   *
   * Определяет доступную метку для элемента управления сортировкой из метки заголовка или ключа колонки.
   * @returns accessible label or undefined / доступная метка или undefined
   */
  protected getAriaLabel(): string | undefined {
    if (this.props.label !== undefined) {
      const label = String(this.props.label).trim()

      if (label) {
        return label
      }
    }

    return this.column || undefined
  }

  /**
   * Returns next sorting direction in 3-state cycle (asc -> desc -> undefined -> asc).
   *
   * Возвращает следующее направление сортировки в цикле из 3 состояний (asc -> desc -> undefined -> asc).
   * @returns next sorting direction or undefined / следующее направление сортировки или undefined
   */
  protected getNextDir(): SortDir | undefined {
    if (this.isSorted()) {
      if (this.dir === 'asc') {
        return 'desc'
      }

      if (this.dir === 'desc') {
        return undefined
      }
    }

    return 'asc'
  }
}
