import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract,
  getBind,
  isFilled,
  isFilledOrNumber
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { Steps } from './Steps'

import type { StepsItem, StepsSlotData } from './basicTypes'
import type { StepsProps } from './props'
import type {
  StepsClasses,
  StepsComponents,
  StepsEmits,
  StepsExpose,
  StepsSlots
} from './types'

/**
 * StepsDesign rendering class for multi-step checkout and wizard indicators.
 *
 * Класс рендеринга StepsDesign для пошаговых индикаторов чекаута и мастеров.
 */
export class StepsDesign<
  COMP extends StepsComponents,
  EXPOSE extends StepsExpose,
  CLASSES extends StepsClasses,
  P extends StepsProps
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    StepsEmits,
    EXPOSE,
    StepsSlots,
    CLASSES,
    P
  > {
  /** Steps logic orchestrator / Оркестратор логики Steps */
  protected readonly item: Steps

  /**
   * Constructor for StepsDesign.
   *
   * Конструктор для StepsDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor steps logic class / класс логики Steps
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, StepsEmits, P>,
    ItemConstructor: typeof Steps = Steps
  ) {
    super(name, props, options)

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
   * Renders the step indicator (dot, icon, or step number).
   *
   * Рендерит индикатор шага (точку, иконку или порядковый номер).
   * @param entry step item / элемент шага
   * @param slotData slot data / данные слота
   * @returns indicator VNode / VNode индикатора
   */
  readonly renderIndicator = (entry: StepsItem, slotData: StepsSlotData): VNode => {
    const indicatorClass = [
      this.classes?.value.indicator,
      this.item.getSkeletonClass('classBackground')
    ]

    if (this.slots?.indicator) {
      return h(
        'span',
        { class: indicatorClass, ...AriaStaticInclude.hidden() },
        [this.slots.indicator(slotData)]
      )
    }

    if (this.props.dot) {
      return h('span', {
        class: indicatorClass,
        ...AriaStaticInclude.hidden()
      })
    }

    const icon = this.item.getItemIcon(entry, slotData.index)

    if (icon) {
      return h(
        'span',
        { class: indicatorClass, ...AriaStaticInclude.hidden() },
        this.components?.render(
          'icon',
          getBind(
            icon,
            mergeProps(
              this.props.iconAttrs ?? {},
              {
                class: this.classes?.value.icon
              }
            ),
            'icon'
          )
        ) ?? []
      )
    }

    return h(
      'span',
      { class: indicatorClass, ...AriaStaticInclude.hidden() },
      [h('span', { class: this.classes?.value.number }, String(slotData.index + 1))]
    )
  }

  /**
   * Renders a single step item inside the ordered list.
   *
   * Рендерит один элемент шага внутри нумерованного списка.
   * @param entry step item / элемент шага
   * @param index step index / индекс шага
   * @param total total items count / общее число шагов
   * @returns step item VNode / VNode шага
   */
  readonly renderItem = (entry: StepsItem, index: number, total: number): VNode => {
    const slotData = this.item.getSlotData(entry, index)
    const isLast = index === total - 1
    const itemKey = isFilledOrNumber(entry.value)
      ? `value-${entry.value}`
      : `index-${index}`
    const itemAria = this.item.getItemAria(index)
    const itemClasses = [
      this.classes?.value.item,
      this.item.getItemClasses(index)
    ]

    if (this.slots?.item) {
      return h(
        'li',
        {
          key: itemKey,
          class: itemClasses,
          ...itemAria
        },
        [this.slots.item(slotData)]
      )
    }

    const labelChildren: VNodeArrayChildren = this.slots?.label
      ? [this.slots.label(slotData)]
      : [entry.label]
    const descriptionChildren: VNodeArrayChildren = this.slots?.description
      ? [this.slots.description(slotData)]
      : (isFilled(entry.description) ? [entry.description] : [])

    const statusText = this.item.getItemStatusText(slotData.status)
    const statusSuffix = statusText ? ` (${statusText})` : ''

    const skeletonText = this.item.getSkeletonClass('classText')
    const skeletonTextVariant = this.item.getSkeletonClass('classTextVariant')

    const content = [
      this.renderIndicator(entry, slotData),
      h('span', { class: this.classes?.value.content }, [
        h('span', { class: [this.classes?.value.label, skeletonText] }, [
          ...labelChildren,
          ...(statusSuffix
            ? [h('span', { class: this.naming.getStatusClass('srOnly') }, statusSuffix)]
            : [])
        ]),
        ...(isFilled(entry.caption)
          ? [h('span', { class: [this.classes?.value.caption, skeletonTextVariant] }, entry.caption)]
          : []),
        ...(descriptionChildren.length > 0
          ? [h('span', { class: [this.classes?.value.description, skeletonTextVariant] }, descriptionChildren)]
          : [])
      ])
    ]

    const trigger = this.props.clickable
      ? h('button', mergeProps({ class: this.classes?.value.button }, this.item.getItemButtonBinds(index)), content)
      : h('div', { class: this.classes?.value.button }, content)

    return h(
      'li',
      {
        key: itemKey,
        class: itemClasses,
        ...itemAria
      },
      [
        trigger,
        ...(isLast
          ? []
          : [h('span', {
              class: [this.classes?.value.connector, this.item.getSkeletonClass('classBorder')],
              ...AriaStaticInclude.hidden()
            })])
      ]
    )
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns class object / объект классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        list: this.naming.getSubClass('list'),
        item: this.naming.getSubClass('item'),
        button: this.naming.getSubClass('button'),
        indicator: this.naming.getSubClass('indicator'),
        number: this.naming.getSubClass('number'),
        icon: this.naming.getSubClass('icon'),
        content: this.naming.getSubClass('content'),
        label: this.naming.getSubClass('label'),
        caption: this.naming.getSubClass('caption'),
        description: this.naming.getSubClass('description'),
        connector: this.naming.getSubClass('connector')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initialization of exposed properties and methods.
   *
   * Инициализация экспортируемых свойств и методов.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return {
      getCurrent: () => this.item.i('state').getCurrent(),
      setCurrent: (index: number) => this.item.i('state').setCurrent(index),
      next: () => this.item.i('state').next(),
      previous: () => this.item.i('state').previous()
    } as EXPOSE
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns rendered VNode / отрендеренный VNode
   */
  protected initRender(): VNode {
    const items = this.item.i('state').getItems()
    const children: VNode[] = [
      h(
        'ol',
        this.getKeyClass('list'),
        items.map((entry, index) => this.renderItem(entry, index, items.length))
      )
    ]

    this.initSlot('default', children)

    return h(
      'nav',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      children
    )
  }

  /**
   * Refinement of the received list of styles.
   *
   * Доработка полученного списка стилей.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }
}
