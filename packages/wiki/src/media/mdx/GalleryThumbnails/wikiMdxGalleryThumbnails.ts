import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import galleryThumbnailsEventChangeEn from './event.change.en.mdx'
import galleryThumbnailsEventChangeRu from './event.change.ru.mdx'
import galleryThumbnailsExposeEn from './expose.en.mdx'
import galleryThumbnailsExposeRu from './expose.ru.mdx'
import galleryThumbnailsEn from './galleryThumbnails.en.mdx'
import galleryThumbnailsRu from './galleryThumbnails.ru.mdx'
import galleryThumbnailsKeyboardEn from './keyboard.en.mdx'
import galleryThumbnailsKeyboardRu from './keyboard.ru.mdx'
import galleryThumbnailsSlotsEn from './slots.en.mdx'
import galleryThumbnailsSlotsRu from './slots.ru.mdx'
import galleryThumbnailsVModelSelectedEn from './vModelSelected.en.mdx'
import galleryThumbnailsVModelSelectedRu from './vModelSelected.ru.mdx'

/**
 * MDX files for GalleryThumbnails component
 *
 * MDX файлы для компонента GalleryThumbnails
 */
export const wikiMdxGalleryThumbnails: StorybookComponentsMdxItem = {
  name: 'GalleryThumbnails',
  descriptions: {
    'galleryThumbnails': {
      en: galleryThumbnailsEn,
      ru: galleryThumbnailsRu
    },
    'vModelSelected': {
      en: galleryThumbnailsVModelSelectedEn,
      ru: galleryThumbnailsVModelSelectedRu
    },
    'keyboard': {
      en: galleryThumbnailsKeyboardEn,
      ru: galleryThumbnailsKeyboardRu
    },
    'event.change': {
      en: galleryThumbnailsEventChangeEn,
      ru: galleryThumbnailsEventChangeRu
    },
    'expose': {
      en: galleryThumbnailsExposeEn,
      ru: galleryThumbnailsExposeRu
    },
    'slots': {
      en: galleryThumbnailsSlotsEn,
      ru: galleryThumbnailsSlotsRu
    }
  }
}
