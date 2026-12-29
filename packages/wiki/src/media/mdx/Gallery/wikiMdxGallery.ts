import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import galleryDownloadEn from './download.en.mdx'
import galleryDownloadRu from './download.ru.mdx'
import galleryEventChangeEn from './event.change.en.mdx'
import galleryEventChangeRu from './event.change.ru.mdx'
import galleryEventWindowEn from './event.window.en.mdx'
import galleryEventWindowRu from './event.window.ru.mdx'
import galleryEventZoomEn from './event.zoom.en.mdx'
import galleryEventZoomRu from './event.zoom.ru.mdx'
import galleryExposeEn from './expose.en.mdx'
import galleryExposeRu from './expose.ru.mdx'
import galleryFilesEn from './files.en.mdx'
import galleryFilesRu from './files.ru.mdx'
import galleryEn from './gallery.en.mdx'
import galleryRu from './gallery.ru.mdx'
import galleryInterfaceEn from './interface.en.mdx'
import galleryInterfaceRu from './interface.ru.mdx'
import galleryLoopEn from './loop.en.mdx'
import galleryLoopRu from './loop.ru.mdx'
import galleryMinimalEn from './minimal.en.mdx'
import galleryMinimalRu from './minimal.ru.mdx'
import gallerySlotsEn from './slots.en.mdx'
import gallerySlotsRu from './slots.ru.mdx'
import galleryVModelSelectedEn from './vModelSelected.en.mdx'
import galleryVModelSelectedRu from './vModelSelected.ru.mdx'

/**
 * MDX files for Gallery component
 *
 * MDX файлы для компонента Gallery
 */
export const wikiMdxGallery: StorybookComponentsMdxItem = {
  name: 'Gallery',
  descriptions: {
    'gallery': {
      en: galleryEn,
      ru: galleryRu
    },
    'vModelSelected': {
      en: galleryVModelSelectedEn,
      ru: galleryVModelSelectedRu
    },
    'loop': {
      en: galleryLoopEn,
      ru: galleryLoopRu
    },
    'minimal': {
      en: galleryMinimalEn,
      ru: galleryMinimalRu
    },
    'interface': {
      en: galleryInterfaceEn,
      ru: galleryInterfaceRu
    },
    'download': {
      en: galleryDownloadEn,
      ru: galleryDownloadRu
    },
    'files': {
      en: galleryFilesEn,
      ru: galleryFilesRu
    },
    'event.change': {
      en: galleryEventChangeEn,
      ru: galleryEventChangeRu
    },
    'event.window': {
      en: galleryEventWindowEn,
      ru: galleryEventWindowRu
    },
    'event.zoom': {
      en: galleryEventZoomEn,
      ru: galleryEventZoomRu
    },
    'expose': {
      en: galleryExposeEn,
      ru: galleryExposeRu
    },
    'slots': {
      en: gallerySlotsEn,
      ru: gallerySlotsRu
    }
  }
}
