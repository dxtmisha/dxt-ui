import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartSeriesBar } from './ChartSeriesBar'

import type { ChartSeriesBarPropsBasic } from './props'
import type {
  ChartSeriesBarClasses,
  ChartSeriesBarComponents,
  ChartSeriesBarEmits,
  ChartSeriesBarExpose,
  ChartSeriesBarSlots
} from './types'

/**
 * ChartSeriesBarDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartSeriesBarDesign.
 */
export class ChartSeriesBarDesign<
  COMP extends ChartSeriesBarComponents,
  EXPOSE extends ChartSeriesBarExpose,
  CLASSES extends ChartSeriesBarClasses,
  P extends ChartSeriesBarPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartSeriesBarEmits,
    EXPOSE,
    ChartSeriesBarSlots,
    CLASSES,
    P
  > {
  /** ChartSeriesBar logic orchestrator / Логический оркестратор ChartSeriesBar */
  protected readonly item: ChartSeriesBar

  /**
   * Constructor for creating a ChartSeriesBarDesign instance.
   *
   * Конструктор для создания экземпляра ChartSeriesBarDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartSeriesBarEmits, P>,
    ItemConstructor: typeof ChartSeriesBar = ChartSeriesBar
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
   * Renders SVG gradient definitions when gradient bar fill style is active.
   *
   * Рендерит SVG-определение градиента при активном градиентном стиле столбцов.
   * @returns defs virtual nodes / виртуальные узлы defs
   */
  readonly renderDefs = (): VNode[] => {
    const gradient = this.item.callInstance('gradient', item => item.isActive() ? item : undefined)

    if (!gradient) {
      return []
    }

    const isDirectionX = this.item.i('context').getDirection() === 'x'
    const stopStartClass = isDirectionX
      ? this.classes?.value.gradientStopStart
      : this.classes?.value.gradientStopEnd
    const stopEndClass = isDirectionX
      ? this.classes?.value.gradientStopEnd
      : this.classes?.value.gradientStopStart

    return [
      h('defs', {}, [
        h(
          'linearGradient',
          {
            id: gradient.barGradientId,
            class: this.classes?.value.gradient,
            gradientTransform: gradient.gradientTransform
          },
          [
            h('stop', { class: stopStartClass, offset: '0%' }),
            h('stop', { class: stopEndClass, offset: '100%' })
          ]
        )
      ])
    ]
  }

  /**
   * Renders SVG bars and optional connector ribbons.
   *
   * Рендерит SVG-столбцы и необязательные соединительные ленты.
   * @returns SVG VNode array / массив SVG VNode
   */
  readonly renderSvg = (): VNode[] => {
    const context = this.item.i('context')
    const itemsController = this.item.i('items')
    const bars = itemsController.items.value
    const itemClass = this.classes?.value.item
    const trackClass = this.classes?.value.track
    const isShowTrack = this.item.isShowTrack()
    const styleX = this.naming.getStyle('x')
    const styleY = this.naming.getStyle('y')
    const styleSize = this.naming.getStyle('size')
    const styleClip = this.naming.getStyle('clip')
    const gradientId = this.item.callInstance('gradient', item => item.isActive() ? item.barGradientId : undefined)
    const gradientFill = gradientId ? `url(#${gradientId})` : undefined

    const trackNodes: VNode[] = isShowTrack
      ? bars.map(bar => h('rect', {
          'key': `${bar.id}-track`,
          'class': trackClass,
          'aria-hidden': 'true',
          'style': {
            [styleX]: bar.x,
            [styleY]: bar.y
          }
        }))
      : []

    const children: VNode[] = [
      ...this.renderDefs(),
      ...trackNodes,
      ...bars.map(bar => h('rect', {
        'key': bar.id,
        'class': [
          itemClass
            ? {
                [itemClass]: true,
                [`${itemClass}--start`]: bar.isStart,
                [`${itemClass}--end`]: bar.isEnd,
                [`${itemClass}--minMax`]: bar.isMinMax,
                [`${itemClass}--negative`]: bar.isNegative,
                [`${itemClass}--focus`]: bar.isFocus
              }
            : undefined,
          this.item.getPaletteClasses(bar.item.palette)
        ],
        'data-chart-focus': bar.name,
        'data-chart-value': String(bar.item.valueByAxis),
        'fill': bar.item.palette ? undefined : gradientFill,
        'style': {
          [styleX]: bar.x,
          [styleY]: bar.y,
          [styleSize]: bar.size,
          [styleClip]: `-${bar.clip}px`,
          ...(!bar.item.palette && gradientFill ? { fill: gradientFill } : {})
        }
      }))
    ]

    const connectors = this.item.callInstanceArray('connectors', item => item.items.value)

    if (connectors.length > 0) {
      const connectorClass = this.classes?.value.connector
      const styleConnectorClip = this.naming.getStyle('connectorClip')

      children.push(
        h(
          'g',
          { class: this.classes?.value.connectors },
          connectors.map(connector => h('polygon', {
            key: connector.key,
            class: connectorClass
              ? {
                  [connectorClass]: true,
                  [`${connectorClass}--start`]: connector.isStart,
                  [`${connectorClass}--end`]: connector.isEnd
                }
              : undefined,
            points: connector.points,
            style: {
              [styleConnectorClip]: connector.clip
            }
          }))
        )
      )
    }

    return [
      h(
        'svg',
        {
          class: this.classes?.value.svg,
          viewBox: itemsController.hasViewBox() ? context.getViewBox() : undefined,
          preserveAspectRatio: 'none'
        },
        children
      )
    ]
  }

  /**
   * Renders HTML value labels positioned next to visible bars.
   *
   * Рендерит HTML-подписи значений рядом с видимыми столбцами.
   * @returns labels VNode array / массив VNode подписей
   */
  readonly renderLabels = (): VNode[] => {
    const items = this.item.i('labels').items.value.filter(label => label.isVisible)

    if (items.length === 0) {
      return []
    }

    const labelClass = this.classes?.value.label
    const styleX = this.naming.getStyle('labelX')
    const styleY = this.naming.getStyle('labelY')

    return [
      h(
        'div',
        { class: this.classes?.value.labels },
        items.map(label => h(
          'span',
          {
            'key': label.key,
            'class': [
              labelClass
                ? {
                    [labelClass]: true,
                    [`${labelClass}--negative`]: label.isNegative
                  }
                : undefined,
              this.item.getPaletteClasses(label.palette)
            ],
            'data-chart-label': 'true',
            'data-chart-label-priority': label.priority ? 'true' : undefined,
            'style': {
              [styleX]: label.percentX,
              [styleY]: label.percentY
            }
          },
          label.label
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
   * Initializes class names for ChartSeriesBar.
   *
   * Инициализирует имена классов для ChartSeriesBar.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        svg: this.naming.getSubClass('svg'),
        gradient: this.naming.getSubClass('gradient'),
        gradientStopStart: this.naming.getSubClass('gradientStopStart'),
        gradientStopEnd: this.naming.getSubClass('gradientStopEnd'),
        track: this.naming.getSubClass('track'),
        item: this.naming.getSubClass('item'),
        connectors: this.naming.getSubClass('connectors'),
        connector: this.naming.getSubClass('connector'),
        labels: this.naming.getSubClass('labels'),
        label: this.naming.getSubClass('label')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartSeriesBar.
   *
   * Инициализирует стили для ChartSeriesBar.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return this.item.styles
  }

  /**
   * Renders the root ChartSeriesBar element.
   *
   * Рендерит корневой элемент ChartSeriesBar.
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
