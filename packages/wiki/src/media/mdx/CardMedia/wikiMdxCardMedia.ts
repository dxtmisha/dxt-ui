import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import cardMediaEn from './cardMedia.en.mdx'
import cardMediaRu from './cardMedia.ru.mdx'
import cardMediaSlotsEn from './slots.en.mdx'
import cardMediaSlotsRu from './slots.ru.mdx'

/**
 * MDX files for CardMedia component
 *
 * MDX файлы для компонента CardMedia
 */
export const wikiMdxCardMedia: StorybookComponentsMdxItem = {
  name: 'CardMedia',
  descriptions: {
    cardMedia: {
      en: cardMediaEn,
      ru: cardMediaRu
    },
    slots: {
      en: cardMediaSlotsEn,
      ru: cardMediaSlotsRu
    }
  }
}
