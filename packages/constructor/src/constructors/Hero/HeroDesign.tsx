import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract,
  isFunction
} from '@dxtmisha/functional'

import { Hero } from './Hero'

import {
  type HeroPropsBasic
} from './props'
import {
  type HeroClasses,
  type HeroComponents,
  type HeroEmits,
  type HeroExpose,
  type HeroSlots
} from './types'

/**
 * HeroDesign rendering and composition class.
 *
 * Класс рендеринга и композиции HeroDesign.
 */
export class HeroDesign<
  COMP extends HeroComponents,
  EXPOSE extends HeroExpose,
  CLASSES extends HeroClasses,
  P extends HeroPropsBasic
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    HeroEmits,
    EXPOSE,
    HeroSlots,
    CLASSES,
    P
  > {
  /** Hero logic constructor / Логический конструктор Hero */
  protected readonly item: Hero

  /**
   * Constructor for creating a HeroDesign instance.
   *
   * Конструктор для создания экземпляра HeroDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, HeroEmits, P>,
    ItemConstructor: typeof Hero = Hero
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the buttons from the `#actions` slot or ActionsInclude.
   *
   * Рендерит кнопки из слота `#actions` или ActionsInclude.
   * @returns array of nodes / массив узлов
   */
  readonly renderActions = (): VNode[] => {
    if (isFunction(this.slots?.actions)) {
      return [
        h('div', this.getKeyClass('actions'), this.initSlot('actions'))
      ]
    }

    return this.item.callInstanceArray('actions', item => item.render())
  }

  /**
   * Renders the content column: headline, title, description, extra content and buttons.
   *
   * Рендерит колонку содержимого: надзаголовок, заголовок, описание, доп. содержимое и кнопки.
   * @returns array of nodes / массив узлов
   */
  readonly renderBody = (): VNode[] => {
    const children: VNodeArrayChildren = [
      ...this.renderHeadline(),
      ...this.item.callInstanceArray('label', item => item.render()),
      ...this.item.callInstanceArray('description', item => item.render()),
      ...this.renderExtra(),
      ...this.renderActions()
    ]

    if (children.length === 0) {
      return []
    }

    return [
      h('div', this.getKeyClass('body'), children)
    ]
  }

  /**
   * Renders the content of the default slot below the description.
   *
   * Рендерит содержимое слота по умолчанию под описанием.
   * @returns array of nodes / массив узлов
   */
  readonly renderExtra = (): VNode[] => {
    if (!isFunction(this.slots?.default)) {
      return []
    }

    return [
      h('div', this.getKeyClass('extra'), this.initSlot('default'))
    ]
  }

  /**
   * Renders the short text above the title.
   *
   * Рендерит короткий текст над заголовком.
   * @returns array of nodes / массив узлов
   */
  readonly renderHeadline = (): VNode[] => {
    if (!this.item.isHeadline()) {
      return []
    }

    return [
      h(
        'div',
        {
          key: 'headline',
          class: [this.classes?.value.headline, this.item.getSkeletonClass('classTextVariant')]
        },
        isFunction(this.slots?.headline)
          ? this.initSlot('headline')
          : String(this.props.headline)
      )
    ]
  }

  /**
   * Renders the media area from the `#media` slot or ImageInclude.
   *
   * Рендерит медиаобласть из слота `#media` или ImageInclude.
   * @returns array of nodes / массив узлов
   */
  readonly renderMedia = (): VNode[] => {
    if (!this.item.hasMedia()) {
      return []
    }

    return [
      h(
        'div',
        {
          key: 'media',
          class: [this.classes?.value.media, this.item.getSkeletonClass('classBackground')]
        },
        isFunction(this.slots?.media)
          ? this.initSlot('media')
          : this.item.callInstanceArray('image', item => item.render())
      )
    ]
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
        body: this.naming.getSubClass('body'),
        headline: this.naming.getSubClass('headline'),
        label: this.naming.getSubClass('label'),
        description: this.naming.getSubClass('description'),
        extra: this.naming.getSubClass('extra'),
        actions: this.naming.getSubClass('actions'),
        media: this.naming.getSubClass('media')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * A method for rendering.
   *
   * The media is placed before or after the content so that reading and focus order match the layout.
   *
   * Метод для рендеринга.
   *
   * Медиа ставится до или после содержимого, чтобы порядок чтения и фокуса совпадал с раскладкой.
   * @returns virtual node of the root element / виртуальный узел корневого элемента
   */
  protected initRender(): VNode {
    const body = this.renderBody()
    const media = this.renderMedia()

    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        this.getRootBindings()
      ),
      this.item.isMediaFirst()
        ? [...media, ...body]
        : [...body, ...media]
    )
  }
}
