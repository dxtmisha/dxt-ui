import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrClass,
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { Quote } from './Quote'

import {
  type QuotePropsBasic
} from './props'
import {
  type QuoteClasses,
  type QuoteComponents,
  type QuoteEmits,
  type QuoteExpose,
  type QuoteSlots
} from './types'

/**
 * QuoteDesign rendering and composition class.
 *
 * Класс рендеринга и композиции QuoteDesign.
 */
export class QuoteDesign<
  COMP extends QuoteComponents,
  EXPOSE extends QuoteExpose,
  CLASSES extends QuoteClasses,
  P extends QuotePropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    QuoteEmits,
    EXPOSE,
    QuoteSlots,
    CLASSES,
    P
  > {
  /** Quote logic constructor / Логический конструктор Quote */
  protected readonly item: Quote

  /**
   * Constructor for creating a QuoteDesign instance.
   *
   * Конструктор для создания экземпляра QuoteDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, QuoteEmits, P>,
    ItemConstructor: typeof Quote = Quote
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the text of the quote.
   *
   * Рендерит текст цитаты.
   * @returns array of nodes / массив узлов
   */
  readonly renderQuote = (): VNode[] => {
    const slot = this.slots?.default
    const content = slot ? [slot({})] : this.props.text ? [this.props.text] : []

    return SlotStaticInclude.hasContent(content)
      ? [h(
          'blockquote',
          {
            ...this.getKeyClass('text'),
            class: [this.classes?.value.text, this.getSkeletonClasses()],
            cite: this.item.getCite()
          },
          content
        )]
      : []
  }

  /**
   * Renders the author: photo, name and role.
   *
   * Рендерит автора: фото, имя и роль.
   * @returns array of nodes / массив узлов
   */
  readonly renderFooter = (): VNode[] => {
    const slot = this.slots?.author
    const content: VNodeArrayChildren = [
      ...this.item.callInstanceArray('image', item => item.render())
    ]

    if (slot) {
      content.push(slot({}))
    } else {
      content.push(
        ...this.renderText('author', this.props.author),
        ...this.renderText('role', this.props.role)
      )
    }

    return SlotStaticInclude.hasContent(content)
      ? [h('figcaption', this.getKeyClass('footer'), content)]
      : []
  }

  /**
   * Renders a text part.
   *
   * Рендерит текстовую часть.
   * @param name sub-element name / имя подэлемента
   * @param text text / текст
   * @returns array of nodes / массив узлов
   */
  readonly renderText = (
    name: 'author' | 'role',
    text?: string
  ): VNode[] => text
    ? [h('span', { ...this.getKeyClass(name), class: [this.classes?.value[name], this.getSkeletonClasses()] }, text)]
    : []

  /**
   * Skeleton classes of the text parts.
   *
   * Классы скелетона для текстовых частей.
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
        text: this.naming.getSubClass('text'),
        footer: this.naming.getSubClass('footer'),
        image: this.naming.getSubClass('image'),
        author: this.naming.getSubClass('author'),
        role: this.naming.getSubClass('role')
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
    return h(
      'figure',
      mergeProps(
        this.getAttrs(),
        this.getRootBindings()
      ),
      [
        ...this.renderQuote(),
        ...this.renderFooter()
      ]
    )
  }
}
