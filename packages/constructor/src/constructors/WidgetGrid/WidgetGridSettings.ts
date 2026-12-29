import { type Ref, shallowRef, watch } from 'vue'
import { isFilledOrNumber } from '@dxtmisha/functional-basic'
import {
  type ConstrStyles,
  DesignLifecycleAbstract,
  type DesignName
} from '@dxtmisha/functional'

import { type ResizeObserverBatchItem, ResizeObserverInstance } from '../../classes/ResizeObserverInstance'
import { WIDGET_BREAKPOINTS, WIDGET_LEVELS, WidgetCascade } from '../Widget'
import type { WidgetGridGeometry } from './WidgetGridGeometry'

import type { WidgetLevel } from '../Widget'
import type { WidgetGridView } from './basicTypes'
import type { WidgetGridProps } from './props'

/** Default number of columns / Количество колонок по умолчанию */
const COLUMNS = 12

/** Default minimum width of an automatic column in pixels / Минимальная ширина автоматической колонки в пикселях по умолчанию */
const CELL_WIDTH = 160

/**
 * Columns, rows and row height of the widget grid for all breakpoints.
 * The number of automatic columns is measured in the browser.
 *
 * Колонки, строки и высота строки сетки виджетов для всех точек перелома.
 * Количество автоматических колонок измеряется в браузере.
 */
export class WidgetGridSettings extends DesignLifecycleAbstract implements ResizeObserverBatchItem {
  /** Measured number of automatic columns / Измеренное количество автоматических колонок */
  protected readonly measured = shallowRef<number>()

  /** Number of columns waiting to be applied / Количество колонок, ожидающее применения */
  protected pending?: number

  /** Observed elements / Отслеживаемые элементы */
  protected readonly targets = new Set<Element>()

  /**
   * Constructor.
   *
   * Конструктор.
   * @param props component properties / свойства компонента
   * @param element root element of the grid / корневой элемент сетки
   * @param naming component naming helper / помощник именования компонента
   * @param geometry getter returning the geometry helper / функция, возвращающая помощника геометрии
   */
  constructor(
    protected readonly props: Readonly<WidgetGridProps>,
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly naming: DesignName,
    protected readonly geometry: () => WidgetGridGeometry
  ) {
    super()
  }

  /**
   * CSS variables of the grid body. Values of breakpoints are written only when they are declared.
   *
   * CSS-переменные тела сетки. Значения точек перелома записываются, только если они объявлены.
   * @returns styles object / объект стилей
   */
  get styles(): ConstrStyles {
    const styles: Record<string, string> = {}
    const add = (name: string, value: string | number | undefined, level: WidgetLevel) => {
      if (value !== undefined) {
        const key = level === 'base'
          ? this.naming.getStyle(name)
          : this.naming.getStyle(name, level)

        styles[key] = String(value)
      }
    }

    for (const level of WIDGET_LEVELS) {
      if (level === 'base' || this.props.adaptive?.[level]) {
        const view = this.getView(level)
        const columns = this.getColumns(level)
        const isAuto = view.columns === 'auto'

        add('repeat', isAuto ? 'auto-fill' : columns, level)
        add('columnMin', isAuto ? `min(${this.getCellWidth()}px, 100%)` : '0px', level)
        add('columns', columns, level)
        add('rows', this.getRows(level) ?? 'auto', level)
        add('extend', this.getRows(level) === undefined ? 1 : 0, level)
        add('cellHeight', this.toHeight(view.cellHeight, columns), level)
      }
    }

    if (isFilledOrNumber(this.props.gap)) {
      add('gap', this.toSize(this.props.gap), 'base')
    }

    return styles
  }

  /**
   * Checks whether the number of columns is automatic on any breakpoint.
   *
   * Проверяет, является ли количество колонок автоматическим на какой-либо точке перелома.
   * @returns true if automatic / true, если автоматическое
   */
  isAuto(): boolean {
    return this.props.columns === 'auto'
      || WIDGET_BREAKPOINTS.some(level => this.props.adaptive?.[level]?.columns === 'auto')
  }

  /**
   * Returns the minimum width of an automatic column.
   *
   * Возвращает минимальную ширину автоматической колонки.
   * @returns width in pixels / ширина в пикселях
   */
  getCellWidth(): number {
    return Number(this.props.cellWidth) || CELL_WIDTH
  }

  /**
   * Returns the number of columns of a level.
   *
   * Возвращает количество колонок уровня.
   * @param level adaptive level / адаптивный уровень
   * @returns number of columns, or undefined while it is not measured / количество колонок или undefined, пока оно не измерено
   */
  getColumns(level: WidgetLevel): number | undefined {
    const { columns } = this.getView(level)

    if (columns === 'auto') {
      return this.measured.value
    }

    return Math.max(1, Math.round(Number(columns)) || COLUMNS)
  }

  /**
   * Returns the limit of rows of a level.
   *
   * Возвращает ограничение строк уровня.
   * @param level adaptive level / адаптивный уровень
   * @returns number of rows, or undefined if not limited / количество строк или undefined, если не ограничено
   */
  getRows(level: WidgetLevel): number | undefined {
    const rows = Math.round(Number(this.getView(level).rows))

    return rows > 0 ? rows : undefined
  }

  /**
   * Returns the settings of a level, taking into account the narrower breakpoints.
   *
   * Возвращает настройки уровня с учётом более узких точек перелома.
   * @param level adaptive level / адаптивный уровень
   * @returns settings of the level / настройки уровня
   */
  getView(level: WidgetLevel): WidgetGridView {
    return WidgetCascade.resolve<WidgetGridView>(
      {
        columns: this.props.columns ?? COLUMNS,
        rows: this.props.rows,
        cellHeight: this.props.cellHeight
      },
      this.props.adaptive,
      level
    )
  }

  /**
   * Stores the measured number of columns.
   *
   * Сохраняет измеренное количество колонок.
   */
  apply(): void {
    this.measured.value = this.pending
  }

  /**
   * Reads the number of automatic columns.
   *
   * Считывает количество автоматических колонок.
   * @returns true if it has changed / true, если оно изменилось
   */
  measure(): boolean {
    const geometry = this.geometry()

    if (this.getView(geometry.getLevel()).columns !== 'auto') {
      return false
    }

    this.pending = geometry.getAutoColumns(this.getCellWidth())

    return this.pending !== undefined && this.pending !== this.measured.value
  }

  /**
   * Starts watching the width of the grid while the columns are automatic.
   *
   * Начинает следить за шириной сетки, пока колонки автоматические.
   */
  override readonly onMounted = (): void => {
    this.registerWatch(
      watch(
        () => [this.isAuto(), this.getCellWidth(), this.props.gap],
        this.update,
        { flush: 'post', immediate: true }
      )
    )
  }

  /**
   * Stops watching the width of the grid.
   *
   * Прекращает следить за шириной сетки.
   */
  override readonly onUnmounted = (): void => {
    ResizeObserverInstance.getInstance().unobserveAll(this.targets, this)
  }

  /**
   * Subscribes to the changes of the width again.
   *
   * Заново подписывается на изменения ширины.
   */
  protected readonly update = (): void => {
    const observer = ResizeObserverInstance.getInstance()
    const element = this.element.value

    observer.unobserveAll(this.targets, this)

    if (element && this.isAuto()) {
      observer.sync(this.targets, new Set<Element>([element]), this)
    }
  }

  /**
   * Converts the height of a row into a CSS value.
   *
   * Преобразует высоту строки в CSS-значение.
   * @param value height of a row / высота строки
   * @param columns number of columns / количество колонок
   * @returns CSS value / CSS-значение
   */
  protected toHeight(value: number | string | undefined, columns: number | undefined): string | undefined {
    if (value === 'square') {
      return columns === undefined
        ? `${this.getCellWidth()}px`
        : `var(${this.naming.getStyle('square')})`
    }

    return isFilledOrNumber(value) ? this.toSize(value) : undefined
  }

  /**
   * Adds pixels to a number without a unit.
   *
   * Добавляет пиксели к числу без единицы измерения.
   * @param value size / размер
   * @returns CSS value / CSS-значение
   */
  protected toSize(value: number | string | undefined): string {
    return Number.isFinite(Number(value)) ? `${Number(value)}px` : String(value)
  }
}
