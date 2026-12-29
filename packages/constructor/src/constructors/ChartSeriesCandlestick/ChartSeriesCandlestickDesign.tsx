import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartSeriesCandlestick } from './ChartSeriesCandlestick'

import type { ChartSeriesCandlestickPropsBasic } from './props'
import type {
  ChartSeriesCandlestickClasses,
  ChartSeriesCandlestickComponents,
  ChartSeriesCandlestickEmits,
  ChartSeriesCandlestickExpose,
  ChartSeriesCandlestickSlots
} from './types'

/**
 * ChartSeriesCandlestickDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartSeriesCandlestickDesign.
 */
export class ChartSeriesCandlestickDesign<
  COMP extends ChartSeriesCandlestickComponents,
  EXPOSE extends ChartSeriesCandlestickExpose,
  CLASSES extends ChartSeriesCandlestickClasses,
  P extends ChartSeriesCandlestickPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartSeriesCandlestickEmits,
    EXPOSE,
    ChartSeriesCandlestickSlots,
    CLASSES,
    P
  > {
  /** ChartSeriesCandlestick logic orchestrator / Логический оркестратор ChartSeriesCandlestick */
  protected readonly item: ChartSeriesCandlestick

  /**
   * Constructor for creating a ChartSeriesCandlestickDesign instance.
   *
   * Конструктор для создания экземпляра ChartSeriesCandlestickDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartSeriesCandlestickEmits, P>,
    ItemConstructor: typeof ChartSeriesCandlestick = ChartSeriesCandlestick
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
   * Renders SVG OHLC candle groups with wicks and bodies.
   *
   * Рендерит SVG-группы свечей OHLC с фитилями и телами.
   * @returns SVG VNode array / массив VNode слоя SVG
   */
  readonly renderSvg = (): VNode[] => {
    const itemsHelper = this.item.i('items')
    const list = itemsHelper.items.value

    if (list.length === 0 || !itemsHelper.hasViewBox()) {
      return []
    }

    const itemClass = this.classes?.value.item
    const wickClass = this.classes?.value.wick
    const bodyClass = this.classes?.value.body
    const seriesName = this.item.seriesName
    const wickWidth = itemsHelper.wickWidth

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
        list.map(candle => h(
          'g',
          {
            'key': candle.key,
            'class': [
              itemClass
                ? {
                    [itemClass]: true,
                    [`${itemClass}--${candle.status}`]: true,
                    [`${itemClass}--focus`]: candle.isFocus
                  }
                : undefined,
              this.item.getPaletteClasses(candle.palette)
            ],
            'data-chart-focus': seriesName,
            'data-chart-value': String(candle.valueByAxis)
          },
          [
            h('line', {
              'class': wickClass,
              'x1': candle.wickX1,
              'y1': candle.wickY1,
              'x2': candle.wickX2,
              'y2': candle.wickY2,
              'stroke-width': wickWidth
            }),
            h('rect', {
              class: bodyClass,
              x: candle.bodyX,
              y: candle.bodyY,
              width: candle.bodyWidth,
              height: candle.bodyHeight,
              rx: candle.radius,
              ry: candle.radius
            })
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
   * Initializes class names for ChartSeriesCandlestick.
   *
   * Инициализирует имена классов для ChartSeriesCandlestick.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        svg: this.naming.getSubClass('svg'),
        item: this.naming.getSubClass('item'),
        wick: this.naming.getSubClass('wick'),
        body: this.naming.getSubClass('body')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartSeriesCandlestick.
   *
   * Инициализирует стили для ChartSeriesCandlestick.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartSeriesCandlestick element.
   *
   * Рендерит корневой элемент ChartSeriesCandlestick.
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
