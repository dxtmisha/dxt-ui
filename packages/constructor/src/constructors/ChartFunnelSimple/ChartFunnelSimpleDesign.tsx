import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartFunnelSimple } from './ChartFunnelSimple'

import type { ChartFunnelSimplePropsBasic } from './props'
import type {
  ChartFunnelSimpleClasses,
  ChartFunnelSimpleComponents,
  ChartFunnelSimpleEmits,
  ChartFunnelSimpleExpose,
  ChartFunnelSimpleSlots
} from './types'

/**
 * ChartFunnelSimpleDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartFunnelSimpleDesign.
 */
export class ChartFunnelSimpleDesign<
  COMP extends ChartFunnelSimpleComponents,
  EXPOSE extends ChartFunnelSimpleExpose,
  CLASSES extends ChartFunnelSimpleClasses,
  P extends ChartFunnelSimplePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartFunnelSimpleEmits,
    EXPOSE,
    ChartFunnelSimpleSlots,
    CLASSES,
    P
  > {
  /** ChartFunnelSimple logic orchestrator / Логический оркестратор ChartFunnelSimple */
  protected readonly item: ChartFunnelSimple

  /**
   * Constructor for creating a ChartFunnelSimpleDesign instance.
   *
   * Конструктор для создания экземпляра ChartFunnelSimpleDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartFunnelSimpleEmits, P>,
    ItemConstructor: typeof ChartFunnelSimple = ChartFunnelSimple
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
   * Renders tapering silhouette bars and centered label (or custom `#empty` slot).
   *
   * Рендерит сужающиеся силуэты этапов и центральную подпись (или слот `#empty`).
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

    const styleSize = this.item.styleSize
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const skeletonNoneClass = this.item.getSkeletonNoneClass()

    return [
      h(
        'div',
        { class: this.classes?.value.empty },
        [
          h(
            'div',
            {
              'class': this.classes?.value.emptyBars,
              'aria-hidden': 'true'
            },
            ChartFunnelSimple.EMPTY_BAR_SIZES.map((size, index) => h(
              'div',
              {
                key: `empty-funnel-${index}`,
                class: [
                  this.classes?.value.emptyBar,
                  skeletonBackgroundClass
                ],
                style: {
                  [styleSize]: size
                }
              }
            ))
          ),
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
   * Renders ordered funnel stages with values, conversion badges, and proportional bars.
   *
   * Рендерит этапы воронки со значениями, бейджами конверсии и пропорциональными полосами.
   * @returns stages VNode array / массив VNode этапов
   */
  readonly renderStages = (): VNode[] => {
    const stages = this.item.i('data').stages.value

    if (stages.length === 0) {
      return this.renderEmpty()
    }

    const showConversion = this.props.showConversion !== false
    const showPercent = this.props.showPercent !== false
    const styleSize = this.item.styleSize
    const styleOpacity = this.item.styleOpacity
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const skeletonTextClass = this.item.getSkeletonTextClass()
    const skeletonTextVariantClass = this.item.getSkeletonTextVariantClass()
    const skeletonNoneClass = this.item.getSkeletonNoneClass()

    return stages.map((stage) => {
      const valueText = showPercent
        ? `${stage.formattedValue} (${stage.totalPercentLabel})`
        : stage.formattedValue

      return h(
        'div',
        {
          key: stage.key,
          class: [
            this.classes?.value.item,
            this.item.getPaletteClasses(stage.palette)
          ],
          style: {
            [styleSize]: stage.widthPercent,
            ...(stage.opacityFallback ? { [styleOpacity]: stage.opacityFallback } : {})
          }
        },
        [
          h('div', { class: this.classes?.value.header }, [
            h('span', { class: [this.classes?.value.label, skeletonTextClass] }, stage.label),
            h('div', { class: this.classes?.value.meta }, [
              ...(showConversion && stage.conversionLabel
                ? [h('span', { class: [this.classes?.value.conversion, skeletonNoneClass] }, `→ ${stage.conversionLabel}`)]
                : []),
              h('span', { class: [this.classes?.value.value, skeletonTextVariantClass] }, valueText)
            ])
          ]),
          h(
            'div',
            {
              'class': this.classes?.value.track,
              'aria-hidden': 'true'
            },
            [
              h('div', {
                class: [
                  this.classes?.value.bar,
                  skeletonBackgroundClass
                ]
              })
            ]
          )
        ]
      )
    })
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
   * Initializes class names for ChartFunnelSimple.
   *
   * Инициализирует имена классов для ChartFunnelSimple.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        item: this.naming.getSubClass('item'),
        header: this.naming.getSubClass('header'),
        label: this.naming.getSubClass('label'),
        meta: this.naming.getSubClass('meta'),
        value: this.naming.getSubClass('value'),
        conversion: this.naming.getSubClass('conversion'),
        track: this.naming.getSubClass('track'),
        bar: this.naming.getSubClass('bar'),
        empty: this.naming.getSubClass('empty'),
        emptyBars: this.naming.getSubClass('emptyBars'),
        emptyBar: this.naming.getSubClass('emptyBar'),
        emptyLabel: this.naming.getSubClass('emptyLabel')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartFunnelSimple.
   *
   * Инициализирует стили для ChartFunnelSimple.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartFunnelSimple element.
   *
   * Рендерит корневой элемент ChartFunnelSimple.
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
      this.item.isRender() ? this.renderStages() : []
    )
  }
}
