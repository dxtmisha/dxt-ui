import { type StorybookProps, type StorybookSlots, type WikiDataItem } from '@dxtmisha/wiki'

import { wikiD1 } from '../../../wiki/wiki'
import { defaults } from './props'

const propsNames: StorybookProps = [
  // :propsList [!] System label / Системная метка
  { name: 'actionsAttrs', type: 'ConstrBind<ActionsPropsBasic>' },
  { name: 'actionsHide', type: 'boolean' },
  { name: 'actionsList', type: 'ConstrBind<ButtonPropsBasic>[]' },
  { name: 'actionsSecondary', type: 'ConstrBind<ButtonPropsBasic>[]' },
  { name: 'align', type: 'string', option: ['start', 'end', 'center'] },
  { name: 'description', type: 'string | number' },
  { name: 'descriptionId', type: 'string' },
  { name: 'headline', type: 'NumberOrString' },
  { name: 'image', type: 'string | ConstrBind<ImagePropsBasic>' },
  { name: 'imageAttrs', type: 'ConstrBind<ImagePropsBasic>' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'mediaPosition', type: 'string', option: ['background', 'start', 'end', 'top', 'bottom'] },
  { name: 'tag', type: 'string' },
  { name: 'tagHeader', type: 'string' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actions', description: `Custom action buttons / Пользовательские кнопки действий`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'default', description: `Extra content between the description and the buttons / Доп. содержимое между описанием и кнопками`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'description', description: `Description slot/ Слот описания`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'headline', description: `Short text above the title / Короткий текст над заголовком`, properties: [{ name: 'props', type: '(() => any) | undefined' }] },
  { name: 'label', description: `Label slot content/ Содержимое слота метки`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'media', description: `Custom media: video, carousel or illustration / Своё медиа: видео, карусель или иллюстрация`, properties: [{ name: 'props', type: '(() => any) | undefined' }] }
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

export const HeroWikiData: WikiDataItem = {
  component: 'Hero',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
