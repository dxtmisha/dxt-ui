import type { ConstrClass, ConstrExpose } from '@dxtmisha/functional'

import type { ActionsComponentInclude, ActionsEmitsInclude } from '../Actions'
import type { CardMediaComponentInclude, CardMediaEmitsInclude, CardMediaSlotData } from '../CardMedia'
import type { PriceComponentInclude, PriceSlotData } from '../Price'
import type { RatingComponentInclude, RatingSlotData, RatingStar } from '../Rating'
import type { EventClickEmits } from '../../types/eventClickTypes'
import type { DescriptionSlots } from '../../types/descriptionTypes'
import type { ProductCardSlotData } from './basicTypes'

/**
 * Interface for describing which components need to be connected for work.
 *
 * Интерфейс для описания, какие компоненты надо подключить для работы.
 */
export type ProductCardComponents = ActionsComponentInclude
  & CardMediaComponentInclude
  & PriceComponentInclude
  & RatingComponentInclude

/**
 * Type describing available events.
 *
 * Тип, описывающий доступные события.
 */
export type ProductCardEmits = EventClickEmits
  & ActionsEmitsInclude
  & CardMediaEmitsInclude

/**
 * Type describing available properties.
 *
 * Тип, описывающий доступные свойства.
 */
export interface ProductCardExpose extends ConstrExpose<HTMLDivElement, object> {
}

/**
 * Type describing available slots.
 *
 * Тип, описывающий доступные слоты.
 */
export interface ProductCardSlots {
  // Media
  /** Replaces the image or carousel / Заменяет изображение или карусель */
  media?(props: CardMediaSlotData): any
  /** Replaces the badges / Заменяет бейджи */
  badges?(props: CardMediaSlotData): any
  /** Replaces the buttons over the media / Заменяет кнопки поверх медиа */
  mediaActions?(props: CardMediaSlotData): any
  /** Buttons in the bottom corner of the media / Кнопки в нижнем углу медиа */
  mediaBottomActions?(props: CardMediaSlotData): any
  /** Content over the bottom of the media / Содержимое поверх нижней части медиа */
  overlay?(props: CardMediaSlotData): any

  // Body
  /** Content before the brand / Содержимое перед брендом */
  header?(props: ProductCardSlotData): any
  /** Replaces the brand / Заменяет бренд */
  brand?(props: ProductCardSlotData): any
  /** Replaces the title text / Заменяет текст названия */
  title?(props: ProductCardSlotData): any
  /** Replaces the whole rating / Заменяет весь рейтинг */
  rating?(props: ProductCardSlotData): any
  /** Additional description content / Дополнительное содержимое описания */
  description?: DescriptionSlots['description']
  /** Replaces the whole price / Заменяет всю цену */
  price?(props: ProductCardSlotData): any
  /** Replaces the availability text / Заменяет текст о наличии */
  stock?(props: ProductCardSlotData): any
  /** Replaces the footer buttons / Заменяет кнопки в подвале */
  actions?(props: ProductCardSlotData): any
  /** Content after the buttons / Содержимое после кнопок */
  footer?(props: ProductCardSlotData): any
  /** Additional content of the body, between price and buttons / Дополнительное содержимое между ценой и кнопками */
  default?(props: ProductCardSlotData): any

  // Parts of the rating
  /** Replaces one star / Заменяет одну звезду */
  ratingItem?(props: RatingStar): any
  /** Replaces the rating value / Заменяет значение рейтинга */
  ratingValue?(props: RatingSlotData): any
  /** Replaces the number of reviews / Заменяет количество отзывов */
  ratingCount?(props: RatingSlotData): any

  // Parts of the price
  /** Content before the price / Содержимое перед ценой */
  pricePrefix?(props: PriceSlotData): any
  /** Replaces the current price / Заменяет текущую цену */
  priceValue?(props: PriceSlotData): any
  /** Replaces the old price / Заменяет старую цену */
  priceOld?(props: PriceSlotData): any
  /** Replaces the discount / Заменяет скидку */
  priceDiscount?(props: PriceSlotData): any
  /** Content after the price / Содержимое после цены */
  priceSuffix?(props: PriceSlotData): any
}

/**
 * Type describing subclasses.
 *
 * Тип, описывающий подклассы.
 */
export type ProductCardClasses = {
  /** Root element classes / Классы корневого элемента */
  main: ConstrClass
  // :classes [!] System label / Системная метка
  media: string
  body: string
  header: string
  brand: string
  title: string
  link: string
  rating: string
  description: string
  price: string
  stock: string
  actions: string
  footer: string
  // :classes [!] System label / Системная метка
}
