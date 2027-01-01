import {
  type ConstrBind,
  type ConstrItems,
  DesignLogicAbstract,
  isFilled
} from '@dxtmisha/functional'
import { ref } from 'vue'

import { AriaStaticInclude } from '../../classes/AriaStaticInclude'
import { EnabledInclude } from '../../classes/EnabledInclude'
import { EventClickInclude } from '../../classes/EventClickInclude'
import { TextInclude } from '../../classes/TextInclude'

import type { NotificationItemSlotData } from './basicTypes'
import type { NotificationItemProps } from './props'
import type {
  NotificationItemComponents,
  NotificationItemEmits,
  NotificationItemSlots
} from './types'

/** NotificationItem dependency constructors type / Тип конструкторов зависимостей NotificationItem */
export type NotificationItemConstructors = {
  /** Activity status constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Click and link handler constructor / Конструктор обработчика кликов и ссылок */
  event: typeof EventClickInclude
  /** Text localization constructor / Конструктор локализации текста */
  text: typeof TextInclude
}

/**
 * NotificationItem orchestrator class for one notification: a clickable area and a separate dismiss button.
 *
 * Класс-оркестратор NotificationItem для одного уведомления: кликабельная область и отдельная кнопка скрытия.
 */
export class NotificationItem extends DesignLogicAbstract<
  HTMLDivElement,
  NotificationItemComponents,
  NotificationItemEmits,
  NotificationItemSlots,
  NotificationItemProps,
  NotificationItemConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<NotificationItemConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [this.props]
    },
    event: {
      item: EventClickInclude,
      parameters: () => [
        this.props,
        () => this.i('enabled'),
        this.emits
      ]
    },
    text: TextInclude.getConstrItem(this.props)
  }

  /** Whether the notification has hidden itself / Скрыло ли себя уведомление */
  protected readonly hidden = ref<{ id?: NotificationItemProps['id'] }>()

  /**
   * Returns the tag of the clickable area.
   *
   * Возвращает тег кликабельной области.
   * @returns tag name / название тега
   */
  get tag(): 'a' | 'button' {
    return isFilled(this.props.href) || isFilled(this.props.to) ? 'a' : 'button'
  }

  /**
   * Returns data passed to the slots.
   *
   * Возвращает данные, передаваемые в слоты.
   * @returns slot data / данные слотов
   */
  get slotData(): NotificationItemSlotData {
    return {
      id: this.props.id,
      headline: this.props.headline,
      description: this.props.description,
      time: this.props.time
    }
  }

  /**
   * Checks whether the notification is shown.
   *
   * Проверяет, показывается ли уведомление.
   * @returns true if it has not hidden itself / true, если оно себя не скрыло
   */
  isRender(): boolean {
    return !this.hidden.value || this.hidden.value.id !== this.props.id
  }

  /**
   * Returns the bindings of the clickable area.
   *
   * Возвращает привязки кликабельной области.
   * @returns bindings / привязки
   */
  getMainBinds(): ConstrBind {
    const isLink = this.tag === 'a'
    const disabled = Boolean(this.props.disabled)

    return {
      ...(isLink ? this.i('event').href : { type: 'button', disabled: disabled || undefined }),
      ...(isLink && disabled ? { ...AriaStaticInclude.disabled(true), tabindex: '-1' } : {}),
      onClick: this.i('event').onClick
    }
  }

  /**
   * Returns the properties of the dismiss button.
   *
   * Возвращает свойства кнопки скрытия.
   * @returns button properties / свойства кнопки
   */
  getRemoveBinds(): ConstrBind {
    return {
      type: 'button',
      icon: this.props.iconRemove,
      disabled: this.props.disabled,
      onClick: this.onRemove,
      ...AriaStaticInclude.label(this.i('text').close)
    }
  }

  /**
   * Returns the text read by screen readers for an unread notification.
   *
   * Возвращает текст, который экранный диктор читает для непрочитанного уведомления.
   * @returns status text / текст статуса
   */
  getUnreadText(): string | undefined {
    return this.i('text').unread
  }

  /** Requests to dismiss the notification and hides it with 'autoHide' / Запрашивает скрытие уведомления и скрывает его при 'autoHide' */
  readonly onRemove = (): void => {
    if (!this.props.disabled) {
      // Read before emitting: the parent may already pass the next notification in the handler
      const id = this.props.id

      this.emits?.('remove', id)

      if (this.props.autoHide) {
        this.hidden.value = { id }
      }
    }
  }
}
