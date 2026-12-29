import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import priceEn from './price.en.mdx'
import priceRu from './price.ru.mdx'
import priceSlotsEn from './slots.en.mdx'
import priceSlotsRu from './slots.ru.mdx'

/**
 * MDX files for Price component
 *
 * MDX файлы для компонента Price
 */
export const wikiMdxPrice: StorybookComponentsMdxItem = {
  name: 'Price',
  descriptions: {
    price: {
      en: priceEn,
      ru: priceRu
    },
    slots: {
      en: priceSlotsEn,
      ru: priceSlotsRu
    }
  }
}
