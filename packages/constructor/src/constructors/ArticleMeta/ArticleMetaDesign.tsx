import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrClass,
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { ArticleMeta } from './ArticleMeta'

import {
  type ArticleMetaPropsBasic
} from './props'
import {
  type ArticleMetaClasses,
  type ArticleMetaComponents,
  type ArticleMetaEmits,
  type ArticleMetaExpose,
  type ArticleMetaSlots
} from './types'

/**
 * ArticleMetaDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ArticleMetaDesign.
 */
export class ArticleMetaDesign<
  COMP extends ArticleMetaComponents,
  EXPOSE extends ArticleMetaExpose,
  CLASSES extends ArticleMetaClasses,
  P extends ArticleMetaPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ArticleMetaEmits,
    EXPOSE,
    ArticleMetaSlots,
    CLASSES,
    P
  > {
  /** ArticleMeta logic constructor / Логический конструктор ArticleMeta */
  protected readonly item: ArticleMeta

  /**
   * Constructor for creating a ArticleMetaDesign instance.
   *
   * Конструктор для создания экземпляра ArticleMetaDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ArticleMetaEmits, P>,
    ItemConstructor: typeof ArticleMeta = ArticleMeta
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the author: photo and name, with a link when the address is set.
   *
   * Рендерит автора: фото и имя, со ссылкой, если задан адрес.
   * @returns array of nodes / массив узлов
   */
  readonly renderAuthor = (): VNode[] => {
    const slot = this.slots?.author
    const name = slot ? [slot(this.item.slotData)] : this.props.author ? [this.props.author] : []
    const content: VNodeArrayChildren = [
      ...this.item.callInstanceArray('image', item => item.render()),
      ...SlotStaticInclude.hasContent(name)
        ? [h('span', { key: 'name' }, name)]
        : []
    ]

    if (content.length === 0) {
      return []
    }

    const href = this.item.getAuthorHref()

    return [
      h(
        href ? 'a' : 'span',
        { ...this.getKeyClass('author'), class: [this.classes?.value.author, this.getSkeletonClasses()], href },
        content
      )
    ]
  }

  /**
   * Renders the publication date.
   *
   * Рендерит дату публикации.
   * @returns array of nodes / массив узлов
   */
  readonly renderDate = (): VNode[] => {
    const content = this.item.callInstanceArray('date', item => item.render())

    return content.length > 0
      ? [h('span', this.getKeyClass('date'), content)]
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
    name: 'readingTime' | 'views',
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
        image: this.naming.getSubClass('image'),
        author: this.naming.getSubClass('author'),
        date: this.naming.getSubClass('date'),
        readingTime: this.naming.getSubClass('readingTime'),
        views: this.naming.getSubClass('views')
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
    const children: VNode[] = [
      ...this.renderAuthor(),
      ...this.renderDate(),
      ...this.renderText('readingTime', this.item.getReadingTimeText()),
      ...this.renderText('views', this.item.getViewsText())
    ]

    this.initSlot('default', children, this.item.slotData)

    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.getRootBindings()
      ),
      children
    )
  }
}
