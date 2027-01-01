import { h, mergeProps, type VNode, type VNodeArrayChildren } from 'vue'
import {
  type ConstrClass,
  type ConstrOptions,
  DesignConstructorAbstract,
  isFilledOrNumber
} from '@dxtmisha/functional'

import { SlotStaticInclude } from '../../classes/SlotStaticInclude'
import { ArticleCard } from './ArticleCard'

import {
  type ArticleCardPropsBasic
} from './props'
import {
  type ArticleCardClasses,
  type ArticleCardComponents,
  type ArticleCardEmits,
  type ArticleCardExpose,
  type ArticleCardSlots
} from './types'

/**
 * ArticleCardDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ArticleCardDesign.
 */
export class ArticleCardDesign<
  COMP extends ArticleCardComponents,
  EXPOSE extends ArticleCardExpose,
  CLASSES extends ArticleCardClasses,
  P extends ArticleCardPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ArticleCardEmits,
    EXPOSE,
    ArticleCardSlots,
    CLASSES,
    P
  > {
  /** ArticleCard logic constructor / Логический конструктор ArticleCard */
  protected readonly item: ArticleCard

  /**
   * Constructor for creating a ArticleCardDesign instance.
   *
   * Конструктор для создания экземпляра ArticleCardDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ArticleCardEmits, P>,
    ItemConstructor: typeof ArticleCard = ArticleCard
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the media area with its slots.
   *
   * Рендерит медиаобласть с её слотами.
   * @returns array of nodes / массив узлов
   */
  readonly renderMedia = (): VNode[] => {
    if (!this.item.isMedia()) {
      return []
    }

    return this.renderPart('media', () => this.item.i('media').render(
      {
        ...(this.slots?.media ? { default: this.slots.media } : {}),
        ...(this.slots?.badges ? { badges: this.slots.badges } : {}),
        ...(this.slots?.mediaActions ? { actions: this.slots.mediaActions } : {})
      },
      undefined,
      () => true
    ))
  }

  /**
   * Renders the title, with a link when href or to is set.
   *
   * Рендерит заголовок со ссылкой, если задан href или to.
   * @returns array of nodes / массив узлов
   */
  readonly renderTitle = (): VNode[] => {
    const slot = this.slots?.title
    const content = slot
      ? [slot(this.item.slotData)]
      : isFilledOrNumber(this.props.label) ? [this.props.label] : []

    if (!SlotStaticInclude.hasContent(content)) {
      return []
    }

    return [
      h(
        this.props.titleTag ?? 'h3',
        {
          ...this.getKeyClass('title'),
          class: [this.classes?.value.title, this.getSkeletonClasses()],
          id: this.item.titleId,
          ...this.item.i('schema').titleBinds
        },
        this.item.isLink()
          ? [h('a', mergeProps(this.getKeyClass('link'), this.item.i('event').binds), content)]
          : content
      )
    ]
  }

  /**
   * Wraps content into a sub-element when it is not empty.
   *
   * Оборачивает содержимое в подэлемент, если оно не пустое.
   * @param name sub-element name / имя подэлемента
   * @param content content / содержимое
   * @param className additional class / дополнительный класс
   * @returns array of nodes / массив узлов
   */
  readonly renderPart = (
    name: Exclude<keyof ArticleCardClasses, 'main'>,
    content: () => VNodeArrayChildren,
    className?: ConstrClass
  ): VNode[] => {
    const children = content()

    return SlotStaticInclude.hasContent(children)
      ? [h('div', mergeProps(this.getKeyClass(name), { class: className }), children)]
      : []
  }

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
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        media: this.naming.getSubClass('media'),
        body: this.naming.getSubClass('body'),
        rubric: this.naming.getSubClass('rubric'),
        title: this.naming.getSubClass('title'),
        link: this.naming.getSubClass('link'),
        description: this.naming.getSubClass('description'),
        articleMeta: this.naming.getSubClass('articleMeta'),
        actions: this.naming.getSubClass('actions'),
        footer: this.naming.getSubClass('footer')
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
    const { rubric, meta, actions, footer } = this.slots ?? {}
    const data = this.item.slotData

    const body: VNode[] = [
      ...this.renderPart(
        'rubric',
        () => rubric ? [rubric(data)] : this.props.rubric ? [this.props.rubric] : [],
        this.getSkeletonClasses()
      ),
      ...this.renderTitle(),
      ...this.item.callInstanceArray('description', item => item.render()),
      // The embedded ArticleMeta already has the class of this sub-element
      ...meta
        ? this.renderPart('articleMeta', () => [meta(data)])
        : this.item.callInstanceArray('meta', item => item.render())
    ]

    this.initSlot('default', body, data)

    body.push(
      // The embedded Actions already has the class of this sub-element
      ...actions
        ? this.renderPart('actions', () => [actions(data)])
        : this.item.callInstanceArray('actions', item => item.render()),
      ...footer ? this.renderPart('footer', () => [footer(data)]) : []
    )

    return h(
      this.props.tag ?? 'article',
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        this.getRootBindings()
      ),
      [
        ...this.renderMedia(),
        ...this.item.i('schema').render(),
        h('div', this.getKeyClass('body'), body)
      ]
    )
  }
}
