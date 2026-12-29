import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'adaptive', type: 'Partial<Record<WidgetBreakpoint, WidgetPlacement>>' },
  { name: 'contentActive', type: 'boolean' },
  { name: 'contentInert', type: 'boolean' },
  { name: 'editing', type: 'boolean' },
  { name: 'handleDescribedby', type: 'string' },
  { name: 'height', type: 'string | number' },
  { name: 'resizable', type: 'boolean' },
  { name: 'tag', type: 'string' },
  { name: 'textWidgetResize', type: 'TextValue' },
  { name: 'value', type: 'string' },
  { name: 'width', type: 'string | number' },
  { name: 'x', type: 'string | number' },
  { name: 'y', type: 'string | number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Content of the widget / Содержимое виджета`, properties: [{ name: 'props', type: '(any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const WidgetWikiData: WikiDataItem = {
  component: 'Widget',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
