import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrBind,
  type ConstrOptions,
  DesignConstructorAbstract,
  getObjectNoUndefined,
  isFilled,
  isString
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { Comment } from './Comment'

import type { CommentPropsBasic } from './props'
import type {
  CommentClasses,
  CommentComponents,
  CommentEmits,
  CommentExpose,
  CommentSlots
} from './types'

/**
 * CommentDesign rendering and composition class.
 *
 * Класс рендеринга и композиции CommentDesign.
 */
export class CommentDesign<
  COMP extends CommentComponents,
  EXPOSE extends CommentExpose,
  CLASSES extends CommentClasses,
  P extends CommentPropsBasic
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    CommentEmits,
    EXPOSE,
    CommentSlots,
    CLASSES,
    P
  > {
  /** Comment logic constructor / Логический конструктор Comment */
  protected readonly item: Comment

  /**
   * Constructor for creating a CommentDesign instance.
   *
   * Конструктор для создания экземпляра CommentDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, CommentEmits, P>,
    ItemConstructor: typeof Comment = Comment
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the avatar. It is decorative: the author name is read from the text.
   *
   * Рендерит аватар. Он декоративный: имя автора читается из текста.
   * @returns avatar VNodes / VNode аватара
   */
  readonly renderAvatar = (): VNode[] => {
    const slot = this.slots?.avatar
    const avatar = this.props.avatar
    const avatarData = mergeProps(
      isString(avatar) ? { image: avatar } : (avatar ?? {}),
      this.props.avatarAttrs ?? {}
    )
    const content = slot
      ? [slot(this.item.slotData)]
      : this.components?.render(
          'avatar',
          mergeProps(
            {
              label: avatarData.image ? undefined : this.props.authorName,
              reduction: true,
              tabindex: '-1'
            },
            avatarData
          )
        )

    if (!content?.length) {
      return []
    }

    return [
      h(
        'div',
        mergeProps(AriaStaticInclude.hidden(), { key: 'avatar', class: this.classes?.value.avatar }),
        content
      )
    ]
  }

  /**
   * Renders the author, the time and the rating.
   *
   * Рендерит автора, время и оценку.
   * @returns header VNode / VNode заголовка
   */
  readonly renderHeader = (): VNode => {
    const children: VNode[] = [
      h('span', { key: 'author', class: this.classes?.value.author }, this.props.authorName)
    ]

    if (isFilled(this.props.time)) {
      children.push(h('time', { key: 'time', class: this.classes?.value.time, title: this.props.timeTitle }, this.props.time))
    }

    const rating = this.item.callInstanceArray('rating', item => item.render())

    if (rating.length > 0) {
      children.push(h('div', { key: 'rating', class: this.classes?.value.rating }, rating))
    }

    return h('div', { key: 'header', class: this.classes?.value.header }, children)
  }

  /**
   * Renders the action buttons.
   *
   * Рендерит кнопки действий.
   * @returns actions VNodes / VNode действий
   */
  readonly renderActions = (): VNode[] => {
    const children: VNode[] = [
      ...(this.props.likeable ? this.renderAction(this.item.getLikeBinds(), 'commentLike') : []),
      ...(this.props.replyable ? this.renderAction(this.item.getReplyBinds(), 'commentReply') : []),
      ...(this.props.editable ? this.renderAction(this.item.getEditBinds(), 'commentEdit') : []),
      ...(this.props.removable ? this.renderAction(this.item.getRemoveBinds(), 'commentRemove') : [])
    ]

    this.initSlot('actions', children, this.item.slotData)

    if (children.length === 0) {
      return []
    }

    return [h('div', { key: 'actions', class: this.classes?.value.actions }, children)]
  }

  /**
   * Renders one action button.
   *
   * Рендерит одну кнопку действия.
   * @param binds button properties / свойства кнопки
   * @param index key of the button / ключ кнопки
   * @returns button VNodes / VNode кнопки
   */
  readonly renderAction = (binds: ConstrBind, index: string): VNode[] => {
    return this.components?.render(
      'button',
      mergeProps(
        getObjectNoUndefined(binds),
        getObjectNoUndefined(this.props.buttonAttrs ?? {}),
        { class: this.classes?.value.action }
      ),
      undefined,
      index
    ) ?? []
  }

  /**
   * Renders the text of the comment.
   *
   * Рендерит текст комментария.
   * @returns content VNodes / VNode текста
   */
  readonly renderContent = (): VNode[] => {
    const slot = this.slots?.default
    const content = slot ? [slot(this.item.slotData)] : this.props.content

    if (!content?.length) {
      return []
    }

    return [h('div', { key: 'content', class: this.classes?.value.content }, content)]
  }

  /**
   * Renders replies passed through the slot.
   *
   * Рендерит ответы, переданные через слот.
   * @returns replies VNodes / VNode ответов
   */
  readonly renderReplies = (): VNode[] => {
    const slot = this.slots?.replies

    if (!slot) {
      return []
    }

    return [h('div', { key: 'replies', class: this.classes?.value.replies }, [slot(this.item.slotData)])]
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
        avatar: this.naming.getSubClass('avatar'),
        body: this.naming.getSubClass('body'),
        header: this.naming.getSubClass('header'),
        author: this.naming.getSubClass('author'),
        time: this.naming.getSubClass('time'),
        rating: this.naming.getSubClass('rating'),
        content: this.naming.getSubClass('content'),
        actions: this.naming.getSubClass('actions'),
        action: this.naming.getSubClass('action'),
        replies: this.naming.getSubClass('replies')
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
      'article',
      mergeProps(
        this.getAttrs(),
        this.getRootBindings()
      ),
      [
        ...this.renderAvatar(),
        h('div', { key: 'body', class: this.classes?.value.body }, [
          this.renderHeader(),
          ...this.renderContent(),
          ...this.renderActions(),
          ...this.renderReplies()
        ])
      ]
    )
  }
}
