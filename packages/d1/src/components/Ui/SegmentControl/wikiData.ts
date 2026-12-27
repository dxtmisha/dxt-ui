import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'divider', type: 'boolean' },
  { name: 'horizontalScrollAlign', type: 'string', option: ['block', 'left'] },
  { name: 'horizontalScrollAttrs', type: 'ConstrBind<HorizontalScrollProps>' },
  { name: 'horizontalScrollBleed', type: 'boolean' },
  { name: 'itemAttrs', type: 'ConstrBind<SegmentControlItemProps>' },
  { name: 'keyLabel', type: 'string' },
  { name: 'keyValue', type: 'string' },
  { name: 'list', type: 'ListRecord<SegmentControlItemProps>' },
  { name: 'modelSelected', type: 'ListSelectedList' },
  { name: 'onUpdate:modelSelected', type: 'ModelUpdateHandler<ListSelectedList>' },
  { name: 'onUpdate:selected', type: 'ModelUpdateHandler<ListSelectedList>' },
  { name: 'selected', type: 'ListSelectedList' },
  { name: 'size', type: 'string', option: ['sm', 'md', 'lg'] },
  { name: 'tag', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'leading', description: `Slot for content before the tabs / Слот для содержимого перед вкладками`, properties: [{ name: 'props', type: '(ConstrItem) | undefined' }] },
  { name: 'trailing', description: `Slot for content after the tabs / Слот для содержимого после вкладок`, properties: [{ name: 'props', type: '(ConstrItem) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `Full click event with MouseEvent/ Полное событие клика с MouseEvent`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'clickLite', description: `Lightweight click event/ Упрощённое событие клика`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'clickTo', description: `Navigation by the to property was requested/ Запрошен переход по свойству to`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'update:modelSelected', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'ListSelectedList' }] },
  { name: 'update:selected', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'ListSelectedList' }] }
  // :eventsList [!] System label / Системная метка
]

export const SegmentControlWikiData: WikiDataItem = {
  component: 'SegmentControl',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
