import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import ratingEn from './rating.en.mdx'
import ratingRu from './rating.ru.mdx'
import ratingSlotsEn from './slots.en.mdx'
import ratingSlotsRu from './slots.ru.mdx'

/**
 * MDX files for Rating component
 *
 * MDX файлы для компонента Rating
 */
export const wikiMdxRating: StorybookComponentsMdxItem = {
  name: 'Rating',
  descriptions: {
    rating: {
      en: ratingEn,
      ru: ratingRu
    },
    slots: {
      en: ratingSlotsEn,
      ru: ratingSlotsRu
    }
  }
}
