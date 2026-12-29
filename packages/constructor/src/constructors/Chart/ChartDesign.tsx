import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Chart } from './Chart'

import type { ChartPropsBasic } from './props'
import type {
  ChartClasses,
  ChartComponents,
  ChartEmits,
  ChartExpose,
  ChartSlots
} from './types'

/**
 * ChartDesign rendering and composition class.
 * Assembles the CSS Grid skeleton connecting background grid, X/Y axes, interactive canvas,
 * data-driven or slot-composed series, tooltip, and legend.
 *
 * Класс рендеринга и композиции ChartDesign.
 * Собирает CSS Grid-каркас, объединяющий фоновую сетку, оси X/Y, интерактивную область,
 * серии из данных или слотов, подсказку и легенду.
 */
export class ChartDesign<
  COMP extends ChartComponents,
  EXPOSE extends ChartExpose,
  CLASSES extends ChartClasses,
  P extends ChartPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartEmits,
    EXPOSE,
    ChartSlots,
    CLASSES,
    P
  > {
  /** Chart logic orchestrator / Логический оркестратор Chart */
  protected readonly item: Chart

  /**
   * Constructor for creating a ChartDesign instance.
   *
   * Конструктор для создания экземпляра ChartDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartEmits, P>,
    ItemConstructor: typeof Chart = Chart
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
   * Renders the top spacer row preserving vertical label clearance.
   *
   * Рендерит верхний отступ для свободного пространства над графиком.
   * @returns top spacer VNode array / массив VNode верхнего отступа
   */
  readonly renderTop = (): VNode[] => {
    return [
      h('div', {
        'class': this.classes?.value.top,
        'aria-hidden': 'true'
      })
    ]
  }

  /**
   * Renders the X-axis area using either the `axisX` slot or registered ChartAxis component.
   *
   * Рендерит область оси X через слот `axisX` или зарегистрированный компонент ChartAxis.
   * @returns X-axis VNode array / массив VNode оси X
   */
  readonly renderAxisX = (): VNode[] => {
    if (!this.item.isShowAxisX()) {
      return []
    }

    const content: VNode[] = []

    if (this.slots?.axisX) {
      this.initSlot('axisX', content, {})
    } else {
      content.push(...this.item.callInstanceArray('chartAxisX', item => item.render()))
    }

    if (content.length === 0) {
      return []
    }

    return [
      h('div', { class: this.classes?.value.axisX }, content)
    ]
  }

  /**
   * Renders the Y-axis area using either the `axisY` slot or registered ChartAxis component.
   *
   * Рендерит область оси Y через слот `axisY` или зарегистрированный компонент ChartAxis.
   * @returns Y-axis VNode array / массив VNode оси Y
   */
  readonly renderAxisY = (): VNode[] => {
    if (!this.item.isShowAxisY()) {
      return []
    }

    const content: VNode[] = []

    if (this.slots?.axisY) {
      this.initSlot('axisY', content, {})
    } else {
      content.push(...this.item.callInstanceArray('chartAxisY', item => item.render()))
    }

    if (content.length === 0) {
      return []
    }

    return [
      h('div', { class: this.classes?.value.axisY }, content)
    ]
  }

  /**
   * Renders the background grid layer using either the `grid` slot or registered ChartGrid component.
   *
   * Рендерит фоновую сетку через слот `grid` или зарегистрированный компонент ChartGrid.
   * @returns grid VNode array / массив VNode сетки
   */
  readonly renderGrid = (): VNode[] => {
    const content: VNode[] = []

    if (this.slots?.grid) {
      this.initSlot('grid', content, {})
    } else {
      content.push(...this.item.callInstanceArray('chartGrid', item => item.render()))
    }

    return content
  }

  /**
   * Renders series layers from either the `default` slot or normalized `props.data`.
   *
   * Рендерит слои серий из слота `default` или нормализованных данных `props.data`.
   * @returns series VNode array / массив VNode серий
   */
  readonly renderSeries = (): VNode[] => {
    const content: VNode[] = []

    if (this.slots?.default) {
      this.initSlot('default', content, {})
      return content
    }

    if (!this.item.i('size').isReady()) {
      return content
    }

    for (const entry of this.item.i('series').list.value) {
      let rendered: VNode | undefined

      switch (entry.resolvedType) {
        case 'bar':
          rendered = this.item.callInstance(
            'chartSeriesBar',
            include => include.renderItem(entry, this.props.seriesAttrs, {
              labelVisibility: this.props.labelVisibility
            })
          )
          break
        case 'boxplot':
          rendered = this.item.callInstance(
            'chartSeriesBoxplot',
            include => include.renderItem(entry, this.props.seriesAttrs)
          )
          break
        case 'candlestick':
          rendered = this.item.callInstance(
            'chartSeriesCandlestick',
            include => include.renderItem(entry, this.props.seriesAttrs)
          )
          break
        case 'heatmap':
          rendered = this.item.callInstance(
            'chartSeriesHeatmap',
            include => include.renderItem(entry, this.props.seriesAttrs, {
              labelVisibility: this.props.labelVisibility
            })
          )
          break
        case 'lollipop':
          rendered = this.item.callInstance(
            'chartSeriesLollipop',
            include => include.renderItem(entry, this.props.seriesAttrs, {
              labelVisibility: this.props.labelVisibility
            })
          )
          break
        case 'range':
          rendered = this.item.callInstance(
            'chartSeriesRange',
            include => include.renderItem(entry, this.props.seriesAttrs)
          )
          break
        case 'reference':
          rendered = this.item.callInstance(
            'chartReferenceLine',
            include => include.renderItem(entry, this.props.seriesAttrs)
          )
          break
        case 'scatter':
          rendered = this.item.callInstance(
            'chartSeriesScatter',
            include => include.renderItem(entry, this.props.seriesAttrs, {
              labelVisibility: this.props.labelVisibility
            })
          )
          break
        case 'waterfall':
          rendered = this.item.callInstance(
            'chartSeriesWaterfall',
            include => include.renderItem(entry, this.props.seriesAttrs, {
              labelVisibility: this.props.labelVisibility
            })
          )
          break
        default:
          rendered = this.item.callInstance(
            'chartSeriesLine',
            include => include.renderItem(entry, this.props.seriesAttrs, {
              labelVisibility: this.props.labelVisibility,
              pointVisibility: this.props.pointVisibility
            })
          )
          break
      }

      if (rendered) {
        content.push(rendered)
      }
    }

    return content
  }

  /**
   * Renders the tooltip layer using either the `tooltip` slot or registered ChartTooltip component.
   *
   * Рендерит слой подсказки через слот `tooltip` или зарегистрированный компонент ChartTooltip.
   * @returns tooltip VNode array / массив VNode подсказки
   */
  readonly renderTooltip = (): VNode[] => {
    const content: VNode[] = []

    if (this.slots?.tooltip) {
      this.initSlot('tooltip', content, {})
    } else {
      content.push(...this.item.callInstanceArray('chartTooltip', item => item.render()))
    }

    return content
  }

  /**
   * Renders the unified empty state silhouette and centered badge (or custom `#empty` slot).
   *
   * Рендерит единое пустое состояние с пунктирной линией и подписью по центру (или слот `#empty`).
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
        { class: this.classes?.value.empty },
        [
          h('span', {
            'class': [
              this.classes?.value.emptyLine,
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
   * Renders the interactive canvas container housing grid, series, empty overlay, and tooltip layers.
   *
   * Рендерит интерактивный контейнер области графика с сеткой, сериями, пустым состоянием и подсказкой.
   * @returns canvas VNode array / массив VNode области графика
   */
  readonly renderCanvas = (): VNode[] => {
    const isReady = this.item.i('size').isReady()
    const isEmpty = this.item.isEmpty()
    const hasSlotContent = Boolean(this.slots?.default)

    return [
      h(
        'div',
        mergeProps(
          this.item.canvasBinds,
          {
            ref: this.item.canvasElement,
            class: this.classes?.value.canvas
          }
        ),
        [
          ...(isReady ? this.renderGrid() : []),
          ...(isReady || hasSlotContent ? this.renderSeries() : []),
          ...(isEmpty ? this.renderEmpty() : []),
          ...(isReady && !isEmpty ? this.renderTooltip() : [])
        ]
      )
    ]
  }

  /**
   * Renders the legend area using either the `legend` slot or registered ChartLegend component.
   *
   * Рендерит область легенды через слот `legend` или зарегистрированный компонент ChartLegend.
   * @returns legend VNode array / массив VNode легенды
   */
  readonly renderLegend = (): VNode[] => {
    const content: VNode[] = []

    if (this.slots?.legend) {
      this.initSlot('legend', content, {})
    } else if (this.props.showLegend) {
      content.push(...this.item.callInstanceArray('chartLegend', item => item.render()))
    }

    if (content.length === 0) {
      return []
    }

    return [
      h('div', { class: this.classes?.value.legend }, content)
    ]
  }

  /**
   * Renders the CSS Grid layout body uniting all chart regions.
   *
   * Рендерит контейнер CSS Grid, объединяющий все области графика.
   * @returns body VNode / VNode контейнера тела
   */
  readonly renderBody = (): VNode => {
    return h(
      'div',
      { class: this.classes?.value.body },
      [
        ...this.renderTop(),
        ...this.renderAxisY(),
        ...this.renderCanvas(),
        ...this.renderAxisX(),
        ...this.renderLegend()
      ]
    )
  }

  /**
   * Initializes exposed API methods.
   *
   * Инициализирует экспортируемые методы API.
   * @returns exposed API object / объект экспортируемого API
   */
  protected initExpose(): EXPOSE {
    return this.item.expose as EXPOSE
  }

  /**
   * Initializes class names for Chart.
   *
   * Инициализирует имена классов для Chart.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        body: this.naming.getSubClass('body'),
        top: this.naming.getSubClass('top'),
        axisX: this.naming.getSubClass('axisX'),
        axisY: this.naming.getSubClass('axisY'),
        canvas: this.naming.getSubClass('canvas'),
        empty: this.naming.getSubClass('empty'),
        emptyLine: this.naming.getSubClass('emptyLine'),
        emptyLabel: this.naming.getSubClass('emptyLabel'),
        legend: this.naming.getSubClass('legend')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for Chart.
   *
   * Инициализирует стили для Chart.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root Chart element.
   *
   * Рендерит корневой элемент Chart.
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
      this.item.isRender() ? [this.renderBody()] : []
    )
  }
}
