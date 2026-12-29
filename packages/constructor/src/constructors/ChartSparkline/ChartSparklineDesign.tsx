import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartSparkline } from './ChartSparkline'

import type { ChartSparklinePropsBasic } from './props'
import type {
  ChartSparklineClasses,
  ChartSparklineComponents,
  ChartSparklineEmits,
  ChartSparklineExpose,
  ChartSparklineSlots
} from './types'

/**
 * ChartSparklineDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartSparklineDesign.
 */
export class ChartSparklineDesign<
  COMP extends ChartSparklineComponents,
  EXPOSE extends ChartSparklineExpose,
  CLASSES extends ChartSparklineClasses,
  P extends ChartSparklinePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartSparklineEmits,
    EXPOSE,
    ChartSparklineSlots,
    CLASSES,
    P
  > {
  /** ChartSparkline logic orchestrator / Логический оркестратор ChartSparkline */
  protected readonly item: ChartSparkline

  /**
   * Constructor for creating a ChartSparklineDesign instance.
   *
   * Конструктор для создания экземпляра ChartSparklineDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartSparklineEmits, P>,
    ItemConstructor: typeof ChartSparkline = ChartSparkline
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
   * Renders the subtle dashed empty baseline when no finite points exist.
   *
   * Рендерит аккуратную пунктирную базовую линию при отсутствии данных.
   * @returns empty state VNode array / массив VNode пустого состояния
   */
  readonly renderEmpty = (): VNode[] => {
    return [
      h(
        'div',
        {
          'class': this.classes?.value.empty,
          'aria-hidden': 'true'
        },
        [
          h('span', { class: this.classes?.value.emptyLine })
        ]
      )
    ]
  }

  /**
   * Renders proportional mini bars for `variant="bar"`.
   *
   * Рендерит пропорциональные мини-столбцы для `variant="bar"`.
   * @returns bar container VNode array / массив VNode контейнера столбцов
   */
  readonly renderBars = (): VNode[] => {
    const items = this.item.i('data').items.value
    const styleSize = this.item.styleSize
    const barClass = this.classes?.value.bar
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()

    return [
      h(
        'div',
        {
          'class': this.classes?.value.bars,
          'aria-hidden': 'true'
        },
        items.map(entry => h(
          'span',
          {
            key: entry.key,
            class: [
              barClass,
              this.item.getPaletteClasses(entry.palette),
              skeletonBackgroundClass
            ],
            style: {
              [styleSize]: entry.barHeightPercent
            }
          }
        ))
      )
    ]
  }

  /**
   * Renders SVG line, optional area gradient fill, and highlighted points.
   *
   * Рендерит SVG-линию, опциональную градиентную заливку и выделенные точки.
   * @returns SVG VNode array / массив VNode SVG
   */
  readonly renderSvg = (): VNode[] => {
    const data = this.item.i('data')
    const linePath = data.linePath.value
    const areaPath = data.areaPath.value
    const highlighted = data.highlightedPoints.value
    const isArea = this.item.isArea()
    const gradientId = this.item.callInstance('gradient', item => item.id)
    const gradientFillUrl = this.item.callInstance('gradient', item => item.fillUrl)
    const children: VNode[] = []

    if (isArea && gradientId && areaPath) {
      children.push(
        h('defs', [
          h(
            'linearGradient',
            {
              id: gradientId,
              class: this.classes?.value.gradient,
              x1: '0',
              y1: '0',
              x2: '0',
              y2: '1'
            },
            [
              h('stop', { offset: '0%' }),
              h('stop', { offset: '100%' })
            ]
          )
        ]),
        h('path', {
          class: this.classes?.value.area,
          d: areaPath,
          fill: gradientFillUrl
        })
      )
    }

    if (linePath) {
      children.push(
        h('path', {
          class: this.classes?.value.path,
          d: linePath
        })
      )
    }

    highlighted.forEach((point) => {
      children.push(
        h('circle', {
          key: `${point.key}-dot`,
          class: this.classes?.value.point,
          cx: point.x,
          cy: point.y,
          r: 2.5
        })
      )
    })

    return [
      h(
        'svg',
        {
          'class': this.classes?.value.svg,
          'viewBox': data.getViewBox(),
          'preserveAspectRatio': 'none',
          'aria-hidden': 'true',
          'focusable': 'false'
        },
        children
      )
    ]
  }

  /**
   * Renders active sparkline visualization (empty, bar, or SVG line/area).
   *
   * Рендерит текущее представление спарклайна (пустое, столбцы или SVG линия/область).
   * @returns content VNode array / массив VNode содержимого
   */
  readonly renderContent = (): VNode[] => {
    if (this.item.isEmpty()) {
      return this.renderEmpty()
    }

    if (this.item.isBar()) {
      return this.renderBars()
    }

    return this.renderSvg()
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
   * Initializes class names for ChartSparkline.
   *
   * Инициализирует имена классов для ChartSparkline.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        svg: this.naming.getSubClass('svg'),
        gradient: this.naming.getSubClass('gradient'),
        area: this.naming.getSubClass('area'),
        path: this.naming.getSubClass('path'),
        bars: this.naming.getSubClass('bars'),
        bar: this.naming.getSubClass('bar'),
        point: this.naming.getSubClass('point'),
        empty: this.naming.getSubClass('empty'),
        emptyLine: this.naming.getSubClass('emptyLine')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartSparkline.
   *
   * Инициализирует стили для ChartSparkline.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartSparkline element.
   *
   * Рендерит корневой элемент ChartSparkline.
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
      this.item.isRender() ? this.renderContent() : []
    )
  }
}
