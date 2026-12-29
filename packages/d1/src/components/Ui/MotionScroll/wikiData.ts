import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'disabled', type: 'boolean' },
  { name: 'maxPage', type: 'number' },
  { name: 'minPage', type: 'number' },
  { name: 'modelPage', type: 'number' },
  { name: 'onUpdate:modelPage', type: 'ModelUpdateHandler<number>' },
  { name: 'onUpdate:page', type: 'ModelUpdateHandler<number>' },
  { name: 'page', type: 'number' },
  { name: 'preserveScroll', type: 'boolean' },
  { name: 'scrollbarAttrs', type: 'ConstrBind<ScrollbarPropsBasic>' },
  { name: 'step', type: 'number' },
  { name: 'tag', type: 'string' },
  { name: 'threshold', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'default', description: `Default scrollable content slot / Слот прокручиваемого содержимого по умолчанию`, properties: [{ name: 'props', type: '(MotionScrollSlot) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'pageChange', description: `Emitted whenever the active page changes / Генерируется при любом изменении активной страницы`, properties: [{ name: 'event', type: 'MotionScrollEvent' }] },
  { name: 'reachBottom', description: `Emitted when the bottom edge triggers a page increment / Генерируется при срабатывании нижней границы`, properties: [{ name: 'event', type: 'MotionScrollEvent' }] },
  { name: 'reachTop', description: `Emitted when the top edge triggers a page decrement / Генерируется при срабатывании верхней границы`, properties: [{ name: 'event', type: 'MotionScrollEvent' }] },
  { name: 'update:modelPage', description: `Update model page event/ Событие обновления страницы модели`, properties: [{ name: 'value', type: 'number' }] },
  { name: 'update:page', description: `Update page event/ Событие обновления страницы`, properties: [{ name: 'value', type: 'number' }] }
  // :eventsList [!] System label / Системная метка
]

export const MotionScrollWikiData: WikiDataItem = {
  component: 'MotionScroll',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
