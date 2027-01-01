import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'buttonAttrs', type: 'ConstrBind<ButtonProps>' },
  { name: 'controlHide', type: 'boolean' },
  { name: 'duration', type: 'number' },
  { name: 'iconPause', type: 'IconValue' },
  { name: 'iconPlay', type: 'IconValue' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'string' },
  { name: 'list', type: 'readonly TickerItem[]' },
  { name: 'paused', type: 'boolean' },
  { name: 'textPause', type: 'TextValue' },
  { name: 'textPlay', type: 'TextValue' },
  { name: 'textTicker', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'item', description: `Replaces the text of a news item / Заменяет текст новости`, properties: [{ name: 'props', type: '(TickerItem) | undefined' }] },
  { name: 'label', description: `Replaces the label / Заменяет метку`, properties: [{ name: 'props', type: '(Record<string, never>) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `A news item is clicked / Нажата новость`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'item', type: 'TickerItem' }] },
  { name: 'update:paused', description: `The movement is stopped or resumed / Движение остановлено или продолжено`, properties: [{ name: 'paused', type: 'boolean' }] }
  // :eventsList [!] System label / Системная метка
]

export const TickerWikiData: WikiDataItem = {
  component: 'Ticker',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
