import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import carouselPaginationItemEn from './carouselPaginationItem.en.mdx'
import carouselPaginationItemRu from './carouselPaginationItem.ru.mdx'

/**
 * MDX files for CarouselPaginationItem component
 *
 * MDX файлы для компонента CarouselPaginationItem
 */
export const wikiMdxCarouselPaginationItem: StorybookComponentsMdxItem = {
  name: 'CarouselPaginationItem',
  descriptions: {
    carouselPaginationItem: {
      en: carouselPaginationItemEn,
      ru: carouselPaginationItemRu
    }
  }
}
