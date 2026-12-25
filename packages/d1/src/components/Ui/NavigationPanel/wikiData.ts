import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'adaptive', type: 'string', option: ['compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl', 'fullSm', 'fullMd', 'fullLg', 'fullXl', 'full2xl'] },
  { name: 'compact', type: 'boolean' },
  { name: 'disabled', type: 'boolean' },
  { name: 'keyLabel', type: 'string' },
  { name: 'keyValue', type: 'string' },
  { name: 'listBottom', type: 'NavigationPanelListRecord<NavigationItemProps>' },
  { name: 'listBottomCompact', type: 'NavigationPanelListRecord<NavigationItemProps>' },
  { name: 'listTop', type: 'NavigationPanelListRecord<NavigationItemProps>' },
  { name: 'listTopCompact', type: 'NavigationPanelListRecord<NavigationItemProps>' },
  { name: 'menu', type: 'string' },
  { name: 'modelCompact', type: 'boolean' },
  { name: 'modelMenu', type: 'string' },
  { name: 'motionAxisAttrs', type: 'ConstrBind<MotionAxisProps>' },
  { name: 'motionFadeAttrs', type: 'ConstrBind<MotionFadeProps>' },
  { name: 'navigationListAttrs', type: 'ConstrBind<NavigationListProps>' },
  { name: 'navigationRailAttrs', type: 'ConstrBind<NavigationRailProps>' },
  { name: 'onUpdate:compact', type: 'ModelUpdateHandler<boolean>' },
  { name: 'onUpdate:menu', type: 'ModelUpdateHandler<string > | undefined' },
  { name: 'onUpdate:modelCompact', type: 'ModelUpdateHandler<boolean>' },
  { name: 'onUpdate:modelMenu', type: 'ModelUpdateHandler<string > | undefined' },
  { name: 'selected', type: 'ListSelectedList' },
  { name: 'tag', type: 'string', option: ['nav', 'div', 'aside'] },
  { name: 'textNavigation', type: 'TextValue' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'footer', description: `Content below the menu lists / Содержимое под списками меню`, properties: [{ name: 'props', type: '(NavigationPanelSlotProps) | undefined' }] },
  { name: 'header', description: `Content above the menu lists / Содержимое над списками меню`, properties: [{ name: 'props', type: '(NavigationPanelSlotProps) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'click', description: `Full click event with MouseEvent/ Полное событие клика с MouseEvent`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'clickLite', description: `Lightweight click event/ Упрощённое событие клика`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'clickTo', description: `Navigation by the to property was requested/ Запрошен переход по свойству to`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'update:compact', description: `Update compact event/ Событие обновления компактности`, properties: [{ name: 'value', type: 'boolean' }] },
  { name: 'update:menu', description: `Update menu event/ Событие обновления меню`, properties: [{ name: 'value', type: 'string | undefined' }] },
  { name: 'update:modelCompact', description: `Update model compact event/ Событие обновления компактности модели`, properties: [{ name: 'value', type: 'boolean' }] },
  { name: 'update:modelMenu', description: `Update model menu event/ Событие обновления меню модели`, properties: [{ name: 'value', type: 'string | undefined' }] }
  // :eventsList [!] System label / Системная метка
]

export const NavigationPanelWikiData: WikiDataItem = {
  component: 'NavigationPanel',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
