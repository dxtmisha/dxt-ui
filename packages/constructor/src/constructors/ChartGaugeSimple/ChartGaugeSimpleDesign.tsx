import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartGaugeSimple } from './ChartGaugeSimple'

import type { ChartGaugeSimplePropsBasic } from './props'
import type {
  ChartGaugeSimpleClasses,
  ChartGaugeSimpleComponents,
  ChartGaugeSimpleEmits,
  ChartGaugeSimpleExpose,
  ChartGaugeSimpleSlots
} from './types'

/**
 * ChartGaugeSimpleDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartGaugeSimpleDesign.
 */
export class ChartGaugeSimpleDesign<
  COMP extends ChartGaugeSimpleComponents,
  EXPOSE extends ChartGaugeSimpleExpose,
  CLASSES extends ChartGaugeSimpleClasses,
  P extends ChartGaugeSimplePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartGaugeSimpleEmits,
    EXPOSE,
    ChartGaugeSimpleSlots,
    CLASSES,
    P
  > {
  /** ChartGaugeSimple logic orchestrator / Логический оркестратор ChartGaugeSimple */
  protected readonly item: ChartGaugeSimple

  /**
   * Constructor for creating a ChartGaugeSimpleDesign instance.
   *
   * Конструктор для создания экземпляра ChartGaugeSimpleDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartGaugeSimpleEmits, P>,
    ItemConstructor: typeof ChartGaugeSimple = ChartGaugeSimple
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
   * Renders the unified empty state ring silhouette and pill badge (or custom `#empty` slot).
   *
   * Рендерит единое пустое состояние с кольцевым силуэтом и подписью (или слот `#empty`).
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
              this.classes?.value.emptyRing,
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
   * Renders the center KPI readout or custom `#center` slot.
   *
   * Рендерит центральный показатель KPI или пользовательский слот `#center`.
   * @returns center VNode array / массив VNode центра
   */
  readonly renderCenter = (): VNode[] => {
    const content: VNode[] = []

    if (this.slots?.center) {
      this.initSlot('center', content, {
        activeRing: this.item.activeRing,
        valueText: this.item.centerDisplayValue,
        labelText: this.item.centerDisplayLabel
      })
    } else {
      const skeletonTextClass = this.item.getSkeletonTextClass()
      const skeletonTextVariantClass = this.item.getSkeletonTextVariantClass()

      content.push(
        h('span', { class: [this.classes?.value.centerValue, skeletonTextClass] }, this.item.centerDisplayValue)
      )

      if (this.item.centerDisplayLabel) {
        content.push(
          h('span', { class: [this.classes?.value.centerLabel, skeletonTextVariantClass] }, this.item.centerDisplayLabel)
        )
      }
    }

    return [
      h('div', { class: this.classes?.value.center }, content)
    ]
  }

  /**
   * Renders the SVG gauge/radial-bar arcs, tracks, targets, and center overlay.
   *
   * Рендерит SVG-дуги спидометра/кольцевого прогресса, дорожки, цели и центр.
   * @returns visual VNode array / массив VNode визуальной области
   */
  readonly renderVisual = (): VNode[] => {
    const data = this.item.i('data')
    const rings = data.rings.value
    const activeIndex = this.item.activeIndex
    const isInteractive = this.item.isInteractive()
    const trackClass = this.classes?.value.track
    const arcClass = this.classes?.value.arc
    const targetClass = this.classes?.value.target
    const styleOpacity = this.item.styleOpacity
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const svgChildren: VNode[] = []

    for (const ring of rings) {
      const isActive = activeIndex === ring.index
      const isMuted = activeIndex !== undefined && !isActive
      const paletteClasses = this.item.getPaletteClasses(ring.palette)

      svgChildren.push(h('path', {
        'key': `${ring.key}-track`,
        'class': trackClass,
        'd': ring.trackPath,
        'stroke-width': ring.strokeWidth,
        'aria-hidden': 'true'
      }))

      if (ring.valuePath) {
        svgChildren.push(h('path', {
          'key': `${ring.key}-arc`,
          'class': [
            arcClass
              ? {
                  [arcClass]: true,
                  [`${arcClass}--active`]: isActive,
                  [`${arcClass}--muted`]: isMuted
                }
              : undefined,
            paletteClasses
          ],
          'd': ring.valuePath,
          'stroke-width': ring.strokeWidth,
          'style': ring.opacityFallback ? { [styleOpacity]: ring.opacityFallback } : undefined,
          'role': isInteractive ? 'button' : 'img',
          'tabindex': isInteractive ? 0 : undefined,
          'aria-label': `${ring.label ? `${ring.label}: ` : ''}${ring.formattedValue} (${ring.percentLabel})`,
          'aria-pressed': isInteractive ? String(isActive) : undefined,
          'onMouseenter': isInteractive ? () => this.item.onRingEnter(ring.index) : undefined,
          'onMouseleave': isInteractive ? () => this.item.onRingLeave() : undefined,
          'onFocus': isInteractive ? () => this.item.onRingEnter(ring.index) : undefined,
          'onBlur': isInteractive ? () => this.item.onRingLeave() : undefined,
          'onClick': isInteractive ? () => this.item.onRingSelect(ring.index) : undefined,
          'onKeydown': isInteractive ? (event: KeyboardEvent) => this.item.onRingKeydown(event, ring.index) : undefined
        }))
      }

      if (ring.targetLine) {
        svgChildren.push(h('line', {
          'key': `${ring.key}-target`,
          'class': targetClass,
          'x1': ring.targetLine[0],
          'y1': ring.targetLine[1],
          'x2': ring.targetLine[2],
          'y2': ring.targetLine[3],
          'aria-hidden': 'true'
        }))
      }
    }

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
              viewBox: data.viewBox,
              focusable: 'false'
            },
            svgChildren
          ),
          ...this.renderCenter()
        ]
      )
    ]
  }

  /**
   * Renders the synchronized legend list for multi-ring radial bars or custom `#legend` slot.
   *
   * Рендерит синхронизированную легенду для многокольцевого прогресса или слот `#legend`.
   * @returns legend VNode array / массив VNode легенды
   */
  readonly renderLegend = (): VNode[] => {
    const rings = this.item.i('data').rings.value

    if (this.slots?.legend) {
      const content: VNode[] = []
      this.initSlot('legend', content, {
        rings,
        activeIndex: this.item.activeIndex,
        selectRing: (index: number) => this.item.onRingSelect(index)
      })
      return content
    }

    if (!this.item.isShowLegend()) {
      return []
    }

    const activeIndex = this.item.activeIndex
    const isInteractive = this.item.isInteractive()
    const legendItemClass = this.classes?.value.legendItem
    const styleOpacity = this.item.styleOpacity
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const skeletonTextClass = this.item.getSkeletonTextClass()
    const skeletonTextVariantClass = this.item.getSkeletonTextVariantClass()

    return [
      h(
        'ul',
        { class: this.classes?.value.legend },
        rings.map((ring) => {
          const isActive = activeIndex === ring.index
          const isMuted = activeIndex !== undefined && !isActive

          return h(
            'li',
            { key: `${ring.key}-legend` },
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
                    this.item.getPaletteClasses(ring.palette)
                  ],
                  'style': ring.opacityFallback ? { [styleOpacity]: ring.opacityFallback } : undefined,
                  'aria-pressed': isInteractive ? String(isActive) : undefined,
                  'onMouseenter': isInteractive ? () => this.item.onRingEnter(ring.index) : undefined,
                  'onMouseleave': isInteractive ? () => this.item.onRingLeave() : undefined,
                  'onFocus': isInteractive ? () => this.item.onRingEnter(ring.index) : undefined,
                  'onBlur': isInteractive ? () => this.item.onRingLeave() : undefined,
                  'onClick': isInteractive ? () => this.item.onRingSelect(ring.index) : undefined
                },
                [
                  h('span', {
                    'class': [this.classes?.value.legendMarker, skeletonBackgroundClass],
                    'aria-hidden': 'true'
                  }),
                  h('span', { class: [this.classes?.value.legendLabel, skeletonTextClass] }, ring.label),
                  h('span', { class: [this.classes?.value.legendValue, skeletonTextVariantClass] }, ring.formattedValue)
                ]
              )
            ]
          )
        })
      )
    ]
  }

  /**
   * Renders either the empty state or the gauge visual with legend.
   *
   * Рендерит либо пустое состояние, либо спидометр с легендой.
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
   * Initializes class names for ChartGaugeSimple.
   *
   * Инициализирует имена классов для ChartGaugeSimple.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        visual: this.naming.getSubClass('visual'),
        svg: this.naming.getSubClass('svg'),
        track: this.naming.getSubClass('track'),
        arc: this.naming.getSubClass('arc'),
        target: this.naming.getSubClass('target'),
        center: this.naming.getSubClass('center'),
        centerValue: this.naming.getSubClass('centerValue'),
        centerLabel: this.naming.getSubClass('centerLabel'),
        legend: this.naming.getSubClass('legend'),
        legendItem: this.naming.getSubClass('legendItem'),
        legendMarker: this.naming.getSubClass('legendMarker'),
        legendLabel: this.naming.getSubClass('legendLabel'),
        legendValue: this.naming.getSubClass('legendValue'),
        empty: this.naming.getSubClass('empty'),
        emptyRing: this.naming.getSubClass('emptyRing'),
        emptyLabel: this.naming.getSubClass('emptyLabel')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartGaugeSimple.
   *
   * Инициализирует стили для ChartGaugeSimple.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartGaugeSimple element.
   *
   * Рендерит корневой элемент ChartGaugeSimple.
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
