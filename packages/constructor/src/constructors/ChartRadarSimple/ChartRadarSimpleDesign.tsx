import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartRadarSimple } from './ChartRadarSimple'
import { ChartRadarSimpleData } from './ChartRadarSimpleData'

import type { ChartRadarSimplePropsBasic } from './props'
import type {
  ChartRadarSimpleClasses,
  ChartRadarSimpleComponents,
  ChartRadarSimpleEmits,
  ChartRadarSimpleExpose,
  ChartRadarSimpleSlots
} from './types'

/**
 * ChartRadarSimpleDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartRadarSimpleDesign.
 */
export class ChartRadarSimpleDesign<
  COMP extends ChartRadarSimpleComponents,
  EXPOSE extends ChartRadarSimpleExpose,
  CLASSES extends ChartRadarSimpleClasses,
  P extends ChartRadarSimplePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartRadarSimpleEmits,
    EXPOSE,
    ChartRadarSimpleSlots,
    CLASSES,
    P
  > {
  /** ChartRadarSimple logic orchestrator / Логический оркестратор ChartRadarSimple */
  protected readonly item: ChartRadarSimple

  /**
   * Constructor for creating a ChartRadarSimpleDesign instance.
   *
   * Конструктор для создания экземпляра ChartRadarSimpleDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartRadarSimpleEmits, P>,
    ItemConstructor: typeof ChartRadarSimple = ChartRadarSimple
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
   * Renders the unified empty state web silhouette and pill badge (or custom `#empty` slot).
   *
   * Рендерит единое пустое состояние с силуэтом сетки и подписью (или слот `#empty`).
   * @returns empty state VNode array / массив VNode пустого состояния
   */
  readonly renderEmpty = (): VNode[] => {
    const content: VNode[] = []

    if (this.slots?.empty) {
      this.initSlot('empty', content, {})

      return [
        h('div', { class: this.classes?.value.empty }, content)
      ]
    }

    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const skeletonNoneClass = this.item.getSkeletonNoneClass()

    return [
      h(
        'div',
        { class: this.classes?.value.empty, role: 'status' },
        [
          h('div', {
            'class': [
              this.classes?.value.emptyWeb,
              skeletonBackgroundClass
            ],
            'aria-hidden': 'true'
          }),
          h(
            'div',
            {
              class: [
                this.classes?.value.emptyLabel,
                skeletonNoneClass
              ]
            },
            this.item.emptyText
          )
        ]
      )
    ]
  }

  /**
   * Renders the SVG radar web grid, spokes, outer axis labels, and interactive series polygons.
   *
   * Рендерит SVG-сетку радара, лучи, подписи осей и интерактивные многоугольники серий.
   * @returns visual VNode array / массив VNode визуальной области
   */
  readonly renderVisual = (): VNode[] => {
    const data = this.item.i('data')
    const axes = data.axes.value
    const levels = data.gridLevels.value
    const seriesList = data.seriesList.value
    const activeIndex = this.item.activeIndex
    const isInteractive = this.item.isInteractive()
    const isCircle = this.item.isCircleGrid()
    const showPoints = this.props.showPoints !== false
    const center = ChartRadarSimpleData.CENTER
    const size = ChartRadarSimpleData.VIEWBOX_SIZE
    const gridClass = this.classes?.value.grid
    const spokeClass = this.classes?.value.spoke
    const axisLabelClass = this.classes?.value.axisLabel
    const seriesClass = this.classes?.value.series
    const areaClass = this.classes?.value.area
    const strokeClass = this.classes?.value.stroke
    const pointClass = this.classes?.value.point
    const styleOpacity = this.item.styleOpacity
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()

    const gridNodes: VNode[] = levels.map(level => isCircle
      ? h('circle', {
          'key': level.key,
          'class': gridClass,
          'cx': center,
          'cy': center,
          'r': level.radius,
          'aria-hidden': 'true'
        })
      : h('polygon', {
          'key': level.key,
          'class': gridClass,
          'points': level.polygonPoints,
          'aria-hidden': 'true'
        }))

    const spokeNodes: VNode[] = axes.map(axis => h('line', {
      'key': `${axis.key}-spoke`,
      'class': spokeClass,
      'x1': center,
      'y1': center,
      'x2': axis.spokeX,
      'y2': axis.spokeY,
      'aria-hidden': 'true'
    }))

    const labelNodes: VNode[] = axes.map(axis => h(
      'text',
      {
        'key': `${axis.key}-label`,
        'class': axisLabelClass,
        'x': axis.labelX,
        'y': axis.labelY,
        'text-anchor': axis.textAnchor,
        'dominant-baseline': axis.dominantBaseline
      },
      axis.label
    ))

    const seriesNodes: VNode[] = seriesList.map((entry) => {
      const isActive = activeIndex === entry.index
      const isMuted = activeIndex !== undefined && !isActive
      const paletteClasses = this.item.getPaletteClasses(entry.palette)
      const children: VNode[] = [
        h('polygon', {
          class: areaClass,
          points: entry.polygonPoints
        }),
        h('polygon', {
          class: strokeClass,
          points: entry.polygonPoints
        })
      ]

      if (showPoints) {
        for (const point of entry.points) {
          children.push(h('circle', {
            key: point.key,
            class: pointClass,
            cx: point.x,
            cy: point.y,
            r: isActive ? 4 : 3
          }))
        }
      }

      return h(
        'g',
        {
          'key': entry.key,
          'class': [
            seriesClass
              ? {
                  [seriesClass]: true,
                  [`${seriesClass}--active`]: isActive,
                  [`${seriesClass}--muted`]: isMuted
                }
              : undefined,
            paletteClasses
          ],
          'style': entry.opacityFallback ? { [styleOpacity]: entry.opacityFallback } : undefined,
          'role': isInteractive ? 'button' : 'img',
          'tabindex': isInteractive ? 0 : undefined,
          'aria-label': entry.label,
          'aria-pressed': isInteractive ? String(isActive) : undefined,
          'onMouseenter': isInteractive ? () => this.item.onSeriesEnter(entry.index) : undefined,
          'onMouseleave': isInteractive ? () => this.item.onSeriesLeave() : undefined,
          'onFocus': isInteractive ? () => this.item.onSeriesEnter(entry.index) : undefined,
          'onBlur': isInteractive ? () => this.item.onSeriesLeave() : undefined,
          'onClick': isInteractive ? () => this.item.onSeriesSelect(entry.index) : undefined,
          'onKeydown': isInteractive ? (event: KeyboardEvent) => this.item.onSeriesKeydown(event, entry.index) : undefined
        },
        children
      )
    })

    return [
      h(
        'div',
        {
          class: [
            this.classes?.value.visual,
            skeletonBackgroundClass
          ]
        },
        [
          h(
            'svg',
            {
              class: this.classes?.value.svg,
              viewBox: `0 0 ${size} ${size}`,
              focusable: 'false'
            },
            [
              ...gridNodes,
              ...spokeNodes,
              ...seriesNodes,
              ...labelNodes
            ]
          )
        ]
      )
    ]
  }

  /**
   * Renders the synchronized legend list or custom `#legend` slot.
   *
   * Рендерит синхронизированную легенду или пользовательский слот `#legend`.
   * @returns legend VNode array / массив VNode легенды
   */
  readonly renderLegend = (): VNode[] => {
    const seriesList = this.item.i('data').seriesList.value

    if (this.slots?.legend) {
      const content: VNode[] = []
      this.initSlot('legend', content, {
        seriesList,
        activeIndex: this.item.activeIndex,
        selectSeries: (index: number) => this.item.onSeriesSelect(index)
      })
      return content
    }

    if (this.props.showLegend === false) {
      return []
    }

    const activeIndex = this.item.activeIndex
    const isInteractive = this.item.isInteractive()
    const legendItemClass = this.classes?.value.legendItem
    const styleOpacity = this.item.styleOpacity
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const skeletonTextClass = this.item.getSkeletonTextClass()

    return [
      h(
        'ul',
        { class: this.classes?.value.legend },
        seriesList.map((entry) => {
          const isActive = activeIndex === entry.index
          const isMuted = activeIndex !== undefined && !isActive

          return h(
            'li',
            { key: `${entry.key}-legend` },
            [
              h(
                isInteractive ? 'button' : 'div',
                {
                  'type': isInteractive ? 'button' : undefined,
                  'class': [
                    legendItemClass
                      ? {
                          [legendItemClass]: true,
                          [`${legendItemClass}--active`]: isActive,
                          [`${legendItemClass}--muted`]: isMuted
                        }
                      : undefined,
                    this.item.getPaletteClasses(entry.palette)
                  ],
                  'style': entry.opacityFallback ? { [styleOpacity]: entry.opacityFallback } : undefined,
                  'aria-pressed': isInteractive ? String(isActive) : undefined,
                  'onMouseenter': isInteractive ? () => this.item.onSeriesEnter(entry.index) : undefined,
                  'onMouseleave': isInteractive ? () => this.item.onSeriesLeave() : undefined,
                  'onFocus': isInteractive ? () => this.item.onSeriesEnter(entry.index) : undefined,
                  'onBlur': isInteractive ? () => this.item.onSeriesLeave() : undefined,
                  'onClick': isInteractive ? () => this.item.onSeriesSelect(entry.index) : undefined
                },
                [
                  h('span', {
                    'class': [this.classes?.value.legendMarker, skeletonBackgroundClass],
                    'aria-hidden': 'true'
                  }),
                  h('span', { class: [this.classes?.value.legendLabel, skeletonTextClass] }, entry.label)
                ]
              )
            ]
          )
        })
      )
    ]
  }

  /**
   * Renders either the empty state or the radar chart with legend.
   *
   * Рендерит либо пустое состояние, либо радарную диаграмму с легендой.
   * @returns content VNode array / массив VNode содержимого
   */
  readonly renderContent = (): VNode[] => {
    if (this.item.isEmpty()) {
      return this.renderEmpty()
    }

    return [
      ...this.renderVisual(),
      ...this.renderLegend()
    ]
  }

  /**
   * Initializes exposed properties.
   *
   * Инициализирует экспортируемые свойства.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return this.item.expose as EXPOSE
  }

  /**
   * Initializes class names for ChartRadarSimple.
   *
   * Инициализирует имена классов для ChartRadarSimple.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        visual: this.naming.getSubClass('visual'),
        svg: this.naming.getSubClass('svg'),
        grid: this.naming.getSubClass('grid'),
        spoke: this.naming.getSubClass('spoke'),
        axisLabel: this.naming.getSubClass('axisLabel'),
        series: this.naming.getSubClass('series'),
        area: this.naming.getSubClass('area'),
        stroke: this.naming.getSubClass('stroke'),
        point: this.naming.getSubClass('point'),
        legend: this.naming.getSubClass('legend'),
        legendItem: this.naming.getSubClass('legendItem'),
        legendMarker: this.naming.getSubClass('legendMarker'),
        legendLabel: this.naming.getSubClass('legendLabel'),
        empty: this.naming.getSubClass('empty'),
        emptyWeb: this.naming.getSubClass('emptyWeb'),
        emptyLabel: this.naming.getSubClass('emptyLabel')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartRadarSimple.
   *
   * Инициализирует стили для ChartRadarSimple.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartRadarSimple element.
   *
   * Рендерит корневой элемент ChartRadarSimple.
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
