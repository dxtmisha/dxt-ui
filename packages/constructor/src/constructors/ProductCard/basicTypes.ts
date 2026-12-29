import type { NumberOrString } from '@dxtmisha/functional'

/** Data passed to the ProductCard slots / Данные, передаваемые в слоты ProductCard */
export type ProductCardSlotData = {
  /** Product name / Название товара */
  label?: NumberOrString
  /** Brand or category / Бренд или категория */
  brand?: string
  /** Current price / Текущая цена */
  price?: NumberOrString
  /** Price before the discount / Цена до скидки */
  priceOld?: NumberOrString
  /** Currency code / Код валюты */
  currency?: string
  /** Rating value / Значение рейтинга */
  rating?: NumberOrString
  /** Number of reviews / Количество отзывов */
  ratingCount?: NumberOrString
  /** Availability text / Текст о наличии */
  stock?: string
  /** Whether the product is unavailable / Недоступен ли товар */
  unavailable: boolean
}
