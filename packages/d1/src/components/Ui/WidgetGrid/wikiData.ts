import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'adaptive', type: 'Partial<Record<WidgetBreakpoint, WidgetGridView>>' },
  { name: 'cellHeight', type: 'string | number' },
  { name: 'cellWidth', type: 'string | number' },
  { name: 'collision', type: 'string', option: ['push', 'swap', 'prevent'] },
  { name: 'columns', type: 'string', option: ['auto'] },
  { name: 'dragHandle', type: 'string' },
  { name: 'editable', type: 'boolean' },
  { name: 'gap', type: 'string | number' },
  { name: 'list', type: 'WidgetGridItem[]' },
  { name: 'mode', type: 'string', option: ['auto', 'dense', 'free', 'rows', 'compact'] },
  { name: 'rows', type: 'string', option: ['auto'] },
  { name: 'textWidgetHint', type: 'TextValue' },
  { name: 'textWidgetPosition', type: 'TextValue' },
  { name: 'textWidgetResize', type: 'TextValue' },
  { name: 'textWidgetResizeHint', type: 'TextValue' },
  { name: 'widgetAttrs', type: 'ConstrBind<WidgetProps>' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Static widgets, used without the list / Статичные виджеты, используются без списка`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'item', description: `Content of a widget of the list / Содержимое виджета из списка`, properties: [{ name: 'props', type: '(WidgetGridSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'change', properties: [{ name: 'data', type: 'WidgetGridChange' }] },
  { name: 'update:list', properties: [{ name: 'list', type: 'WidgetGridItem[]' }] }
  // :eventsList [!] System label / Системная метка
]

export const WidgetGridWikiData: WikiDataItem = {
  component: 'WidgetGrid',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
