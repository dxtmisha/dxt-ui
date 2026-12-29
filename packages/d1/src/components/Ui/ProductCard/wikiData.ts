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
  { name: 'brand', type: 'string' },
  { name: 'brandHide', type: 'boolean' },
  { name: 'cardMediaAttrs', type: 'ConstrBind<CardMediaProps>' },
  { name: 'carouselAttrs', type: 'ConstrBind<CarouselProps>' },
  { name: 'currency', type: 'string' },
  { name: 'description', type: 'string | number' },
  { name: 'descriptionId', type: 'string' },
  { name: 'detail', type: 'Record<string, any>' },
  { name: 'horizontal', type: 'boolean' },
  { name: 'href', type: 'string' },
  { name: 'image', type: 'string | ConstrBind<ImageProps>' },
  { name: 'imageAttrs', type: 'ConstrBind<ImageProps>' },
  { name: 'index', type: 'string | number' },
  { name: 'isSkeleton', type: 'boolean' },
  { name: 'label', type: 'NumberOrString' },
  { name: 'labelId', type: 'string' },
  { name: 'mediaActionsList', type: 'ConstrBind<ButtonProps>[]' },
  { name: 'price', type: 'NumberOrString' },
  { name: 'priceAttrs', type: 'ConstrBind<PriceProps>' },
  { name: 'priceOld', type: 'NumberOrString' },
  { name: 'rating', type: 'NumberOrString' },
  { name: 'ratingAttrs', type: 'ConstrBind<RatingProps>' },
  { name: 'ratingCount', type: 'NumberOrString' },
  { name: 'ratingHide', type: 'boolean' },
  { name: 'schema', type: 'boolean' },
  { name: 'stock', type: 'string' },
  { name: 'stockHide', type: 'boolean' },
  { name: 'stretched', type: 'boolean' },
  { name: 'tag', type: 'string' },
  { name: 'target', type: 'string', option: ['_blank', '_self', '_parent', '_top'] },
  { name: 'textUnavailable', type: 'TextValue' },
  { name: 'titleTag', type: 'string' },
  { name: 'to', type: 'string | RouteLocationAsRelativeGeneric | RouteLocationAsPathGeneric' },
  { name: 'unavailable', type: 'boolean' },
  { name: 'value', type: 'EventClickValue[\'value\']' }
  // :propsList [!] System label / Системная метка
]

const slotsNames: StorybookSlots = [
  // :slotsList [!] System label / Системная метка
  { name: 'actions', description: `Replaces the footer buttons / Заменяет кнопки в подвале`, properties: [{ name: 'props', type: '(ProductCardSlotData) | undefined' }] },
  { name: 'badges', description: `Replaces the badges / Заменяет бейджи`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] },
  { name: 'brand', description: `Replaces the brand / Заменяет бренд`, properties: [{ name: 'props', type: '(ProductCardSlotData) | undefined' }] },
  { name: 'default', description: `Additional content of the body, between price and buttons / Дополнительное содержимое между ценой и кнопками`, properties: [{ name: 'props', type: '(ProductCardSlotData) | undefined' }] },
  { name: 'description', description: `Additional description content / Дополнительное содержимое описания`, properties: [{ name: 'props', type: '(any) | undefined' }] },
  { name: 'footer', description: `Content after the buttons / Содержимое после кнопок`, properties: [{ name: 'props', type: '(ProductCardSlotData) | undefined' }] },
  { name: 'header', description: `Content before the brand / Содержимое перед брендом`, properties: [{ name: 'props', type: '(ProductCardSlotData) | undefined' }] },
  { name: 'media', description: `Replaces the image or carousel / Заменяет изображение или карусель`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] },
  { name: 'mediaActions', description: `Replaces the buttons over the media / Заменяет кнопки поверх медиа`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] },
  { name: 'mediaBottomActions', description: `Buttons in the bottom corner of the media / Кнопки в нижнем углу медиа`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] },
  { name: 'overlay', description: `Content over the bottom of the media / Содержимое поверх нижней части медиа`, properties: [{ name: 'props', type: '(CardMediaSlotData) | undefined' }] },
  { name: 'price', description: `Replaces the whole price / Заменяет всю цену`, properties: [{ name: 'props', type: '(ProductCardSlotData) | undefined' }] },
  { name: 'priceDiscount', description: `Replaces the discount / Заменяет скидку`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'priceOld', description: `Replaces the old price / Заменяет старую цену`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'pricePrefix', description: `Content before the price / Содержимое перед ценой`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'priceSuffix', description: `Content after the price / Содержимое после цены`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'priceValue', description: `Replaces the current price / Заменяет текущую цену`, properties: [{ name: 'props', type: '(PriceSlotData) | undefined' }] },
  { name: 'rating', description: `Replaces the whole rating / Заменяет весь рейтинг`, properties: [{ name: 'props', type: '(ProductCardSlotData) | undefined' }] },
  { name: 'ratingCount', description: `Replaces the number of reviews / Заменяет количество отзывов`, properties: [{ name: 'props', type: '(RatingSlotData) | undefined' }] },
  { name: 'ratingItem', description: `Replaces one star / Заменяет одну звезду`, properties: [{ name: 'props', type: '(RatingStar) | undefined' }] },
  { name: 'ratingValue', description: `Replaces the rating value / Заменяет значение рейтинга`, properties: [{ name: 'props', type: '(RatingSlotData) | undefined' }] },
  { name: 'stock', description: `Replaces the availability text / Заменяет текст о наличии`, properties: [{ name: 'props', type: '(ProductCardSlotData) | undefined' }] },
  { name: 'title', description: `Replaces the title text / Заменяет текст названия`, properties: [{ name: 'props', type: '(ProductCardSlotData) | undefined' }] }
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

export const ProductCardWikiData: WikiDataItem = {
  component: 'ProductCard',
  props: propsNames,
  slots: slotsNames,
  events: eventsNames,
  defaults,
  wikiDesign: wikiD1
}
