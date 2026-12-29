import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'active', type: 'boolean' },
  { name: 'animationShow', type: 'boolean' },
  { name: 'animationType', type: 'string', option: ['type1', 'type2'] },
  { name: 'ariaLabel', type: 'string' },
  { name: 'asPalette', type: 'boolean' },
  { name: 'circle', type: 'boolean' },
  { name: 'detail', type: 'Record<string, any>' },
  { name: 'dir', type: 'boolean' },
  { name: 'disabled', type: 'boolean' },
  { name: 'dynamic', type: 'boolean' },
  { name: 'end', type: 'boolean' },
  { name: 'error', type: 'boolean' },
  { name: 'hide', type: 'boolean' },
  { name: 'high', type: 'boolean' },
  { name: 'href', type: 'string' },
  { name: 'icon', type: 'ImageValue<ImageProps>' },
  { name: 'iconActive', type: 'ImageValue<ImageProps>' },
  { name: 'index', type: 'string | number' },
  { name: 'inverse', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'noPointerEvents', type: 'boolean' },
  { name: 'overlay', type: 'boolean' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'rect', type: 'boolean' },
  { name: 'role', type: 'string' },
  { name: 'rounded', type: 'string', option: ['auto', 'sm', 'md', 'lg', 'xl', 'full'] },
  { name: 'size', type: 'string', option: ['auto', 'x', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl', '8xl', '9xl'] },
  { name: 'square', type: 'boolean' },
  { name: 'start', type: 'boolean' },
  { name: 'success', type: 'boolean' },
  { name: 'tabindex', type: 'string | number' },
  { name: 'target', type: 'string', option: ['_blank', '_self', '_parent', '_top'] },
  { name: 'to', type: 'string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric' },
  { name: 'turn', type: 'boolean' },
  { name: 'value', type: 'EventClickValue[\'value\']' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Slot for custom icon content / Слот для пользовательского контента иконки`, properties: [{ name: 'props', type: '(unknown) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `Full click event with MouseEvent/ Полное событие клика с MouseEvent`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'clickLite', description: `Lightweight click event/ Упрощённое событие клика`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'clickTo', description: `Navigation by the to property was requested/ Запрошен переход по свойству to`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'load', description: `Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`, properties: [{ name: 'image', type: 'ImageEventData' }] }
  // :eventsList [!] System label / Системная метка
]

export const IconWikiData: WikiDataItem = {
  component: 'Icon',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
