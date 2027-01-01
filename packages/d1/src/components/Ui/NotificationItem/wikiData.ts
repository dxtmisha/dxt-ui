import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'autoHide', type: 'boolean' },
  { name: 'avatar', type: 'string | ConstrBind<AvatarProps>' },
  { name: 'avatarAttrs', type: 'ConstrBind<AvatarProps>' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'description', type: 'string' },
  { name: 'detail', type: 'Record<string, any>' },
  { name: 'disabled', type: 'boolean' },
  { name: 'headline', type: 'string' },
  { name: 'href', type: 'string' },
  { name: 'icon', type: 'IconValue<IconProps>' },
  { name: 'iconAttrs', type: 'ConstrBind<IconProps>' },
  { name: 'iconDir', type: 'boolean' },
  { name: 'iconHide', type: 'boolean' },
  { name: 'iconPalette', type: 'boolean' },
  { name: 'iconRemove', type: 'IconValue<IconProps>' },
  { name: 'iconTurn', type: 'boolean' },
  { name: 'id', type: 'NotificationItemId' },
  { name: 'index', type: 'string | number' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'removable', type: 'boolean' },
  { name: 'selected', type: 'boolean' },
  { name: 'target', type: 'string', option: ['_blank', '_self', '_parent', '_top'] },
  { name: 'textClose', type: 'TextValue' },
  { name: 'textUnread', type: 'TextValue' },
  { name: 'time', type: 'string' },
  { name: 'timeTitle', type: 'string' },
  { name: 'to', type: 'string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric' },
  { name: 'unread', type: 'boolean' },
  { name: 'value', type: 'EventClickValue[\'value\']' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actions', description: `Buttons of the notification, outside the clickable area / Кнопки уведомления вне кликабельной области`, properties: [{ name: 'props', type: '(NotificationItemSlotData) | undefined' }] },
  { name: 'default', description: `Replaces the description / Заменяет текст уведомления`, properties: [{ name: 'props', type: '(NotificationItemSlotData) | undefined' }] },
  { name: 'icon', description: `Custom icon or picture / Пользовательская иконка или картинка`, properties: [{ name: 'props', type: '(NotificationItemSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `Full click event with MouseEvent/ Полное событие клика с MouseEvent`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'clickLite', description: `Lightweight click event/ Упрощённое событие клика`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'clickTo', description: `Navigation by the to property was requested/ Запрошен переход по свойству to`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'remove', description: `The dismiss button was pressed / Нажата кнопка скрытия`, properties: [{ name: 'id?', type: 'NotificationItemId | undefined' }] }
  // :eventsList [!] System label / Системная метка
]

export const NotificationItemWikiData: WikiDataItem = {
  component: 'NotificationItem',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
