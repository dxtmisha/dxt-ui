import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartBulletSimple } from './ChartBulletSimple'

import type { ChartBulletSimplePropsBasic } from './props'
import type {
  ChartBulletSimpleClasses,
  ChartBulletSimpleComponents,
  ChartBulletSimpleEmits,
  ChartBulletSimpleExpose,
  ChartBulletSimpleSlots
} from './types'

/**
 * ChartBulletSimpleDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartBulletSimpleDesign.
 */
export class ChartBulletSimpleDesign<
  COMP extends ChartBulletSimpleComponents,
  EXPOSE extends ChartBulletSimpleExpose,
  CLASSES extends ChartBulletSimpleClasses,
  P extends ChartBulletSimplePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartBulletSimpleEmits,
    EXPOSE,
    ChartBulletSimpleSlots,
    CLASSES,
    P
  > {
  /** ChartBulletSimple logic orchestrator / Логический оркестратор ChartBulletSimple */
  protected readonly item: ChartBulletSimple

  /**
   * Constructor for creating a ChartBulletSimpleDesign instance.
   *
   * Конструктор для создания экземпляра ChartBulletSimpleDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartBulletSimpleEmits, P>,
    ItemConstructor: typeof ChartBulletSimple = ChartBulletSimple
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
   * Renders the empty state silhouette track, dashed target marker, and centered label (or `#empty` slot).
   *
   * Рендерит пустое состояние с полосой-силуэтом, маркером цели и подписью (или слот `#empty`).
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
        { class: this.classes?.value.empty },
        [
          h(
            'div',
            {
              'class': [
                this.classes?.value.emptyTrack,
                skeletonBackgroundClass
              ],
              'aria-hidden': 'true'
            },
            [
              h('span', { class: [this.classes?.value.emptyTarget, skeletonNoneClass] })
            ]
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
   * Renders KPI bullet rows comparing actual values against target benchmarks.
   *
   * Рендерит строки KPI-индикатора для сравнения фактических значений с целями.
   * @returns rows VNode array / массив VNode строк
   */
  readonly renderItems = (): VNode[] => {
    const items = this.item.i('data').items.value

    if (items.length === 0) {
      return this.renderEmpty()
    }

    const showTarget = this.props.showTarget !== false
    const showPercent = this.props.showPercent !== false
    const achievedClass = this.naming.getStatusClass('achieved')
    const styleSize = this.item.styleSize
    const styleTarget = this.item.styleTarget
    const styleRangeWidth = this.item.styleRangeWidth
    const styleRangeOpacity = this.item.styleRangeOpacity
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const skeletonNoneClass = this.item.getSkeletonNoneClass()
    const skeletonTextClass = this.item.getSkeletonTextClass()
    const skeletonTextVariantClass = this.item.getSkeletonTextVariantClass()

    return items.map((entry) => {
      const valueText = showPercent
        ? `${entry.formattedValue} (${entry.completionLabel})`
        : entry.formattedValue

      return h(
        'div',
        {
          key: entry.key,
          class: [
            this.classes?.value.item,
            this.item.getPaletteClasses(entry.palette),
            entry.isAchieved ? achievedClass : undefined
          ],
          style: {
            [styleSize]: entry.barWidthPercent,
            ...(entry.targetPositionPercent ? { [styleTarget]: entry.targetPositionPercent } : {})
          }
        },
        [
          h('div', { class: this.classes?.value.header }, [
            h('span', { class: [this.classes?.value.label, skeletonTextClass] }, entry.label),
            h('div', { class: this.classes?.value.values }, [
              h('span', { class: [this.classes?.value.value, skeletonTextClass] }, valueText),
              ...(showTarget && entry.formattedTarget
                ? [h('span', { class: [this.classes?.value.targetValue, skeletonTextVariantClass] }, `/ ${entry.formattedTarget}`)]
                : [])
            ])
          ]),
          h(
            'div',
            {
              'class': this.classes?.value.track,
              'role': 'meter',
              'aria-label': entry.label,
              'aria-valuemin': 0,
              'aria-valuemax': entry.scaleMax,
              'aria-valuenow': entry.value
            },
            [
              ...entry.ranges.map(band => h('span', {
                'key': band.key,
                'class': [this.classes?.value.range, skeletonNoneClass],
                'aria-hidden': 'true',
                'style': {
                  [styleRangeWidth]: band.widthPercent,
                  [styleRangeOpacity]: band.opacity
                }
              })),
              h('span', {
                'class': [this.classes?.value.bar, skeletonBackgroundClass],
                'aria-hidden': 'true'
              }),
              ...(showTarget && entry.targetPositionPercent
                ? [h('span', {
                    'class': [this.classes?.value.target, skeletonNoneClass],
                    'aria-hidden': 'true'
                  })]
                : [])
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
   * Initializes class names for ChartBulletSimple.
   *
   * Инициализирует имена классов для ChartBulletSimple.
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
        values: this.naming.getSubClass('values'),
        value: this.naming.getSubClass('value'),
        targetValue: this.naming.getSubClass('targetValue'),
        track: this.naming.getSubClass('track'),
        range: this.naming.getSubClass('range'),
        bar: this.naming.getSubClass('bar'),
        target: this.naming.getSubClass('target'),
        empty: this.naming.getSubClass('empty'),
        emptyTrack: this.naming.getSubClass('emptyTrack'),
        emptyTarget: this.naming.getSubClass('emptyTarget'),
        emptyLabel: this.naming.getSubClass('emptyLabel')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartBulletSimple.
   *
   * Инициализирует стили для ChartBulletSimple.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartBulletSimple element.
   *
   * Рендерит корневой элемент ChartBulletSimple.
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
      this.item.isRender() ? this.renderItems() : []
    )
  }
}
