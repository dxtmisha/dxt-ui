import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'adaptive', type: 'string', option: ['full', 'oldBelowAlways', 'oldBelowSm', 'oldBelowMd', 'oldBelowLg', 'oldBelowXl', 'oldBelow2xl'] },
  { name: 'container', type: 'string', option: ['oldBelowSm', 'oldBelowMd', 'oldBelowLg', 'oldBelowXl', 'oldBelow2xl'] },
  { name: 'currency', type: 'string' },
  { name: 'discountHide', type: 'boolean' },
  { name: 'formattedNumberAttrs', type: 'ConstrBind<FormattedNumberPropsBasic>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'language', type: 'string' },
  { name: 'prefix', type: 'string' },
  { name: 'schema', type: 'boolean' },
  { name: 'suffix', type: 'string' },
  { name: 'textPriceOld', type: 'TextValue' },
  { name: 'value', type: 'NumberOrString' },
  { name: 'valueOld', type: 'NumberOrString' },
  { name: 'valueOldAttrs', type: 'ConstrBind<FormattedNumberPropsBasic>' },
  { name: 'vertical', type: 'boolean' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Additional content at the end / Дополнительное содержимое в конце`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'discount', description: `Replaces the discount / Заменяет скидку`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'old', description: `Replaces the old price / Заменяет старую цену`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'prefix', description: `Content before the price / Содержимое перед ценой`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'suffix', description: `Content after the price / Содержимое после цены`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'value', description: `Replaces the current price / Заменяет текущую цену`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  // :eventsList [!] System label / Системная метка
]

export const PriceWikiData: WikiDataItem = {
  component: 'Price',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
