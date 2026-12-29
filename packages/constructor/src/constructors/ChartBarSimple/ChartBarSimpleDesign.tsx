import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { ChartBarSimple } from './ChartBarSimple'

import type { ChartBarSimplePropsBasic } from './props'
import type {
  ChartBarSimpleClasses,
  ChartBarSimpleComponents,
  ChartBarSimpleEmits,
  ChartBarSimpleExpose,
  ChartBarSimpleSlots
} from './types'

/**
 * ChartBarSimpleDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChartBarSimpleDesign.
 */
export class ChartBarSimpleDesign<
  COMP extends ChartBarSimpleComponents,
  EXPOSE extends ChartBarSimpleExpose,
  CLASSES extends ChartBarSimpleClasses,
  P extends ChartBarSimplePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChartBarSimpleEmits,
    EXPOSE,
    ChartBarSimpleSlots,
    CLASSES,
    P
  > {
  /** ChartBarSimple logic orchestrator / Логический оркестратор ChartBarSimple */
  protected readonly item: ChartBarSimple

  /**
   * Constructor for creating a ChartBarSimpleDesign instance.
   *
   * Конструктор для создания экземпляра ChartBarSimpleDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChartBarSimpleEmits, P>,
    ItemConstructor: typeof ChartBarSimple = ChartBarSimple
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
   * Renders the empty state silhouette bars and centered label (or custom `#empty` slot).
   *
   * Рендерит пустое состояние с силуэтами столбцов и центральной подписью (или пользовательский слот `#empty`).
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
            ChartBarSimple.EMPTY_BAR_SIZES.map((size, index) => h(
              'div',
              {
                key: `empty-bar-${index}`,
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
   * Renders proportional bar items with value and category labels (or empty state when data is empty).
   *
   * Рендерит пропорциональные столбцы с подписями значений и категорий (либо пустое состояние при отсутствии данных).
   * @returns bar item VNode array / массив VNode элементов столбцов
   */
  readonly renderItems = (): VNode[] => {
    const entries = this.item.i('data').items.value

    if (entries.length === 0) {
      return this.renderEmpty()
    }

    const styleSize = this.item.styleSize
    const itemClass = this.classes?.value.item
    const valueLabelClass = this.classes?.value.valueLabel
    const barClass = this.classes?.value.bar
    const labelClass = this.classes?.value.label
    const skeletonBackgroundClass = this.item.getSkeletonBackgroundClass()
    const skeletonTextClass = this.item.getSkeletonTextClass()
    const skeletonTextVariantClass = this.item.getSkeletonTextVariantClass()

    return entries.map(entry => h(
      'div',
      {
        key: entry.key,
        class: [
          itemClass,
          this.item.getPaletteClasses(entry.palette)
        ],
        style: {
          [styleSize]: entry.percent
        }
      },
      [
        h('div', { class: valueLabelClass }, [
          h('span', { class: skeletonTextClass }, entry.formattedValue)
        ]),
        h('div', {
          'class': [barClass, skeletonBackgroundClass],
          'aria-hidden': 'true'
        }),
        h('div', { class: labelClass }, [
          h('span', { class: skeletonTextVariantClass }, entry.label ?? '')
        ])
      ]
    ))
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
   * Initializes class names for ChartBarSimple.
   *
   * Инициализирует имена классов для ChartBarSimple.
   * @returns classes map / карта классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        item: this.naming.getSubClass('item'),
        valueLabel: this.naming.getSubClass('valueLabel'),
        bar: this.naming.getSubClass('bar'),
        label: this.naming.getSubClass('label'),
        empty: this.naming.getSubClass('empty'),
        emptyBars: this.naming.getSubClass('emptyBars'),
        emptyBar: this.naming.getSubClass('emptyBar'),
        emptyLabel: this.naming.getSubClass('emptyLabel')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for ChartBarSimple.
   *
   * Инициализирует стили для ChartBarSimple.
   * @returns styles map / карта стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Renders the root ChartBarSimple element.
   *
   * Рендерит корневой элемент ChartBarSimple.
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
