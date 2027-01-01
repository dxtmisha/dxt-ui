import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract,
  isFilled,
  isString
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { ChatListItem } from './ChatListItem'

import type { ChatListItemPropsBasic } from './props'
import type {
  ChatListItemClasses,
  ChatListItemComponents,
  ChatListItemEmits,
  ChatListItemExpose,
  ChatListItemSlots
} from './types'

/**
 * ChatListItemDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChatListItemDesign.
 */
export class ChatListItemDesign<
  COMP extends ChatListItemComponents,
  EXPOSE extends ChatListItemExpose,
  CLASSES extends ChatListItemClasses,
  P extends ChatListItemPropsBasic
> extends DesignConstructorAbstract<
    HTMLElement,
    COMP,
    ChatListItemEmits,
    EXPOSE,
    ChatListItemSlots,
    CLASSES,
    P
  > {
  /** ChatListItem logic constructor / Логический конструктор ChatListItem */
  protected readonly item: ChatListItem

  /**
   * Constructor for creating a ChatListItemDesign instance.
   *
   * Конструктор для создания экземпляра ChatListItemDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChatListItemEmits, P>,
    ItemConstructor: typeof ChatListItem = ChatListItem
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the avatar. It is decorative: the name is read from the text.
   *
   * Рендерит аватар. Он декоративный: имя читается из текста.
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
              label: avatarData.image ? undefined : this.props.name,
              reduction: true,
              // Decorative inside a clickable row: readonly drops the button role of the avatar
              readonly: true,
              tabindex: '-1',
              isSkeleton: this.props.isSkeleton
            },
            avatarData
          )
        )

    if (!content?.length) {
      return []
    }

    return [
      h(
        'span',
        mergeProps(AriaStaticInclude.hidden(), { key: 'avatar', class: this.classes?.value.avatar }),
        content
      )
    ]
  }

  /**
   * Renders the name and the time of the last message.
   *
   * Рендерит имя и время последнего сообщения.
   * @returns header VNode / VNode заголовка
   */
  readonly renderHeader = (): VNode => {
    const children: VNode[] = [
      h('span', { key: 'name', class: this.classes?.value.name }, this.props.name)
    ]

    if (this.slots?.meta) {
      children.push(...[this.slots.meta(this.item.slotData)].flat())
    }

    if (isFilled(this.props.time)) {
      children.push(h('span', { key: 'time', class: this.classes?.value.time, title: this.props.timeTitle }, this.props.time))
    }

    return h('span', { key: 'header', class: this.classes?.value.header }, children)
  }

  /**
   * Renders the message preview and the unread counter.
   *
   * Рендерит превью сообщения и счётчик непрочитанных.
   * @returns body VNode / VNode тела строки
   */
  readonly renderBody = (): VNode => {
    const slot = this.slots?.default
    const children: VNode[] = [
      h(
        'span',
        { key: 'message', class: this.classes?.value.message },
        slot ? [slot(this.item.slotData)] : this.item.getPreview()
      )
    ]
    const unread = this.item.getUnread()

    if (unread > 0) {
      children.push(
        h('span', { key: 'status', class: this.classes?.value.status }, this.item.getUnreadText()),
        h(
          'span',
          { key: 'badge', class: this.classes?.value.badge },
          this.components?.is('badge')
            ? this.components.render('badge', mergeProps({ label: unread }, this.props.badgeAttrs ?? {}))
            : String(unread)
        )
      )
    }

    return h('span', { key: 'body', class: this.classes?.value.body }, children)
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
        avatar: this.naming.getSubClass('avatar'),
        content: this.naming.getSubClass('content'),
        header: this.naming.getSubClass('header'),
        name: this.naming.getSubClass('name'),
        time: this.naming.getSubClass('time'),
        body: this.naming.getSubClass('body'),
        message: this.naming.getSubClass('message'),
        badge: this.naming.getSubClass('badge'),
        status: this.naming.getSubClass('status')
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
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        this.getRootBindings()
      ),
      [
        ...this.renderAvatar(),
        h('span', { key: 'content', class: this.classes?.value.content }, [
          this.renderHeader(),
          this.renderBody()
        ])
      ]
    )
  }
}
