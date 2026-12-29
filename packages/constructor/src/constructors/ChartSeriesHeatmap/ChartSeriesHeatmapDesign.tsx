import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartSeriesHeatmap } from './ChartSeriesHeatmap'

import type { ChartSeriesHeatmapPropsBasic } from './props'
import type {
  ChartSeriesHeatmapClasses,
  ChartSeriesHeatmapComponents,
  ChartSeriesHeatmapEmits,
  ChartSeriesHeatmapExpose,
  ChartSeriesHeatmapSlots
} from './types'

/**
 * ChartSeriesHeatmapDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartSeriesHeatmapDesign.
 */
export class ChartSeriesHeatmapDesign<
  COMP extends ChartSeriesHeatmapComponents,
  EXPOSE extends ChartSeriesHeatmapExpose,
  CLASSES extends ChartSeriesHeatmapClasses,
  P extends ChartSeriesHeatmapPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartSeriesHeatmapEmits,
    EXPOSE,
    ChartSeriesHeatmapSlots,
    CLASSES,
    P
  > {
  /** ChartSeriesHeatmap logic orchestrator / Логический оркестратор ChartSeriesHeatmap */
  protected readonly item: ChartSeriesHeatmap

  /**
   * Constructor for creating a ChartSeriesHeatmapDesign instance.
   *
   * Конструктор для создания экземпляра ChartSeriesHeatmapDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartSeriesHeatmapEmits, P>,
    ItemConstructor: typeof ChartSeriesHeatmap = ChartSeriesHeatmap
  ) {
    super(
      name,
      props,
      options
    )

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Renders the SVG matrix of intensity-shaded heatmap cells.
   *
   * Рендерит SVG-матрицу ячеек тепловой карты с интенсивностью заливки.
   * @returns SVG VNode array / массив VNode слоя SVG
   */
  readonly renderSvg = (): VNode[] => {
    const cellsHelper = this.item.i('cells')
    const items = cellsHelper.items.value

    if (items.length === 0 || !cellsHelper.hasViewBox()) {
      return []
    }

    const cellClass = this.classes?.value.cell
    const seriesName = this.item.seriesName

    return [
      h(
        'svg',
        {
          'class': this.classes?.value.svg,
          'viewBox': cellsHelper.viewBox,
          'preserveAspectRatio': 'none',
          'aria-hidden': 'true',
          'focusable': 'false'
        },
        items.map(cell => h('rect', {
          'key': cell.key,
          'class': [
            cellClass
              ? {
                  [cellClass]: true,
                  [`${cellClass}--focus`]: cell.isFocus
                }
              : undefined,
            this.item.getPaletteClasses(cell.palette)
          ],
          'x': cell.x,
          'y': cell.y,
          'width': cell.width,
          'height': cell.height,
          'rx': cell.radius,
          'ry': cell.radius,
          'fill-opacity': cell.fillOpacity,
          'data-chart-focus': seriesName,
          'data-chart-value': String(cell.valueByAxis)
        }))
      )
    ]
  }

  /**
   * Renders centered cell value labels.
   *
   * Рендерит центрированные подписи значений ячеек.
   * @returns labels layer VNode array / массив VNode слоя подписей
   */
  readonly renderLabels = (): VNode[] => {
    const labels = this.item.i('labels').items.value

    if (labels.length === 0) {
      return []
    }

    const styleX = this.item.styleX
    const styleY = this.item.styleY
    const labelClass = this.classes?.value.label

    return [
      h(
        'div',
        { class: this.classes?.value.labels },
        labels.map(entry => h(
          'span',
          {
            'key': entry.key,
            'class': [
              labelClass,
              this.item.getPaletteClasses(entry.palette)
            ],
            'data-priority': entry.priority ? 'true' : undefined,
            'style': {
              [styleX]: entry.percentX,
              [styleY]: entry.percentY
            }
          },
          entry.label
        ))
      )
    ]
  }

  /**
   * Initializes exposed properties.
   *
   * Инициализирует экспортируемые свойства.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
  }

  /**
   * Initializes class names for ChartSeriesHeatmap.
   *
   * Инициализирует имена классов для ChartSeriesHeatmap.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        svg: this.naming.getSubClass('svg'),
        cell: this.naming.getSubClass('cell'),
        labels: this.naming.getSubClass('labels'),
        label: this.naming.getSubClass('label')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartSeriesHeatmap.
   *
   * Инициализирует стили для ChartSeriesHeatmap.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartSeriesHeatmap element.
   *
   * Рендерит корневой элемент ChartSeriesHeatmap.
   * @returns root VNode / корневой VNode
   */
  protected initRender(): VNode {
    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.renderSvg(),
        ...this.renderLabels()
      ]
    )
  }
}
