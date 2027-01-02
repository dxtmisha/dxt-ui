import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'actionsAttrs', type: 'ConstrBind<ActionsProps>' },
  { name: 'actionsHide', type: 'boolean' },
  { name: 'actionsList', type: 'ConstrBind<ButtonProps>[]' },
  { name: 'actionsSecondary', type: 'ConstrBind<ButtonProps>[]' },
  { name: 'align', type: 'string', option: ['start', 'center'] },
  { name: 'badge', type: 'string | number | ConstrBind<BadgeProps>' },
  { name: 'badgeAttrs', type: 'ConstrBind<BadgeProps>' },
  { name: 'badgeDot', type: 'boolean' },
  { name: 'currency', type: 'string' },
  { name: 'description', type: 'string | number' },
  { name: 'descriptionId', type: 'string' },
  { name: 'featured', type: 'boolean' },
  { name: 'features', type: 'PricingCardFeatureValue[]' },
  { name: 'iconExcluded', type: 'IconValue<IconProps>' },
  { name: 'iconIncluded', type: 'IconValue<IconProps>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'period', type: 'NumberOrString' },
  { name: 'price', type: 'NumberOrString' },
  { name: 'priceAttrs', type: 'ConstrBind<PriceProps>' },
  { name: 'priceOld', type: 'NumberOrString' },
  { name: 'tag', type: 'string' },
  { name: 'tagHeader', type: 'string' },
  { name: 'textNotIncluded', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actions', description: `Custom action buttons / Пользовательские кнопки действий`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'default', description: `Extra content below the features / Доп. содержимое под возможностями`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'description', description: `Description slot/ Слот описания`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'feature', description: `Text of one feature / Текст одной возможности`, properties: [{ name: 'props', type: '(PricingCardFeatureItem) | undefined' }] },
  { name: 'label', description: `Label slot content/ Содержимое слота метки`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'price', description: `Replaces the price / Заменяет цену`, properties: [{ name: 'props', type: '(() => any) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'actions', description: `Click event for actions / Событие клика для действий`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'actionsLite', description: `Simple click event for actions / Простое событие клика для действий`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'actionsTo', description: `Route navigation of an action/ Переход по маршруту из действия`, properties: [{ name: 'value', type: 'EventClickValue' }] }
  // :eventsList [!] System label / Системная метка
]

export const PricingCardWikiData: WikiDataItem = {
  component: 'PricingCard',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
