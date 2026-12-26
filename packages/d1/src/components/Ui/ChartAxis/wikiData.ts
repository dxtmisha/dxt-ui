import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'axis', type: 'string', option: ['x', 'y'] },
  { name: 'direction', type: 'string', option: ['x', 'y'] },
  { name: 'factor', type: 'number' },
  { name: 'gridLine', type: 'ChartGridLineList' },
  { name: 'height', type: 'number' },
  { name: 'isSumX', type: 'boolean' },
  { name: 'isSumY', type: 'boolean' },
  { name: 'items', type: 'readonly ChartAxisInputItem[]' },
  { name: 'lineX', type: 'number' },
  { name: 'lineY', type: 'number' },
  { name: 'maxValueX', type: 'number' },
  { name: 'maxValueY', type: 'number' },
  { name: 'minValueX', type: 'number' },
  { name: 'minValueY', type: 'number' },
  { name: 'paddingTop', type: 'number' },
  { name: 'paddingX', type: 'number' },
  { name: 'paddingY', type: 'number' },
  { name: 'width', type: 'number' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const ChartAxisWikiData: WikiDataItem = {
  component: 'ChartAxis',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
