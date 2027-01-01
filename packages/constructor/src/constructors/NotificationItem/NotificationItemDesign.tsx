import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  DesignConstructorAbstract,
  getBind,
  getObjectNoUndefined,
  isFilled,
  isString
} from '@dxtmisha/functional'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { NotificationItem } from './NotificationItem'

import type { NotificationItemProps } from './props'
import type {
  NotificationItemClasses,
  NotificationItemComponents,
  NotificationItemEmits,
  NotificationItemExpose,
  NotificationItemSlots
} from './types'

/**
 * NotificationItemDesign rendering and composition class.
 *
 * Класс рендеринга и композиции NotificationItemDesign.
 */
export class NotificationItemDesign<
  COMP extends NotificationItemComponents,
  EXPOSE extends NotificationItemExpose,
  CLASSES extends NotificationItemClasses,
  P extends NotificationItemProps
> extends DesignConstructorAbstract<
    HTMLDivElement,
    COMP,
    NotificationItemEmits,
    EXPOSE,
    NotificationItemSlots,
    CLASSES,
    P
  > {
  /** NotificationItem logic constructor / Логический конструктор NotificationItem */
  protected readonly item: NotificationItem

  /**
   * Constructor for creating a NotificationItemDesign instance.
   *
   * Конструктор для создания экземпляра NotificationItemDesign.
   * @param name class name / название класса
   * @param props properties / свойства
   * @param options list of additional parameters / список дополнительных параметров
   * @param ItemConstructor constructors item class / класс элемента конструкторов
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, NotificationItemEmits, P>,
    ItemConstructor: typeof NotificationItem = NotificationItem
  ) {
    super(
      name,
      props,
      options
    )

    this.item = this.createLogic(ItemConstructor)
  }

  /**
   * Renders the picture of the notification: slot, avatar or icon. It is decorative.
   *
   * Рендерит картинку уведомления: слот, аватар или иконку. Она декоративная.
   * @returns picture VNodes / VNode картинки
   */
  readonly renderIcon = (): VNode[] => {
    const slot = this.slots?.icon
    const avatar = this.props.avatar
    let content: VNode[] | undefined

    if (slot) {
      content = [slot(this.item.slotData)]
    } else if (avatar) {
      const avatarData = mergeProps(
        isString(avatar) ? { image: avatar } : avatar,
        this.props.avatarAttrs ?? {}
      )

      content = this.components?.render(
        'avatar',
        mergeProps(
          {
            label: avatarData.image ? undefined : this.props.headline,
            reduction: true,
            // Decorative inside a clickable row: readonly drops the button role of the avatar
            readonly: true,
            tabindex: '-1'
          },
          avatarData
        )
      )
    } else if (isFilled(this.props.icon)) {
      content = this.components?.render(
        'icon',
        getBind(this.props.icon, this.props.iconAttrs ?? {}, 'icon')
      )
    }

    if (!content?.length) {
      return []
    }

    return [
      h(
        'span',
        mergeProps(AriaStaticInclude.hidden(), { key: 'icon', class: this.classes?.value.icon }),
        content
      )
    ]
  }

  /**
   * Renders the headline, the description and the time.
   *
   * Рендерит заголовок, описание и время.
   * @returns content VNode / VNode содержимого
   */
  readonly renderContent = (): VNode => {
    const slot = this.slots?.default
    const description = slot ? [slot(this.item.slotData)] : this.props.description
    const children: VNode[] = []

    if (this.props.unread) {
      children.push(h('span', { key: 'status', class: this.classes?.value.status }, this.item.getUnreadText()))
    }

    if (isFilled(this.props.headline)) {
      children.push(h('span', { key: 'title', class: this.classes?.value.title }, this.props.headline))
    }

    if (description?.length) {
      children.push(h('span', { key: 'description', class: this.classes?.value.description }, description))
    }

    if (isFilled(this.props.time)) {
      children.push(h('time', { key: 'time', class: this.classes?.value.time, title: this.props.timeTitle }, this.props.time))
    }

    return h('span', { key: 'content', class: this.classes?.value.content }, children)
  }

  /**
   * Renders the buttons placed outside the clickable area.
   *
   * Рендерит кнопки, расположенные вне кликабельной области.
   * @returns actions VNodes / VNode кнопок
   */
  readonly renderActions = (): VNode[] => {
    if (!this.slots?.actions) {
      return []
    }

    return [h('div', { key: 'actions', class: this.classes?.value.actions }, [this.slots.actions(this.item.slotData)])]
  }

  /**
   * Renders the dismiss button.
   *
   * Рендерит кнопку скрытия.
   * @returns button VNodes / VNode кнопки
   */
  readonly renderRemove = (): VNode[] => {
    if (!this.props.removable) {
      return []
    }

    return this.components?.render(
      'button',
      mergeProps(
        getObjectNoUndefined(this.item.getRemoveBinds()),
        getObjectNoUndefined(this.props.buttonAttrs ?? {}),
        { class: this.classes?.value.remove }
      ),
      undefined,
      'notificationRemove'
    ) ?? []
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
        area: this.naming.getSubClass('area'),
        icon: this.naming.getSubClass('icon'),
        content: this.naming.getSubClass('content'),
        title: this.naming.getSubClass('title'),
        description: this.naming.getSubClass('description'),
        time: this.naming.getSubClass('time'),
        status: this.naming.getSubClass('status'),
        actions: this.naming.getSubClass('actions'),
        remove: this.naming.getSubClass('remove')
        // :classes [!] System label / Системная метка
      },
      // Wraps the area and the buttons, so that the buttons move below the text in a narrow row
      body: this.naming.getSubClass('body')
    } as Partial<CLASSES>
  }

  /**
   * A method for rendering.
   *
   * Метод для рендеринга.
   * @returns virtual node of the root element, or nothing when it has hidden itself / виртуальный узел корневого элемента или ничего, если он себя скрыл
   */
  protected initRender(): VNode | undefined {
    if (!this.item.isRender()) {
      return undefined
    }

    const area = h(
      this.item.tag,
      mergeProps(this.item.getMainBinds(), { key: 'main', class: this.classes?.value.area }),
      [
        ...this.renderIcon(),
        this.renderContent()
      ]
    )
    const actions = this.renderActions()

    return h(
      'div',
      mergeProps(
        this.getAttrs(),
        this.getRootBindings()
      ),
      [
        ...(actions.length
          ? [h('div', { key: 'body', class: this.classes?.value.body }, [area, ...actions])]
          : [area]),
        ...this.renderRemove()
      ]
    )
  }
}
