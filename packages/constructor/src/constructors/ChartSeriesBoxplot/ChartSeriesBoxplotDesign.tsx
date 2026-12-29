import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartSeriesBoxplot } from './ChartSeriesBoxplot'

import type { ChartSeriesBoxplotPropsBasic } from './props'
import type {
  ChartSeriesBoxplotClasses,
  ChartSeriesBoxplotComponents,
  ChartSeriesBoxplotEmits,
  ChartSeriesBoxplotExpose,
  ChartSeriesBoxplotSlots
} from './types'

/**
 * ChartSeriesBoxplotDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartSeriesBoxplotDesign.
 */
export class ChartSeriesBoxplotDesign<
  COMP extends ChartSeriesBoxplotComponents,
  EXPOSE extends ChartSeriesBoxplotExpose,
  CLASSES extends ChartSeriesBoxplotClasses,
  P extends ChartSeriesBoxplotPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartSeriesBoxplotEmits,
    EXPOSE,
    ChartSeriesBoxplotSlots,
    CLASSES,
    P
  > {
  /** ChartSeriesBoxplot logic orchestrator / Логический оркестратор ChartSeriesBoxplot */
  protected readonly item: ChartSeriesBoxplot

  /**
   * Constructor for creating a ChartSeriesBoxplotDesign instance.
   *
   * Конструктор для создания экземпляра ChartSeriesBoxplotDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartSeriesBoxplotEmits, P>,
    ItemConstructor: typeof ChartSeriesBoxplot = ChartSeriesBoxplot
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
   * Renders SVG box-and-whisker groups with whiskers, caps, IQR boxes, median lines, and outliers.
   *
   * Рендерит SVG-группы boxplot с усами, засечками, ящиками IQR, медианами и выбросами.
   * @returns SVG VNode array / массив VNode слоя SVG
   */
  readonly renderSvg = (): VNode[] => {
    const itemsHelper = this.item.i('items')
    const list = itemsHelper.items.value

    if (list.length === 0 || !itemsHelper.hasViewBox()) {
      return []
    }

    const itemClass = this.classes?.value.item
    const whiskerClass = this.classes?.value.whisker
    const capClass = this.classes?.value.cap
    const boxClass = this.classes?.value.box
    const medianClass = this.classes?.value.median
    const outlierClass = this.classes?.value.outlier
    const seriesName = this.item.seriesName
    const strokeWidth = itemsHelper.strokeWidth

    return [
      h(
        'svg',
        {
          'class': this.classes?.value.svg,
          'viewBox': itemsHelper.viewBox,
          'preserveAspectRatio': 'none',
          'aria-hidden': 'true',
          'focusable': 'false'
        },
        list.map(entry => h(
          'g',
          {
            'key': entry.key,
            'class': [
              itemClass
                ? {
                    [itemClass]: true,
                    [`${itemClass}--focus`]: entry.isFocus
                  }
                : undefined,
              this.item.getPaletteClasses(entry.palette)
            ],
            'data-chart-focus': seriesName,
            'data-chart-value': String(entry.valueByAxis)
          },
          [
            h('line', {
              'class': whiskerClass,
              'x1': entry.lowerWhisker[0],
              'y1': entry.lowerWhisker[1],
              'x2': entry.lowerWhisker[2],
              'y2': entry.lowerWhisker[3],
              'stroke-width': strokeWidth
            }),
            h('line', {
              'class': whiskerClass,
              'x1': entry.upperWhisker[0],
              'y1': entry.upperWhisker[1],
              'x2': entry.upperWhisker[2],
              'y2': entry.upperWhisker[3],
              'stroke-width': strokeWidth
            }),
            h('line', {
              'class': capClass,
              'x1': entry.lowerCap[0],
              'y1': entry.lowerCap[1],
              'x2': entry.lowerCap[2],
              'y2': entry.lowerCap[3],
              'stroke-width': strokeWidth
            }),
            h('line', {
              'class': capClass,
              'x1': entry.upperCap[0],
              'y1': entry.upperCap[1],
              'x2': entry.upperCap[2],
              'y2': entry.upperCap[3],
              'stroke-width': strokeWidth
            }),
            h('rect', {
              'class': boxClass,
              'x': entry.boxX,
              'y': entry.boxY,
              'width': entry.boxWidth,
              'height': entry.boxHeight,
              'rx': entry.radius,
              'ry': entry.radius,
              'stroke-width': strokeWidth
            }),
            h('line', {
              'class': medianClass,
              'x1': entry.medianLine[0],
              'y1': entry.medianLine[1],
              'x2': entry.medianLine[2],
              'y2': entry.medianLine[3],
              'stroke-width': strokeWidth * 1.4
            }),
            ...entry.outliers.map(outlier => h('circle', {
              key: outlier.key,
              class: outlierClass,
              cx: outlier.cx,
              cy: outlier.cy,
              r: outlier.r
            }))
          ]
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
   * Initializes class names for ChartSeriesBoxplot.
   *
   * Инициализирует имена классов для ChartSeriesBoxplot.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        svg: this.naming.getSubClass('svg'),
        item: this.naming.getSubClass('item'),
        whisker: this.naming.getSubClass('whisker'),
        cap: this.naming.getSubClass('cap'),
        box: this.naming.getSubClass('box'),
        median: this.naming.getSubClass('median'),
        outlier: this.naming.getSubClass('outlier')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartSeriesBoxplot.
   *
   * Инициализирует стили для ChartSeriesBoxplot.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartSeriesBoxplot element.
   *
   * Рендерит корневой элемент ChartSeriesBoxplot.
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
        ...this.renderSvg()
      ]
    )
  }
}
