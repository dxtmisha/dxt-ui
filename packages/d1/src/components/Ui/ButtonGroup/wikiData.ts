import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'area', type: 'string' },
  { name: 'ariaLabel', type: 'string' },
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'list', type: 'readonly ConstrBind<ButtonProps>[]' },
  { name: 'orientation', type: 'string', option: ['horizontal', 'vertical'] },
  { name: 'role', type: 'string' },
  { name: 'wrap', type: 'boolean' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Default slot for custom button elements / Слот по умолчанию для пользовательских кнопок`, properties: [{ name: 'props', type: '((props?: Record<string, unknown> | undefined) => any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `Full click event with MouseEvent/ Полное событие клика с MouseEvent`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'clickLite', description: `Lightweight click event/ Упрощённое событие клика`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'clickTo', description: `Navigation by the to property was requested/ Запрошен переход по свойству to`, properties: [{ name: 'value', type: 'EventClickValue' }] }
  // :eventsList [!] System label / Системная метка
]

export const ButtonGroupWikiData: WikiDataItem = {
  component: 'ButtonGroup',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
