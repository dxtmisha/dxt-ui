import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import imageZoomDisabledEn from './disabled.en.mdx'
import imageZoomDisabledRu from './disabled.ru.mdx'
import imageZoomEventZoomEn from './event.zoom.en.mdx'
import imageZoomEventZoomRu from './event.zoom.ru.mdx'
import imageZoomExposeEn from './expose.en.mdx'
import imageZoomExposeRu from './expose.ru.mdx'
import imageZoomGesturesEn from './gestures.en.mdx'
import imageZoomGesturesRu from './gestures.ru.mdx'
import imageZoomEn from './imageZoom.en.mdx'
import imageZoomRu from './imageZoom.ru.mdx'
import imageZoomLimitsEn from './limits.en.mdx'
import imageZoomLimitsRu from './limits.ru.mdx'
import imageZoomSlotsEn from './slots.en.mdx'
import imageZoomSlotsRu from './slots.ru.mdx'
import imageZoomVModelEn from './vModel.en.mdx'
import imageZoomVModelRu from './vModel.ru.mdx'

/**
 * MDX files for ImageZoom component
 *
 * MDX файлы для компонента ImageZoom
 */
export const wikiMdxImageZoom: StorybookComponentsMdxItem = {
  name: 'ImageZoom',
  descriptions: {
    'imageZoom': {
      en: imageZoomEn,
      ru: imageZoomRu
    },
    'vModel': {
      en: imageZoomVModelEn,
      ru: imageZoomVModelRu
    },
    'limits': {
      en: imageZoomLimitsEn,
      ru: imageZoomLimitsRu
    },
    'gestures': {
      en: imageZoomGesturesEn,
      ru: imageZoomGesturesRu
    },
    'disabled': {
      en: imageZoomDisabledEn,
      ru: imageZoomDisabledRu
    },
    'event.zoom': {
      en: imageZoomEventZoomEn,
      ru: imageZoomEventZoomRu
    },
    'expose': {
      en: imageZoomExposeEn,
      ru: imageZoomExposeRu
    },
    'slots': {
      en: imageZoomSlotsEn,
      ru: imageZoomSlotsRu
    }
  }
}
