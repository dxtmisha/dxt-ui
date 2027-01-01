import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'autoHide', type: 'boolean' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'headerHide', type: 'boolean' },
  { name: 'itemAttrs', type: 'ConstrBind<NotificationItemProps>' },
  { name: 'list', type: 'readonly NotificationListData[]' },
  { name: 'readAllHide', type: 'boolean' },
  { name: 'textMarkAllRead', type: 'TextValue' },
  { name: 'textNotificationEmpty', type: 'TextValue' },
  { name: 'textNotifications', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actions', description: `Buttons of a notification / Кнопки уведомления`, properties: [{ name: 'props', type: '(NotificationItemSlotData) | undefined' }] },
  { name: 'default', description: `Content after the list, for example a link to all notifications / Содержимое после списка, например ссылка на все уведомления`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'description', description: `Replaces the description of a notification / Заменяет текст уведомления`, properties: [{ name: 'props', type: '(NotificationItemSlotData) | undefined' }] },
  { name: 'empty', description: `Empty state content / Содержимое пустого состояния`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'icon', description: `Custom icon of a notification / Пользовательская иконка уведомления`, properties: [{ name: 'props', type: '(NotificationItemSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'readAll', description: `All notifications have to be marked as read / Нужно отметить все уведомления прочитанными` },
  { name: 'remove', description: `The dismiss button of a notification was pressed / Нажата кнопка скрытия уведомления`, properties: [{ name: 'id', type: 'NotificationItemId' }, { name: 'item', type: 'NotificationListData' }] },
  { name: 'select', description: `A notification was chosen / Выбрано уведомление`, properties: [{ name: 'id', type: 'NotificationItemId' }, { name: 'item', type: 'NotificationListData' }] }
  // :eventsList [!] System label / Системная метка
]

export const NotificationListWikiData: WikiDataItem = {
  component: 'NotificationList',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
