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
  { name: 'articleMetaAttrs', type: 'ConstrBind<ArticleMetaProps>' },
  { name: 'author', type: 'string' },
  { name: 'autoplayOnHover', type: 'number | boolean' },
  { name: 'badges', type: 'CardMediaBadge<BadgeProps>[]' },
  { name: 'badgesDirection', type: 'string', option: ['vertical', 'horizontal'] },
  { name: 'cardMediaAttrs', type: 'ConstrBind<CardMediaProps>' },
  { name: 'carouselAttrs', type: 'ConstrBind<CarouselProps>' },
  { name: 'date', type: 'NumberOrStringOrDate' },
  { name: 'description', type: 'string | number' },
  { name: 'descriptionId', type: 'string' },
  { name: 'detail', type: 'Record<string, any>' },
  { name: 'featured', type: 'boolean' },
  { name: 'horizontal', type: 'boolean' },
  { name: 'href', type: 'string' },
  { name: 'image', type: 'string | ConstrBind<ImageProps>' },
  { name: 'imageAttrs', type: 'ConstrBind<ImageProps>' },
  { name: 'index', type: 'string | number' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'mediaActionsList', type: 'ConstrBind<ButtonProps>[]' },
  { name: 'readingTime', type: 'NumberOrString' },
  { name: 'rubric', type: 'string' },
  { name: 'schema', type: 'boolean' },
  { name: 'stretched', type: 'boolean' },
  { name: 'tag', type: 'string' },
  { name: 'target', type: 'string', option: ['_blank', '_self', '_parent', '_top'] },
  { name: 'titleTag', type: 'string' },
  { name: 'to', type: 'string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric' },
  { name: 'value', type: 'EventClickValue[\'value\']' },
  { name: 'views', type: 'NumberOrString' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actions', description: `Replaces the footer buttons / Заменяет кнопки в подвале`, properties: [{ name: 'props', type: '(ArticleCardSlotData) | undefined' }] },
  { name: 'badges', description: `Replaces the badges / Заменяет бейджи`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] },
  { name: 'default', description: `Additional content of the body / Дополнительное содержимое тела карточки`, properties: [{ name: 'props', type: '(ArticleCardSlotData) | undefined' }] },
  { name: 'description', description: `Additional description content / Дополнительное содержимое описания`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'footer', description: `Content after the buttons / Содержимое после кнопок`, properties: [{ name: 'props', type: '(ArticleCardSlotData) | undefined' }] },
  { name: 'media', description: `Replaces the image or carousel / Заменяет изображение или карусель`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] },
  { name: 'mediaActions', description: `Replaces the buttons over the media / Заменяет кнопки поверх медиа`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] },
  { name: 'meta', description: `Replaces the author, date and counters / Заменяет автора, дату и счётчики`, properties: [{ name: 'props', type: '(ArticleCardSlotData) | undefined' }] },
  { name: 'rubric', description: `Replaces the category / Заменяет рубрику`, properties: [{ name: 'props', type: '(ArticleCardSlotData) | undefined' }] },
  { name: 'title', description: `Replaces the title text / Заменяет текст заголовка`, properties: [{ name: 'props', type: '(ArticleCardSlotData) | undefined' }] }
  // :slotsList [!] System label / Системная метка
]

const eventsNames: StorybookSlots = [
  // :eventsList [!] System label / Системная метка
  { name: 'actions', description: `Click event for actions / Событие клика для действий`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'actionsLite', description: `Simple click event for actions / Простое событие клика для действий`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'actionsTo', description: `Route navigation of an action/ Переход по маршруту из действия`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'click', description: `Full click event with MouseEvent/ Полное событие клика с MouseEvent`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'clickLite', description: `Lightweight click event/ Упрощённое событие клика`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'clickTo', description: `Navigation by the to property was requested/ Запрошен переход по свойству to`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'mediaActions', description: `Click on a button over the media / Клик по кнопке поверх медиа`, properties: [{ name: 'event', type: 'MouseEvent' }, { name: 'value', type: 'EventClickValue' }] },
  { name: 'mediaActionsLite', description: `Click without the event / Клик без события`, properties: [{ name: 'value', type: 'EventClickValue' }] },
  { name: 'mediaActionsTo', description: `Route navigation / Переход по маршруту`, properties: [{ name: 'value', type: 'EventClickValue' }] }
  // :eventsList [!] System label / Системная метка
]

export const ArticleCardWikiData: WikiDataItem = {
  component: 'ArticleCard',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
