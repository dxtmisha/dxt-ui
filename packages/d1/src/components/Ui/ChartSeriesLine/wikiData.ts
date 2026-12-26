import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'curve', type: 'string', option: ['smooth', 'linear'] },
  { name: 'data', type: 'ChartDataList' },
  { name: 'direction', type: 'string', option: ['x', 'y'] },
  { name: 'emptyHeight', type: 'number' },
  { name: 'emptyInset', type: 'number' },
  { name: 'focusIndex', type: 'number' },
  { name: 'gridLines', type: 'ChartGridLineList' },
  { name: 'height', type: 'number' },
  { name: 'label', type: 'string' },
  { name: 'labelVisibility', type: 'string', option: ['all', 'edge', 'start', 'end', 'none'] },
  { name: 'lineSize', type: 'string', option: ['sm', 'md', 'lg', 'xl'] },
  { name: 'lineStyle', type: 'string', option: ['solid', 'dashed', 'dotted'] },
  { name: 'maxX', type: 'number' },
  { name: 'maxY', type: 'number' },
  { name: 'minX', type: 'number' },
  { name: 'minY', type: 'number' },
  { name: 'mutedStroke', type: 'boolean' },
  { name: 'name', type: 'string' },
  { name: 'paddingTop', type: 'number' },
  { name: 'paddingX', type: 'number' },
  { name: 'paddingY', type: 'number' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'paletteGradient', type: 'readonly [string, string]' },
  { name: 'pointVisibility', type: 'string', option: ['all', 'edge', 'start', 'end', 'none'] },
  { name: 'resolution', type: 'number' },
  { name: 'showArea', type: 'boolean' },
  { name: 'stackedX', type: 'boolean' },
  { name: 'stackedY', type: 'boolean' },
  { name: 'tickCountX', type: 'number' },
  { name: 'tickCountY', type: 'number' },
  { name: 'variant', type: 'string', option: ['default', 'muted', 'ghost', 'subtle', 'solid'] },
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
