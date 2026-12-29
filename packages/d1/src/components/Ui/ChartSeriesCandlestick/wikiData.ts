import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'borderRadius', type: 'number' },
  { name: 'candleStyle', type: 'string', option: ['filled', 'hollow'] },
  { name: 'data', type: 'ChartDataList' },
  { name: 'direction', type: 'string', option: ['x', 'y'] },
  { name: 'focusIndex', type: 'number' },
  { name: 'gridLines', type: 'ChartGridLineList' },
  { name: 'height', type: 'number' },
  { name: 'label', type: 'string' },
  { name: 'maxPoints', type: 'number' },
  { name: 'maxSize', type: 'number' },
  { name: 'maxX', type: 'number' },
  { name: 'maxY', type: 'number' },
  { name: 'minX', type: 'number' },
  { name: 'minY', type: 'number' },
  { name: 'name', type: 'string' },
  { name: 'paddingTop', type: 'number' },
  { name: 'paddingX', type: 'number' },
  { name: 'paddingY', type: 'number' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'paletteNegative', type: 'string' },
  { name: 'palettePositive', type: 'string' },
  { name: 'resolution', type: 'number' },
  { name: 'stackedX', type: 'boolean' },
  { name: 'stackedY', type: 'boolean' },
  { name: 'tickCountX', type: 'number' },
  { name: 'tickCountY', type: 'number' },
  { name: 'tickRounding', type: 'number' },
  { name: 'wickWidth', type: 'number' },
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

export const ChartSeriesCandlestickWikiData: WikiDataItem = {
  component: 'ChartSeriesCandlestick',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
