import {
  type ConstrBind,
  type ConstrEmit,
  type ConstrItems,
  type DesignComponents,
  type DesignName,
  DesignLogicAbstract,
  isDomRuntime
} from '@dxtmisha/functional'
import { computed, nextTick, ref, type Ref, watch } from 'vue'

import { ListFocusInclude } from '../../classes/ListFocusInclude'
import { TextInclude } from '../../classes/TextInclude'
import { type NotificationItemId, NotificationItemInclude } from '../NotificationItem'

import type { NotificationListData } from './basicTypes'
import type { NotificationListProps } from './props'
import type {
  NotificationListComponents,
  NotificationListEmits,
  NotificationListSlots
} from './types'

/** NotificationList dependency constructors type / Тип конструкторов зависимостей NotificationList */
export type NotificationListConstructors = {
  /** Row include constructor / Конструктор подключения строк */
  list: typeof NotificationItemInclude
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * NotificationList orchestrator class for a notification centre.
 * The component does not change the data itself: the parent updates it after an event.
 *
 * Класс-оркестратор NotificationList для центра уведомлений.
 * Компонент сам не меняет данные: родитель обновляет их после события.
 */
export class NotificationList extends DesignLogicAbstract<
  HTMLDivElement,
  NotificationListComponents,
  NotificationListEmits,
  NotificationListSlots,
  NotificationListProps,
  NotificationListConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<NotificationListConstructors> = {
    list: {
      item: NotificationItemInclude,
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    },
    text: TextInclude.getConstrItem(this.props)
  }

  /** Identifiers of the notifications hidden by the list / Идентификаторы уведомлений, скрытых списком */
  protected readonly hidden = ref<NotificationItemId[]>([])

  /** Notifications that are shown: hidden ones are left out / Отображаемые уведомления без скрытых */
  readonly list = computed<NotificationListData[]>(() => {
    const hidden = new Set(this.hidden.value)

    return this.props.list?.filter(item => !hidden.has(item.id)) ?? []
  })

  /** Keeps the focus inside the list / Сохраняет фокус внутри списка */
  protected readonly focus = new ListFocusInclude(
    this.element,
    () => this.naming.getSubClass('item'),
    () => [this.naming.getSubClass('empty'), this.naming.getSubClass('list')]
  )

  /**
   * Creates the logic and watches the list and its unread rows.
   *
   * Создаёт логику и следит за списком и непрочитанными строками.
   * @param props component properties / свойства компонента
   * @param element root element / корневой элемент
   * @param naming naming of the design / именование дизайна
   * @param components connected components / подключённые компоненты
   * @param slots component slots / слоты компонента
   * @param emits event dispatcher / функция отправки событий
   */
  constructor(
    props: Readonly<NotificationListProps>,
    element: Ref<HTMLDivElement | undefined>,
    naming: DesignName,
    components?: DesignComponents<NotificationListComponents, NotificationListProps>,
    slots?: NotificationListSlots,
    emits?: ConstrEmit<NotificationListEmits>
  ) {
    super(props, element, naming, components, slots, emits)

    watch(() => this.props.list?.map(item => item.id), this.onListChange)
    watch(() => this.hasUnread(), this.onUnreadChange)
  }

  /**
   * Returns the headline of the list.
   *
   * Возвращает заголовок списка.
   * @returns headline / заголовок
   */
  getHeadline(): string | undefined {
    return this.i('text').notifications
  }

  /**
   * Returns the text of the empty state.
   *
   * Возвращает текст пустого состояния.
   * @returns empty text / текст пустого списка
   */
  getEmptyText(): string | undefined {
    return this.i('text').notificationEmpty
  }

  /**
   * Checks whether the list has unread notifications.
   *
   * Проверяет, есть ли непрочитанные уведомления.
   * @returns true if there are unread ones / true, если есть непрочитанные
   */
  hasUnread(): boolean {
    return this.list.value.some(item => item.unread)
  }

  /**
   * Returns the properties of one notification.
   *
   * Возвращает свойства одного уведомления.
   * @param item notification data / данные уведомления
   * @returns row properties / свойства строки
   */
  getItemBinds(item: NotificationListData): ConstrBind {
    return {
      ...item,
      onClick: () => this.emits?.('select', item.id, item),
      // A row with a router address reports clickTo instead of click
      onClickTo: () => this.emits?.('select', item.id, item),
      onRemove: () => this.onRemove(item)
    }
  }

  /**
   * Returns the properties of the read-all button.
   *
   * Возвращает свойства кнопки «прочитать всё».
   * @returns button properties / свойства кнопки
   */
  getReadAllBinds(): ConstrBind {
    return {
      type: 'button',
      label: this.i('text').markAllRead,
      onClick: this.onReadAll
    }
  }

  /**
   * Requests to dismiss a notification and hides its row with 'autoHide'.
   *
   * Запрашивает скрытие уведомления и скрывает его строку при 'autoHide'.
   * @param item notification data / данные уведомления
   */
  readonly onRemove = (item: NotificationListData): void => {
    const restore = this.focus.capture(true)

    this.emits?.('remove', item.id, item)

    if (this.props.autoHide || this.props.itemAttrs?.autoHide || item.autoHide) {
      this.hidden.value.push(item.id)
    }

    // The focused row may be gone after the update, either hidden here or removed by the parent
    restore()
  }

  /** Requests to mark everything as read / Запрашивает отметку всего как прочитанного */
  readonly onReadAll = (): void => {
    this.emits?.('readAll')
  }

  /**
   * Forgets hidden ids that have left the list, so a returned notification is shown again.
   *
   * Забывает скрытые идентификаторы, покинувшие список, чтобы возвращённое уведомление снова показалось.
   * @param ids ids of the current list / идентификаторы текущего списка
   */
  protected readonly onListChange = (ids?: NotificationItemId[]): void => {
    if (this.hidden.value.length) {
      const present = new Set(ids)

      this.hidden.value = this.hidden.value.filter(id => present.has(id))
    }
  }

  /**
   * Keeps the focus inside the list when the focused read-all button disappears.
   *
   * Сохраняет фокус внутри списка, когда исчезает кнопка «прочитать всё» с фокусом.
   * @param unread whether unread rows are left / остались ли непрочитанные строки
   */
  protected readonly onUnreadChange = (unread: boolean): void => {
    if (unread || !isDomRuntime()) {
      return
    }

    const button = this.element.value?.querySelector(`.${this.naming.getSubClass('readAll')}`)

    if (button && button === document.activeElement) {
      nextTick(() => {
        if (this.focus.isLost()) {
          this.focus.focus(0)
        }
      }).then()
    }
  }
}
