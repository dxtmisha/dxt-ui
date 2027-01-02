import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrClass,
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'

import { PricingCard } from './PricingCard'

import {
  type PricingCardPropsBasic
} from './props'
import {
  type PricingCardClasses,
  type PricingCardComponents,
  type PricingCardEmits,
  type PricingCardExpose,
  type PricingCardSlots
} from './types'

/**
 * PricingCardDesign rendering and composition class.
 *
 * Класс рендеринга и композиции PricingCardDesign.
 */
export class PricingCardDesign<
  COMP extends PricingCardComponents,
  EXPOSE extends PricingCardExpose,
  CLASSES extends PricingCardClasses,
  P extends PricingCardPropsBasic
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    PricingCardEmits,
    EXPOSE,
    PricingCardSlots,
    CLASSES,
    P
  > {
  /** PricingCard logic constructor / Логический конструктор PricingCard */
  protected readonly item: PricingCard

  /**
   * Constructor for creating a PricingCardDesign instance.
   *
   * Конструктор для создания экземпляра PricingCardDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, PricingCardEmits, P>,
    ItemConstructor: typeof PricingCard = PricingCard
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the list of features. A missing feature is also named by text, not only by its icon.
   *
   * Рендерит список возможностей. Отсутствующая возможность называется и текстом, не только иконкой.
   * @returns array of nodes / массив узлов
   */
  readonly renderFeatures = (): VNode[] => {
    const list = this.item.i('features').getList()

    if (list.length === 0) {
      return []
    }

    // The explicit role keeps the list semantics in Safari when markers are hidden
    return [
      h(
        'ul',
        { ...this.getKeyClass('features'), role: 'list' },
        list.map(feature => h(
          'li',
          {
            key: feature.index,
            class: [
              this.classes?.value.item,
              { [this.naming.getSubClass('item--excluded')]: !feature.included }
            ]
          },
          [
            ...this.item.i(feature.included ? 'iconIncluded' : 'iconExcluded').renderIcon(),
            ...feature.included
              ? []
              : [h('span', { class: this.classes?.value.status }, `${this.item.i('text').notIncluded}: `)],
            h(
              'span',
              { class: [this.classes?.value.text, this.getSkeletonClasses()] },
              this.slots?.feature ? [this.slots.feature(feature)] : feature.label
            )
          ]
        ))
      )
    ]
  }

  /**
   * Renders the price: the whole slot or the Price component.
   *
   * Рендерит цену: слот целиком или компонент Price.
   * @returns array of nodes / массив узлов
   */
  readonly renderPrice = (): VNode[] => {
    const slot = this.slots?.price

    if (slot) {
      return this.renderSlot('price', slot)
    }

    // The embedded component already has the class of this sub-element
    return this.item.callInstanceArray('price', item => item.render())
  }

  /**
   * Renders a sub-element filled by a slot.
   *
   * Рендерит подэлемент, заполняемый слотом.
   * @param name sub-element name / имя подэлемента
   * @param slot slot of the sub-element / слот подэлемента
   * @returns array of nodes / массив узлов
   */
  readonly renderSlot = (
    name: 'price' | 'extra' | 'actions',
    slot: () => unknown
  ): VNode[] => {
    const children = [slot()] as VNodeArrayChildren

    return SlotStaticInclude.hasContent(children)
      ? [h('div', this.getKeyClass(name), children)]
      : []
  }

  /**
   * Skeleton classes of the parts drawn by the card itself.
   *
   * Классы скелетона для частей, рисуемых самой карточкой.
   * @returns classes / классы
   */
  protected getSkeletonClasses(): ConstrClass {
    return this.item.callInstance('skeleton', item => item.classes, {})
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        header: this.naming.getSubClass('header'),
        label: this.naming.getSubClass('label'),
        description: this.naming.getSubClass('description'),
        price: this.naming.getSubClass('price'),
        features: this.naming.getSubClass('features'),
        item: this.naming.getSubClass('item'),
        text: this.naming.getSubClass('text'),
        status: this.naming.getSubClass('status'),
        extra: this.naming.getSubClass('extra'),
        actions: this.naming.getSubClass('actions')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * A method for rendering.
   *
   * The badge comes after the plan name in the reading order and is shown above it by styles.
   *
   * Метод для рендеринга.
   *
   * Метка идёт после названия тарифа в порядке чтения и поднимается над ним стилями.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const actions = this.slots?.actions
    const extra = this.slots?.default
    const header: VNode[] = [
      ...this.item.callInstanceArray('label', item => item.render()),
      ...this.item.callInstanceArray('badge', item => item.render())
    ]

    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        this.getRootBindings()
      ),
      [
        ...header.length ? [h('div', this.getKeyClass('header'), header)] : [],
        ...this.item.callInstanceArray('description', item => item.render()),
        ...this.renderPrice(),
        ...this.renderFeatures(),
        ...extra ? this.renderSlot('extra', extra) : [],
        // The embedded Actions already has the class of this sub-element
        ...actions
          ? this.renderSlot('actions', actions)
          : this.item.callInstanceArray('actions', item => item.render())
      ]
    )
  }
}
