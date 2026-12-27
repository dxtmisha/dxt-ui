import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'disabled', type: 'boolean' },
  { name: 'hideSingle', type: 'boolean' },
  { name: 'modelValue', type: 'string', option: ['day', 'week', 'month', 'year'] },
  { name: 'onUpdate:modelValue', type: 'ModelUpdateHandler<CalendarBoardView>' },
  { name: 'onUpdate:value', type: 'ModelUpdateHandler<CalendarBoardView>' },
  { name: 'palette', type: 'string', option: ['white', 'red', 'orange', 'amber', 'yellow', 'lime', 'green', 'emerald', 'teal', 'cyan', 'sky', 'blue', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose', 'slate', 'gray', 'zinc', 'neutral', 'stone', 'black'] },
  { name: 'readonly', type: 'boolean' },
  { name: 'segmentControlAttrs', type: 'ConstrBind<SegmentControlPropsBasic>' },
  { name: 'showDay', type: 'boolean' },
  { name: 'showMonth', type: 'boolean' },
  { name: 'showWeek', type: 'boolean' },
  { name: 'showYear', type: 'boolean' },
  { name: 'textCalendar', type: 'TextValue' },
  { name: 'textDay', type: 'TextValue' },
  { name: 'textMonth', type: 'TextValue' },
  { name: 'textWeek', type: 'TextValue' },
  { name: 'textYear', type: 'TextValue' },
  { name: 'value', type: 'string', option: ['day', 'week', 'month', 'year'] },
  { name: 'views', type: 'readonly CalendarBoardView[]' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'change', description: `Emitted when the active view changes / Генерируется при изменении активного режима`, properties: [{ name: 'view', type: 'CalendarBoardView' }] },
  { name: 'select', description: `Emitted when a user selects a view / Генерируется при выборе режима пользователем`, properties: [{ name: 'view', type: 'CalendarBoardView' }] },
  { name: 'update:modelValue', description: `Update model value event/ Событие обновления значения модели`, properties: [{ name: 'value', type: 'CalendarBoardView' }] },
  { name: 'update:value', description: `Update value event/ Событие обновления значения`, properties: [{ name: 'value', type: 'CalendarBoardView' }] }
  // :eventsList [!] System label / Системная метка
]

export const CalendarBoardViewsWikiData: WikiDataItem = {
  component: 'CalendarBoardViews',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
