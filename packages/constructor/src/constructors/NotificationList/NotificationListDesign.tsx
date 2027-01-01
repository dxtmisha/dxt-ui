import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract,
  getObjectNoUndefined
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { NotificationList } from './NotificationList'

import type { NotificationItemSlots } from '../NotificationItem'
import type { NotificationListData } from './basicTypes'
import type { NotificationListPropsBasic } from './props'
import type {
  NotificationListClasses,
  NotificationListComponents,
  NotificationListEmits,
  NotificationListExpose,
  NotificationListSlots
} from './types'

/**
 * NotificationListDesign rendering and composition class.
 *
 * Класс рендеринга и композиции NotificationListDesign.
 */
export class NotificationListDesign<
  COMP extends NotificationListComponents,
  EXPOSE extends NotificationListExpose,
  CLASSES extends NotificationListClasses,
  P extends NotificationListPropsBasic
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    NotificationListEmits,
    EXPOSE,
    NotificationListSlots,
    CLASSES,
    P
  > {
  /** NotificationList logic constructor / Логический конструктор NotificationList */
  protected readonly item: NotificationList

  /**
   * Constructor for creating a NotificationListDesign instance.
   *
   * Конструктор для создания экземпляра NotificationListDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, NotificationListEmits, P>,
    ItemConstructor: typeof NotificationList = NotificationList
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Passes the row slots of the list to one notification.
   *
   * Передаёт слоты строк списка в одно уведомление.
   * @returns row slots / слоты строки
   */
  getItemSlots(): NotificationItemSlots {
    const slots: NotificationItemSlots = {}

    if (this.slots?.icon) {
      slots.icon = this.slots.icon
    }

    if (this.slots?.description) {
      slots.default = this.slots.description
    }

    if (this.slots?.actions) {
      slots.actions = this.slots.actions
    }

    return slots
  }

  /**
   * Renders the headline and the read-all button.
   *
   * Рендерит заголовок и кнопку «прочитать всё».
   * @returns header VNodes / VNode шапки
   */
  readonly renderHeader = (): VNode[] => {
    if (this.props.headerHide) {
      return []
    }

    const children: VNode[] = [
      h('div', { key: 'title', class: this.classes?.value.title }, this.item.getHeadline())
    ]

    if (!this.props.readAllHide && this.item.hasUnread()) {
      children.push(...this.components?.render(
        'button',
        mergeProps(
          getObjectNoUndefined(this.item.getReadAllBinds()),
          getObjectNoUndefined(this.props.buttonAttrs ?? {}),
          { class: this.classes?.value.readAll }
        ),
        undefined,
        'notificationReadAll'
      ) ?? [])
    }

    return [h('div', { key: 'header', class: this.classes?.value.header }, children)]
  }

  /**
   * Renders one row of the list.
   *
   * Рендерит одну строку списка.
   * @param item notification data / данные уведомления
   * @returns row VNode / VNode строки
   */
  readonly renderItem = (item: NotificationListData): VNode => {
    return h(
      'li',
      { key: item.id, class: this.classes?.value.item },
      this.item.i('list').render(
        this.getItemSlots(),
        this.item.getItemBinds(item),
        () => true,
        `notificationItem-${item.id}`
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
    const list = this.item.list.value

    if (!list.length) {
      return [
        h(
          'div',
          // Focusable from code: it takes the focus after the last row is dismissed
          { key: 'empty', class: this.classes?.value.empty, tabindex: '-1' },
          this.slots?.empty ? [this.slots.empty()] : this.item.getEmptyText()
        )
      ]
    }

    return [
      h(
        'ul',
        mergeProps(
          AriaStaticInclude.label(this.props.ariaLabel ?? this.item.getHeadline()),
          // Focusable from code: the last resort when no row control is left to take the focus
          { key: 'list', class: this.classes?.value.list, tabindex: '-1' }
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
        header: this.naming.getSubClass('header'),
        title: this.naming.getSubClass('title'),
        readAll: this.naming.getSubClass('readAll'),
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
    const children: VNode[] = [
      ...this.renderHeader(),
      ...this.renderList()
    ]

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
