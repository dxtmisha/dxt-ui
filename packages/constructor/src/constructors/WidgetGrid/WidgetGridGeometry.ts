import type { Ref } from 'vue'
import { isDomRuntime } from '@dxtmisha/functional-basic'
import type { DesignName } from '@dxtmisha/functional'

import { WIDGET_LEVELS } from '../Widget'

import type { WidgetLevel } from '../Widget'
import type {
  WidgetGridBox,
  WidgetGridCell,
  WidgetGridMetrics
} from './basicTypes'

/**
 * Reads the geometry of the widget grid from the DOM and converts pixels into cells.
 *
 * Читает геометрию сетки виджетов из DOM и переводит пиксели в ячейки.
 */
export class WidgetGridGeometry {
  /**
   * Constructor.
   *
   * Конструктор.
   * @param element root element of the grid / корневой элемент сетки
   * @param naming component naming helper / помощник именования компонента
   */
  constructor(
    protected readonly element: Ref<HTMLElement | undefined>,
    protected readonly naming: DesignName
  ) {
  }

  /**
   * Calculates how many automatic columns fit into the width of the grid, as CSS `auto-fill` does.
   * The computed template is not read, because it also counts the columns which widgets add outside the grid.
   *
   * Вычисляет, сколько автоматических колонок помещается в ширину сетки, так же как CSS `auto-fill`.
   * Вычисленный шаблон не читается, так как он учитывает и колонки, добавленные виджетами за краем сетки.
   * @param cellWidth minimum width of a column in pixels / минимальная ширина колонки в пикселях
   * @returns number of columns, or undefined while the grid has no width / количество колонок или undefined, пока у сетки нет ширины
   */
  getAutoColumns(cellWidth: number): number | undefined {
    const body = this.getBody()

    if (!body || !isDomRuntime()) {
      return undefined
    }

    const style = getComputedStyle(body)
    const padding = style.boxSizing === 'border-box'
      ? (Number.parseFloat(style.paddingLeft) || 0) + (Number.parseFloat(style.paddingRight) || 0)
      : 0
    const width = Number.parseFloat(style.width) - padding

    if (!(width > 0)) {
      return undefined
    }

    const gap = Number.parseFloat(style.columnGap) || 0

    return Math.max(1, Math.floor((width + gap) / (Math.min(cellWidth, width) + gap)))
  }

  /**
   * Returns the body of the grid, which contains the widgets.
   *
   * Возвращает тело сетки, содержащее виджеты.
   * @returns body element / элемент тела
   */
  getBody(): HTMLElement | undefined {
    const name = this.naming.getSubClass('body')

    return this.getChildren(this.element.value)
      .find(item => item.classList.contains(name))
  }

  /**
   * Returns the place and size of a rendered widget in cells.
   *
   * Возвращает место и размер отрисованного виджета в ячейках.
   * @param metrics sizes of the cells / размеры ячеек
   * @param element widget element / элемент виджета
   * @returns rectangle in cells / прямоугольник в ячейках
   */
  getBox(metrics: WidgetGridMetrics, element: HTMLElement): WidgetGridBox {
    const rect = element.getBoundingClientRect()
    const start = metrics.isRtl ? metrics.rect.right - rect.right : rect.left - metrics.rect.left
    const size = this.getSize(metrics, rect.width, rect.height)

    return {
      value: element.dataset.value ?? '',
      ...this.getNearestCell(metrics, start, rect.top - metrics.rect.top),
      width: size.x,
      height: size.y
    }
  }

  /**
   * Returns the cell under the point.
   *
   * Возвращает ячейку под точкой.
   * @param metrics sizes of the cells / размеры ячеек
   * @param clientX horizontal position in the window / горизонтальное положение в окне
   * @param clientY vertical position in the window / вертикальное положение в окне
   * @returns cell / ячейка
   */
  getCell(metrics: WidgetGridMetrics, clientX: number, clientY: number): WidgetGridCell {
    return {
      x: this.toCell(this.getStart(metrics, clientX), metrics.columnWidth, metrics.columnGap, metrics.columns - 1),
      y: this.toCell(clientY - metrics.rect.top, metrics.rowHeight, metrics.rowGap)
    }
  }

  /**
   * Returns the cell nearest to the corner of a dragged widget.
   *
   * Возвращает ячейку, ближайшую к углу перетаскиваемого виджета.
   * @param metrics sizes of the cells / размеры ячеек
   * @param start distance from the start side of the grid / расстояние от начальной стороны сетки
   * @param top distance from the top of the grid / расстояние от верха сетки
   * @returns cell / ячейка
   */
  getNearestCell(metrics: WidgetGridMetrics, start: number, top: number): WidgetGridCell {
    return {
      x: Math.max(0, Math.round(start / (metrics.columnWidth + metrics.columnGap))),
      y: Math.max(0, Math.round(top / (metrics.rowHeight + metrics.rowGap)))
    }
  }

  /**
   * Returns the breakpoint which is active now. It is written by the container queries into the CSS mark.
   *
   * Возвращает активную сейчас точку перелома. Её записывают container-запросы в CSS-метку.
   * @returns active level / активный уровень
   */
  getLevel(): WidgetLevel {
    const body = this.getBody()

    if (body && isDomRuntime()) {
      const mark = getComputedStyle(body).getPropertyValue(this.naming.getStyle('adaptive')).trim()

      return WIDGET_LEVELS.find(level => level === mark) ?? 'base'
    }

    return 'base'
  }

  /**
   * Measures the sizes of the cells.
   *
   * Измеряет размеры ячеек.
   * @returns sizes of the cells, or undefined before the render / размеры ячеек или undefined до отрисовки
   */
  getMetrics(): WidgetGridMetrics | undefined {
    const body = this.getBody()

    if (!body || !isDomRuntime()) {
      return undefined
    }

    const style = getComputedStyle(body)
    const columns = this.toTracks(style.gridTemplateColumns)

    if (columns.length === 0) {
      return undefined
    }

    const columnWidth = columns[0] as number

    return {
      columns: columns.length,
      columnWidth,
      rowHeight: this.toTracks(style.gridTemplateRows)[0]
        || Number.parseFloat(style.gridAutoRows)
        || columnWidth,
      columnGap: Number.parseFloat(style.columnGap) || 0,
      rowGap: Number.parseFloat(style.rowGap) || 0,
      rect: body.getBoundingClientRect(),
      isRtl: style.direction === 'rtl'
    }
  }

  /**
   * Converts a size in pixels into the nearest number of cells.
   *
   * Переводит размер в пикселях в ближайшее количество ячеек.
   * @param metrics sizes of the cells / размеры ячеек
   * @param width width in pixels / ширина в пикселях
   * @param height height in pixels / высота в пикселях
   * @returns size in cells, at least one / размер в ячейках, не меньше одной
   */
  getSize(metrics: WidgetGridMetrics, width: number, height: number): WidgetGridCell {
    return {
      x: Math.max(1, Math.round((width + metrics.columnGap) / (metrics.columnWidth + metrics.columnGap))),
      y: Math.max(1, Math.round((height + metrics.rowGap) / (metrics.rowHeight + metrics.rowGap)))
    }
  }

  /**
   * Returns the distance from the start side of the grid to the point.
   *
   * Возвращает расстояние от начальной стороны сетки до точки.
   * @param metrics sizes of the cells / размеры ячеек
   * @param clientX horizontal position in the window / горизонтальное положение в окне
   * @returns distance in pixels / расстояние в пикселях
   */
  getStart(metrics: WidgetGridMetrics, clientX: number): number {
    return metrics.isRtl ? metrics.rect.right - clientX : clientX - metrics.rect.left
  }

  /**
   * Returns the widget element by its identifier. Widgets of nested grids are ignored.
   *
   * Возвращает элемент виджета по идентификатору. Виджеты вложенных сеток не учитываются.
   * @param value identifier of the widget / идентификатор виджета
   * @returns widget element / элемент виджета
   */
  getWidget(value: string): HTMLElement | undefined {
    return this.getChildren(this.getBody())
      .find(item => item.dataset.value === value)
  }

  /**
   * Returns the widget of this grid which contains the given element.
   *
   * Возвращает виджет этой сетки, содержащий указанный элемент.
   * @param target element inside the grid / элемент внутри сетки
   * @returns widget element / элемент виджета
   */
  getWidgetByTarget(target: EventTarget | null | undefined): HTMLElement | undefined {
    const body = this.getBody()

    if (!body || !isDomRuntime() || !(target instanceof Element)) {
      return undefined
    }

    let element: Element | null = target

    while (element && element.parentElement !== body) {
      element = element.parentElement
    }

    return element instanceof HTMLElement && element.dataset.value !== undefined
      ? element
      : undefined
  }

  /**
   * Returns the HTML children of an element.
   *
   * Возвращает дочерние HTML-элементы.
   * @param element parent element / родительский элемент
   * @returns list of the children / список дочерних элементов
   */
  protected getChildren(element: HTMLElement | undefined): HTMLElement[] {
    return element
      ? Array.from(element.children) as HTMLElement[]
      : []
  }

  /**
   * Converts a distance into the number of the cell.
   *
   * Переводит расстояние в номер ячейки.
   * @param distance distance from the start / расстояние от начала
   * @param size size of a cell / размер ячейки
   * @param gap gap between cells / промежуток между ячейками
   * @param limit last allowed cell / последняя допустимая ячейка
   * @returns number of the cell / номер ячейки
   */
  protected toCell(distance: number, size: number, gap: number, limit?: number): number {
    const cell = Math.max(0, Math.floor((distance + gap / 2) / (size + gap)))

    return limit === undefined ? cell : Math.min(cell, limit)
  }

  /**
   * Converts the computed list of grid tracks into pixels.
   *
   * Преобразует вычисленный список треков сетки в пиксели.
   * @param value computed value of the template / вычисленное значение шаблона
   * @returns sizes of the tracks / размеры треков
   */
  protected toTracks(value: string): number[] {
    return value
      .split(' ')
      .map(item => Number.parseFloat(item))
      .filter(item => Number.isFinite(item))
  }
}
