import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'dasharray', type: 'boolean' },
  { name: 'data', type: 'ChartDataList' },
  { name: 'direct', type: 'boolean' },
  { name: 'direction', type: 'string', option: ['x', 'y'] },
  { name: 'factor', type: 'number' },
  { name: 'focusIndex', type: 'number' },
  { name: 'gridLine', type: 'ChartGridLineList' },
  { name: 'height', type: 'number' },
  { name: 'isSumX', type: 'boolean' },
  { name: 'isSumY', type: 'boolean' },
  { name: 'label', type: 'string' },
  { name: 'lineGhost', type: 'boolean' },
  { name: 'lineSize', type: 'string', option: ['sm', 'md', 'lg', 'xl'] },
  { name: 'lineX', type: 'number' },
  { name: 'lineY', type: 'number' },
  { name: 'maxValueX', type: 'number' },
  { name: 'maxValueY', type: 'number' },
  { name: 'minValueX', type: 'number' },
  { name: 'minValueY', type: 'number' },
  { name: 'name', type: 'string' },
  { name: 'noneHeight', type: 'number' },
  { name: 'noneShift', type: 'number' },
  { name: 'paddingTop', type: 'number' },
  { name: 'paddingX', type: 'number' },
  { name: 'paddingY', type: 'number' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'paletteGradient', type: 'readonly [string, string]' },
  { name: 'showBackground', type: 'boolean' },
  { name: 'showLabel', type: 'string', option: ['all', 'edge', 'start', 'end', 'none'] },
  { name: 'showPoint', type: 'string', option: ['all', 'edge', 'start', 'end', 'none'] },
  { name: 'variant', type: 'string', option: ['explicit', 'mute', 'ghost', 'onsubtle', 'solid'] },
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

export const ChartSeriesLineWikiData: WikiDataItem = {
  component: 'ChartSeriesLine',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
