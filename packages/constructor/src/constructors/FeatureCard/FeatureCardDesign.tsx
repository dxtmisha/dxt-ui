import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrClass,
  type ConstrOptions,
  DesignConstructorAbstract,
  isFunction
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'

import { FeatureCard } from './FeatureCard'

import {
  type FeatureCardPropsBasic
} from './props'
import {
  type FeatureCardClasses,
  type FeatureCardComponents,
  type FeatureCardEmits,
  type FeatureCardExpose,
  type FeatureCardSlots
} from './types'

/**
 * FeatureCardDesign rendering and composition class.
 *
 * Класс рендеринга и композиции FeatureCardDesign.
 */
export class FeatureCardDesign<
  COMP extends FeatureCardComponents,
  EXPOSE extends FeatureCardExpose,
  CLASSES extends FeatureCardClasses,
  P extends FeatureCardPropsBasic
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    FeatureCardEmits,
    EXPOSE,
    FeatureCardSlots,
    CLASSES,
    P
  > {
  /** FeatureCard logic constructor / Логический конструктор FeatureCard */
  protected readonly item: FeatureCard

  /**
   * Constructor for creating a FeatureCardDesign instance.
   *
   * Конструктор для создания экземпляра FeatureCardDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, FeatureCardEmits, P>,
    ItemConstructor: typeof FeatureCard = FeatureCard
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the icon, the illustration or the `#media` slot.
   *
   * Рендерит иконку, иллюстрацию или слот `#media`.
   * @returns array of nodes / массив узлов
   */
  readonly renderMedia = (): VNode[] => {
    const children: VNodeArrayChildren = isFunction(this.slots?.media)
      ? [this.slots.media()]
      : [
          ...this.item.callInstanceArray('image', item => item.render()),
          ...this.item.callInstanceArray('icon', item => item.renderIcon())
        ]

    if (!SlotStaticInclude.hasContent(children)) {
      return []
    }

    return [
      h('div', mergeProps(this.getKeyClass('media'), { class: this.getMediaSkeletonClasses() }), children)
    ]
  }

  /**
   * Renders the title, with a link when href or to is set.
   *
   * Рендерит заголовок со ссылкой, если задан href или to.
   * @returns array of nodes / массив узлов
   */
  readonly renderTitle = (): VNode[] => {
    if (!this.item.isTitle()) {
      return []
    }

    const content: VNodeArrayChildren = isFunction(this.slots?.label)
      ? [this.slots.label({})]
      : [this.props.label as string]

    return [
      h(
        this.item.tagHeader,
        {
          ...this.getKeyClass('label'),
          class: [this.classes?.value.label, this.getSkeletonClasses()],
          id: this.item.titleId
        },
        this.item.isLink()
          ? [h('a', mergeProps(this.getKeyClass('link'), this.item.i('event').binds), content)]
          : content
      )
    ]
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
    name: 'extra' | 'actions',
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
   * Skeleton classes of the media: it has no text, so it is filled with a background.
   *
   * Классы скелетона для медиа: текста в нём нет, поэтому он заливается фоном.
   * @returns classes / классы
   */
  protected getMediaSkeletonClasses(): ConstrClass {
    return this.item.callInstance(
      'skeleton',
      item => ({ [item.classesSkeleton.classBackground]: true }),
      {}
    )
  }

  /**
   * Improvement of the obtained list of classes.
   *
   * Доработка полученного списка классов.
   * @returns list of classes / список классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        media: this.naming.getSubClass('media'),
        body: this.naming.getSubClass('body'),
        label: this.naming.getSubClass('label'),
        link: this.naming.getSubClass('link'),
        description: this.naming.getSubClass('description'),
        extra: this.naming.getSubClass('extra'),
        actions: this.naming.getSubClass('actions')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const actions = this.slots?.actions
    const extra = this.slots?.default

    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        this.getRootBindings()
      ),
      [
        ...this.renderMedia(),
        h('div', this.getKeyClass('body'), [
          ...this.renderTitle(),
          ...this.item.callInstanceArray('description', item => item.render()),
          ...extra ? this.renderSlot('extra', extra) : [],
          // The embedded Actions already has the class of this sub-element
          ...actions
            ? this.renderSlot('actions', actions)
            : this.item.callInstanceArray('actions', item => item.render())
        ])
      ]
    )
  }
}
