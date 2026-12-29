import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import productCardEn from './productCard.en.mdx'
import productCardRu from './productCard.ru.mdx'
import productCardSlotsEn from './slots.en.mdx'
import productCardSlotsRu from './slots.ru.mdx'

/**
 * MDX files for ProductCard component
 *
 * MDX файлы для компонента ProductCard
 */
export const wikiMdxProductCard: StorybookComponentsMdxItem = {
  name: 'ProductCard',
  descriptions: {
    productCard: {
      en: productCardEn,
      ru: productCardRu
    },
    slots: {
      en: productCardSlotsEn,
      ru: productCardSlotsRu
    }
  }
}
