import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { ChatList } from './ChatList'

import type { ChatListItemSlots } from '../ChatListItem'
import type { ChatListData } from './basicTypes'
import type { ChatListPropsBasic } from './props'
import type {
  ChatListClasses,
  ChatListComponents,
  ChatListEmits,
  ChatListExpose,
  ChatListSlots
} from './types'

/**
 * ChatListDesign rendering and composition class.
 *
 * Класс рендеринга и композиции ChatListDesign.
 */
export class ChatListDesign<
  COMP extends ChatListComponents,
  EXPOSE extends ChatListExpose,
  CLASSES extends ChatListClasses,
  P extends ChatListPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    ChatListEmits,
    EXPOSE,
    ChatListSlots,
    CLASSES,
    P
  > {
  /** ChatList logic constructor / Логический конструктор ChatList */
  protected readonly item: ChatList

  /**
   * Constructor for creating a ChatListDesign instance.
   *
   * Конструктор для создания экземпляра ChatListDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ChatListEmits, P>,
    ItemConstructor: typeof ChatList = ChatList
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Passes the row slots of the list to one row.
   *
   * Передаёт слоты строк списка в одну строку.
   * @returns row slots / слоты строки
   */
  getItemSlots(): ChatListItemSlots {
    const slots: ChatListItemSlots = {}

    if (this.slots?.avatar) {
      slots.avatar = this.slots.avatar
    }

    if (this.slots?.message) {
      slots.default = this.slots.message
    }

    if (this.slots?.meta) {
      slots.meta = this.slots.meta
    }

    return slots
  }

  /**
   * Renders one row of the list.
   *
   * Рендерит одну строку списка.
   * @param item conversation data / данные диалога
   * @returns row VNode / VNode строки
   */
  readonly renderItem = (item: ChatListData): VNode => {
    return h(
      'li',
      { key: item.id, class: this.classes?.value.item },
      this.item.i('list').render(
        this.getItemSlots(),
        this.item.getItemBinds(item),
        () => true,
        `chatListItem-${item.id}`
      )
    )
  }

  /**
   * Renders the rows or the empty state.
   *
   * Рендерит строки или пустое состояние.
   * @returns content VNodes / VNode содержимого
   */
  readonly renderList = (): VNode[] => {
    const list = this.props.list

    if (!list?.length) {
      return [
        h(
          'div',
          { key: 'empty', class: this.classes?.value.empty },
          this.slots?.empty ? [this.slots.empty()] : this.item.getEmptyText()
        )
      ]
    }

    return [
      h(
        'ul',
        mergeProps(
          AriaStaticInclude.label(this.props.ariaLabel),
          { key: 'list', class: this.classes?.value.list }
        ),
        list.map(this.renderItem)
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
      main: {},
      ...{
        // :classes [!] System label / Системная метка
        list: this.naming.getSubClass('list'),
        item: this.naming.getSubClass('item'),
        empty: this.naming.getSubClass('empty')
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
    const children: VNode[] = this.renderList()

    this.initSlot('default', children)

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
