import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartSeriesWaterfall } from './ChartSeriesWaterfall'

import type { ChartSeriesWaterfallPropsBasic } from './props'
import type {
  ChartSeriesWaterfallClasses,
  ChartSeriesWaterfallComponents,
  ChartSeriesWaterfallEmits,
  ChartSeriesWaterfallExpose,
  ChartSeriesWaterfallSlots
} from './types'

/**
 * ChartSeriesWaterfallDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartSeriesWaterfallDesign.
 */
export class ChartSeriesWaterfallDesign<
  COMP extends ChartSeriesWaterfallComponents,
  EXPOSE extends ChartSeriesWaterfallExpose,
  CLASSES extends ChartSeriesWaterfallClasses,
  P extends ChartSeriesWaterfallPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartSeriesWaterfallEmits,
    EXPOSE,
    ChartSeriesWaterfallSlots,
    CLASSES,
    P
  > {
  /** ChartSeriesWaterfall logic orchestrator / Логический оркестратор ChartSeriesWaterfall */
  protected readonly item: ChartSeriesWaterfall

  /**
   * Constructor for creating a ChartSeriesWaterfallDesign instance.
   *
   * Конструктор для создания экземпляра ChartSeriesWaterfallDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartSeriesWaterfallEmits, P>,
    ItemConstructor: typeof ChartSeriesWaterfall = ChartSeriesWaterfall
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
   * Renders SVG waterfall bars and dashed bridge connectors.
   *
   * Рендерит SVG-столбцы waterfall и пунктирные соединительные линии.
   * @returns SVG VNode array / массив VNode слоя SVG
   */
  readonly renderSvg = (): VNode[] => {
    const itemsHelper = this.item.i('items')
    const bars = itemsHelper.items.value

    if (bars.length === 0 || !itemsHelper.hasViewBox()) {
      return []
    }

    const connectors = itemsHelper.connectors.value
    const barClass = this.classes?.value.bar
    const connectorClass = this.classes?.value.connector
    const seriesName = this.item.seriesName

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
        [
          ...connectors.map(connector => h('line', {
            key: connector.key,
            class: connectorClass,
            x1: connector.x1,
            y1: connector.y1,
            x2: connector.x2,
            y2: connector.y2
          })),
          ...bars.map(bar => h('rect', {
            'key': bar.key,
            'class': [
              barClass
                ? {
                    [barClass]: true,
                    [`${barClass}--${bar.status}`]: true,
                    [`${barClass}--focus`]: bar.isFocus
                  }
                : undefined,
              this.item.getPaletteClasses(bar.palette)
            ],
            'x': bar.x,
            'y': bar.y,
            'width': bar.width,
            'height': bar.height,
            'rx': bar.radius,
            'ry': bar.radius,
            'data-chart-focus': seriesName,
            'data-chart-value': String(bar.valueByAxis)
          }))
        ]
      )
    ]
  }

  /**
   * Renders positioned delta and total labels near waterfall bars.
   *
   * Рендерит позиционированные подписи изменений и итогов рядом со столбцами waterfall.
   * @returns labels layer VNode array / массив VNode слоя подписей
   */
  readonly renderLabels = (): VNode[] => {
    const labels = this.item.i('labels').itemsList.value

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
              labelClass
                ? {
                    [labelClass]: true,
                    [`${labelClass}--${entry.status}`]: true
                  }
                : undefined,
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
   * Initializes class names for ChartSeriesWaterfall.
   *
   * Инициализирует имена классов для ChartSeriesWaterfall.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        svg: this.naming.getSubClass('svg'),
        bar: this.naming.getSubClass('bar'),
        connector: this.naming.getSubClass('connector'),
        labels: this.naming.getSubClass('labels'),
        label: this.naming.getSubClass('label')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartSeriesWaterfall.
   *
   * Инициализирует стили для ChartSeriesWaterfall.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartSeriesWaterfall element.
   *
   * Рендерит корневой элемент ChartSeriesWaterfall.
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
