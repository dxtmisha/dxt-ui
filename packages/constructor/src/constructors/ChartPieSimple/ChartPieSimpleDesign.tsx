import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartPieSimple } from './ChartPieSimple'
import { ChartPieSimpleData } from './ChartPieSimpleData'

import type { ChartPieSimplePropsBasic } from './props'
import type {
  ChartPieSimpleClasses,
  ChartPieSimpleComponents,
  ChartPieSimpleEmits,
  ChartPieSimpleExpose,
  ChartPieSimpleSlots
} from './types'

/**
 * ChartPieSimpleDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartPieSimpleDesign.
 */
export class ChartPieSimpleDesign<
  COMP extends ChartPieSimpleComponents,
  EXPOSE extends ChartPieSimpleExpose,
  CLASSES extends ChartPieSimpleClasses,
  P extends ChartPieSimplePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartPieSimpleEmits,
    EXPOSE,
    ChartPieSimpleSlots,
    CLASSES,
    P
  > {
  /** ChartPieSimple logic orchestrator / Логический оркестратор ChartPieSimple */
  protected readonly item: ChartPieSimple

  /**
   * Constructor for creating a ChartPieSimpleDesign instance.
   *
   * Конструктор для создания экземпляра ChartPieSimpleDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartPieSimpleEmits, P>,
    ItemConstructor: typeof ChartPieSimple = ChartPieSimple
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
   * Renders the empty state silhouette ring and centered label (or custom `#empty` slot).
   *
   * Рендерит пустое состояние с кольцевым силуэтом и центральной подписью (или слот `#empty`).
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
   * Renders the optional donut center summary or `#center` slot.
   *
   * Рендерит опциональный центр кольцевой диаграммы или слот `#center`.
   * @returns center VNode array / массив VNode центра
   */
  readonly renderCenter = (): VNode[] => {
    const hasSlot = Boolean(this.slots?.center)

    if (!this.item.isDonut() && !hasSlot) {
      return []
    }

    const data = this.item.i('data')
    const content: VNode[] = []

    if (hasSlot) {
      this.initSlot('center', content, {
        activeSlice: this.item.activeSlice,
        total: data.total,
        formattedTotal: data.formattedTotal.value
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
   * Renders the SVG pie/donut visual container with interactive slices and center overlay.
   *
   * Рендерит визуальный контейнер SVG круговой/кольцевой диаграммы с сегментами и центром.
   * @returns visual container VNode array / массив VNode визуальной части
   */
  readonly renderVisual = (): VNode[] => {
    const slices = this.item.i('data').slices.value
    const activeIndex = this.item.activeIndex
    const isInteractive = this.item.isInteractive()
    const sliceClass = this.classes?.value.slice
    const activeClass = this.naming.getStatusClass('active')
    const mutedClass = this.naming.getStatusClass('muted')
    const styleOffsetX = this.item.styleOffsetX
    const styleOffsetY = this.item.styleOffsetY
    const styleOpacity = this.item.styleOpacity
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const size = ChartPieSimpleData.VIEWBOX_SIZE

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
            slices.map((slice) => {
              const isActive = activeIndex === slice.index
              const isMuted = activeIndex !== undefined && !isActive

              return h('path', {
                'key': slice.key,
                'class': [
                  sliceClass,
                  this.item.getPaletteClasses(slice.palette),
                  isActive ? activeClass : undefined,
                  isMuted ? mutedClass : undefined
                ],
                'd': slice.path,
                'style': {
                  [styleOffsetX]: String(slice.offsetX),
                  [styleOffsetY]: String(slice.offsetY),
                  ...(slice.opacityFallback ? { [styleOpacity]: slice.opacityFallback } : {})
                },
                'role': isInteractive ? 'button' : 'img',
                'tabindex': isInteractive ? 0 : undefined,
                'aria-label': `${slice.label}: ${slice.formattedValue} (${slice.percentLabel})`,
                'aria-pressed': isInteractive ? String(isActive) : undefined,
                'onMouseenter': isInteractive ? () => this.item.onSliceEnter(slice.index) : undefined,
                'onMouseleave': isInteractive ? () => this.item.onSliceLeave() : undefined,
                'onFocus': isInteractive ? () => this.item.onSliceEnter(slice.index) : undefined,
                'onBlur': isInteractive ? () => this.item.onSliceLeave() : undefined,
                'onClick': isInteractive ? () => this.item.onSliceSelect(slice.index) : undefined,
                'onKeydown': isInteractive ? (event: KeyboardEvent) => this.item.onSliceKeydown(event, slice.index) : undefined
              })
            })
          ),
          ...this.renderCenter()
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
    const slices = this.item.i('data').slices.value

    if (this.slots?.legend) {
      const content: VNode[] = []
      this.initSlot('legend', content, {
        slices,
        activeIndex: this.item.activeIndex,
        selectSlice: (index: number) => this.item.onSliceSelect(index)
      })
      return content
    }

    if (this.props.showLegend === false) {
      return []
    }

    const activeIndex = this.item.activeIndex
    const isInteractive = this.item.isInteractive()
    const showPercent = this.props.showPercent !== false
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
        slices.map((slice) => {
          const isActive = activeIndex === slice.index
          const isMuted = activeIndex !== undefined && !isActive
          const valueText = showPercent ? `${slice.formattedValue} (${slice.percentLabel})` : slice.formattedValue

          return h(
            'li',
            { key: `${slice.key}-legend` },
            [
              h(
                isInteractive ? 'button' : 'div',
                {
                  'type': isInteractive ? 'button' : undefined,
                  'class': [
                    this.classes?.value.legendItem,
                    this.item.getPaletteClasses(slice.palette),
                    isActive ? activeClass : undefined,
                    isMuted ? mutedClass : undefined
                  ],
                  'style': slice.opacityFallback ? { [styleOpacity]: slice.opacityFallback } : undefined,
                  'aria-pressed': isInteractive ? String(isActive) : undefined,
                  'onMouseenter': isInteractive ? () => this.item.onSliceEnter(slice.index) : undefined,
                  'onMouseleave': isInteractive ? () => this.item.onSliceLeave() : undefined,
                  'onFocus': isInteractive ? () => this.item.onSliceEnter(slice.index) : undefined,
                  'onBlur': isInteractive ? () => this.item.onSliceLeave() : undefined,
                  'onClick': isInteractive ? () => this.item.onSliceSelect(slice.index) : undefined
                },
                [
                  h('span', {
                    'class': [this.classes?.value.legendMarker, skeletonBackgroundClass],
                    'aria-hidden': 'true'
                  }),
                  h('span', { class: [this.classes?.value.legendLabel, skeletonTextClass] }, slice.label),
                  h('span', { class: [this.classes?.value.legendValue, skeletonTextVariantClass] }, valueText)
                ]
              )
            ]
          )
        })
      )
    ]
  }

  /**
   * Renders either the empty state or the pie visual with legend.
   *
   * Рендерит либо пустое состояние, либо диаграмму с легендой.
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
   * Initializes class names for ChartPieSimple.
   *
   * Инициализирует имена классов для ChartPieSimple.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        visual: this.naming.getSubClass('visual'),
        svg: this.naming.getSubClass('svg'),
        slice: this.naming.getSubClass('slice'),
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
   * Initializes styles for ChartPieSimple.
   *
   * Инициализирует стили для ChartPieSimple.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartPieSimple element.
   *
   * Рендерит корневой элемент ChartPieSimple.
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
