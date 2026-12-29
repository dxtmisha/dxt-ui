import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'ariaLabel', type: 'string' },
  { name: 'clientOnly', type: 'boolean' },
  { name: 'curve', type: 'string', option: ['smooth', 'linear', 'step'] },
  { name: 'data', type: 'ChartSparklineList' },
  { name: 'height', type: 'number' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'lineStyle', type: 'string', option: ['solid', 'dashed', 'dotted'] },
  { name: 'max', type: 'number' },
  { name: 'maxPoints', type: 'number' },
  { name: 'min', type: 'number' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'showEndPoint', type: 'boolean' },
  { name: 'showMinMax', type: 'boolean' },
  { name: 'size', type: 'string', option: ['sm', 'md', 'lg'] },
  { name: 'textChart', type: 'TextValue' },
  { name: 'variant', type: 'string', option: ['line', 'area', 'bar'] },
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

export const ChartSparklineWikiData: WikiDataItem = {
  component: 'ChartSparkline',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
