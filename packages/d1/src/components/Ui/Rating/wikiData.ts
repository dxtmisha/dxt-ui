import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'count', type: 'NumberOrString' },
  { name: 'iconStar', type: 'IconValue<IconProps>' },
  { name: 'iconStarEmpty', type: 'IconValue<IconProps>' },
  { name: 'iconStarHalf', type: 'IconValue<IconProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'max', type: 'number' },
  { name: 'schema', type: 'boolean' },
  { name: 'textRating', type: 'TextValue' },
  { name: 'value', type: 'NumberOrString' },
  { name: 'valueHide', type: 'boolean' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'count', description: `Replaces the number of reviews / Заменяет количество отзывов`, properties: [{ name: 'props', type: '(RatingSlotData) | undefined' }] },
  { name: 'default', description: `Additional content at the end / Дополнительное содержимое в конце`, properties: [{ name: 'props', type: '(RatingSlotData) | undefined' }] },
  { name: 'item', description: `Replaces one star / Заменяет одну звезду`, properties: [{ name: 'props', type: '(RatingStar) | undefined' }] },
  { name: 'prefix', description: `Content before the stars / Содержимое перед звёздами`, properties: [{ name: 'props', type: '(RatingSlotData) | undefined' }] },
  { name: 'value', description: `Replaces the numeric value / Заменяет числовое значение`, properties: [{ name: 'props', type: '(RatingSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const RatingWikiData: WikiDataItem = {
  component: 'Rating',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
