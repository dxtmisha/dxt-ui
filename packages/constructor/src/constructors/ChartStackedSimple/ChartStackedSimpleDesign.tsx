import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartStackedSimple } from './ChartStackedSimple'

import type { ChartStackedSimplePropsBasic } from './props'
import type {
  ChartStackedSimpleClasses,
  ChartStackedSimpleComponents,
  ChartStackedSimpleEmits,
  ChartStackedSimpleExpose,
  ChartStackedSimpleSlots
} from './types'

/**
 * ChartStackedSimpleDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartStackedSimpleDesign.
 */
export class ChartStackedSimpleDesign<
  COMP extends ChartStackedSimpleComponents,
  EXPOSE extends ChartStackedSimpleExpose,
  CLASSES extends ChartStackedSimpleClasses,
  P extends ChartStackedSimplePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartStackedSimpleEmits,
    EXPOSE,
    ChartStackedSimpleSlots,
    CLASSES,
    P
  > {
  /** ChartStackedSimple logic orchestrator / Логический оркестратор ChartStackedSimple */
  protected readonly item: ChartStackedSimple

  /**
   * Constructor for creating a ChartStackedSimpleDesign instance.
   *
   * Конструктор для создания экземпляра ChartStackedSimpleDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartStackedSimpleEmits, P>,
    ItemConstructor: typeof ChartStackedSimple = ChartStackedSimple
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
   * Renders the empty state silhouette track and centered label (or `#empty` slot).
   *
   * Рендерит пустое состояние с полосой-силуэтом и центральной подписью (или слот `#empty`).
   * @returns empty state VNode array / массив VNode пустого состояния
   */
  readonly renderEmpty = (): VNode[] => {
    const content: VNode[] = []

    if (this.slots?.empty) {
      this.initSlot('empty', content)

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
              this.classes?.value.emptyTrack,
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
   * Renders the horizontal 100% proportional segmented bar track.
   *
   * Рендерит горизонтальную 100% составную полосу сегментов.
   * @returns track VNode array / массив VNode полосы
   */
  readonly renderTrack = (): VNode[] => {
    const segments = this.item.i('data').segments.value
    const activeIndex = this.item.activeIndex
    const isInteractive = this.item.isInteractive()
    const segmentClass = this.classes?.value.segment
    const activeClass = this.naming.getStatusClass('active')
    const mutedClass = this.naming.getStatusClass('muted')
    const styleSize = this.item.styleSize
    const styleOpacity = this.item.styleOpacity
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()

    return [
      h(
        'div',
        { class: this.classes?.value.track },
        segments.map((segment) => {
          const isActive = activeIndex === segment.index
          const isMuted = activeIndex !== undefined && !isActive

          return h(
            isInteractive ? 'button' : 'div',
            {
              'key': segment.key,
              'type': isInteractive ? 'button' : undefined,
              'class': [
                segmentClass,
                this.item.getPaletteClasses(segment.palette),
                isActive ? activeClass : undefined,
                isMuted ? mutedClass : undefined,
                skeletonBackgroundClass
              ],
              'style': {
                [styleSize]: segment.widthPercent,
                ...(segment.opacityFallback ? { [styleOpacity]: segment.opacityFallback } : {})
              },
              'aria-label': `${segment.label}: ${segment.formattedValue} (${segment.percentLabel})`,
              'aria-pressed': isInteractive ? String(isActive) : undefined,
              'onMouseenter': isInteractive ? () => this.item.onSegmentEnter(segment.index) : undefined,
              'onMouseleave': isInteractive ? () => this.item.onSegmentLeave() : undefined,
              'onFocus': isInteractive ? () => this.item.onSegmentEnter(segment.index) : undefined,
              'onBlur': isInteractive ? () => this.item.onSegmentLeave() : undefined,
              'onClick': isInteractive ? () => this.item.onSegmentSelect(segment.index) : undefined,
              'onKeydown': isInteractive ? (event: KeyboardEvent) => this.item.onSegmentKeydown(event, segment.index) : undefined
            }
          )
        })
      )
    ]
  }

  /**
   * Renders the synchronized legend below the stacked bar (or `#legend` slot).
   *
   * Рендерит синхронизированную легенду под составной полосой (или слот `#legend`).
   * @returns legend VNode array / массив VNode легенды
   */
  readonly renderLegend = (): VNode[] => {
    const segments = this.item.i('data').segments.value

    if (this.slots?.legend) {
      const content: VNode[] = []
      this.initSlot('legend', content, {
        segments,
        activeIndex: this.item.activeIndex,
        selectSegment: (index: number) => this.item.onSegmentSelect(index)
      })
      return content
    }

    if (this.props.showLegend === false) {
      return []
    }

    const activeIndex = this.item.activeIndex
    const isInteractive = this.item.isInteractive()
    const showPercent = this.props.showPercent !== false
    const showValues = this.props.showValues !== false
    const activeClass = this.naming.getStatusClass('active')
    const mutedClass = this.naming.getStatusClass('muted')
    const styleOpacity = this.item.styleOpacity
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const skeletonTextClass = this.item.getSkeletonTextClass()
    const skeletonTextVariantClass = this.item.getSkeletonTextVariantClass()

    return [
      h(
        'ul',
        { class: this.classes?.value.legend },
        segments.map((segment) => {
          const isActive = activeIndex === segment.index
          const isMuted = activeIndex !== undefined && !isActive
          let valueText = ''

          if (showValues && showPercent) {
            valueText = `${segment.formattedValue} (${segment.percentLabel})`
          } else if (showPercent) {
            valueText = segment.percentLabel
          } else if (showValues) {
            valueText = segment.formattedValue
          }

          return h(
            'li',
            { key: `${segment.key}-legend` },
            [
              h(
                isInteractive ? 'button' : 'div',
                {
                  'type': isInteractive ? 'button' : undefined,
                  'class': [
                    this.classes?.value.legendItem,
                    this.item.getPaletteClasses(segment.palette),
                    isActive ? activeClass : undefined,
                    isMuted ? mutedClass : undefined
                  ],
                  'style': segment.opacityFallback ? { [styleOpacity]: segment.opacityFallback } : undefined,
                  'aria-pressed': isInteractive ? String(isActive) : undefined,
                  'onMouseenter': isInteractive ? () => this.item.onSegmentEnter(segment.index) : undefined,
                  'onMouseleave': isInteractive ? () => this.item.onSegmentLeave() : undefined,
                  'onFocus': isInteractive ? () => this.item.onSegmentEnter(segment.index) : undefined,
                  'onBlur': isInteractive ? () => this.item.onSegmentLeave() : undefined,
                  'onClick': isInteractive ? () => this.item.onSegmentSelect(segment.index) : undefined
                },
                [
                  h('span', {
                    'class': [this.classes?.value.legendMarker, skeletonBackgroundClass],
                    'aria-hidden': 'true'
                  }),
                  h('span', { class: [this.classes?.value.legendLabel, skeletonTextClass] }, segment.label),
                  ...(valueText
                    ? [h('span', { class: [this.classes?.value.legendValue, skeletonTextVariantClass] }, valueText)]
                    : [])
                ]
              )
            ]
          )
        })
      )
    ]
  }

  /**
   * Renders either the empty state or the stacked bar with legend.
   *
   * Рендерит либо пустое состояние, либо составную полосу с легендой.
   * @returns content VNode array / массив VNode содержимого
   */
  readonly renderContent = (): VNode[] => {
    if (this.item.isEmpty()) {
      return this.renderEmpty()
    }

    return [
      ...this.renderTrack(),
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
   * Initializes class names for ChartStackedSimple.
   *
   * Инициализирует имена классов для ChartStackedSimple.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        track: this.naming.getSubClass('track'),
        segment: this.naming.getSubClass('segment'),
        legend: this.naming.getSubClass('legend'),
        legendItem: this.naming.getSubClass('legendItem'),
        legendMarker: this.naming.getSubClass('legendMarker'),
        legendLabel: this.naming.getSubClass('legendLabel'),
        legendValue: this.naming.getSubClass('legendValue'),
        empty: this.naming.getSubClass('empty'),
        emptyTrack: this.naming.getSubClass('emptyTrack'),
        emptyLabel: this.naming.getSubClass('emptyLabel')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartStackedSimple.
   *
   * Инициализирует стили для ChartStackedSimple.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartStackedSimple element.
   *
   * Рендерит корневой элемент ChartStackedSimple.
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
