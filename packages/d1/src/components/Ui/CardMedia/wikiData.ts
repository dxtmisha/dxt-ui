import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'actionsAttrs', type: 'ConstrBind<ActionsProps>' },
  { name: 'actionsHide', type: 'boolean' },
  { name: 'actionsInert', type: 'boolean' },
  { name: 'actionsList', type: 'ConstrBind<ButtonProps>[]' },
  { name: 'actionsSecondary', type: 'ConstrBind<ButtonProps>[]' },
  { name: 'autoplayOnHover', type: 'number | boolean' },
  { name: 'badges', type: 'CardMediaBadge<BadgeProps>[]' },
  { name: 'badgesDirection', type: 'string', option: ['vertical', 'horizontal'] },
  { name: 'carouselAttrs', type: 'ConstrBind<CarouselProps>' },
  { name: 'image', type: 'string | ConstrBind<ImageProps>' },
  { name: 'imageAttrs', type: 'ConstrBind<ImageProps>' },
  { name: 'inheritRounded', type: 'boolean' },
  { name: 'isSkeleton', type: 'boolean' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actions', description: `Replaces the action buttons / Заменяет кнопки действий`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] },
  { name: 'badges', description: `Replaces the badges / Заменяет бейджи`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] },
  { name: 'bottomActions', description: `Buttons in the bottom corner / Кнопки в нижнем углу`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] },
  { name: 'default', description: `Replaces the image or carousel / Заменяет изображение или карусель`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] },
  { name: 'overlay', description: `Content over the bottom of the media / Содержимое поверх нижней части медиа`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'actions', description: `Click event for actions / Событие клика для действий`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'actionsLite', description: `Simple click event for actions / Простое событие клика для действий`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'actionsTo', description: `Route navigation of an action/ Переход по маршруту из действия`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'load', description: `Event for the loaded source, including browser-selected responsive candidates / Событие загрузки источника, включая выбранные браузером адаптивные варианты`, properties: [{ name: 'image', type: 'ImageEventData' }] }
  // :eventsList [!] System label / Системная метка
]

export const CardMediaWikiData: WikiDataItem = {
  component: 'CardMedia',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
