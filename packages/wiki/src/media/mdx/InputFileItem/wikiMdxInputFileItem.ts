import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import eventCropEn from './event.crop.en.mdx'
import eventCropRu from './event.crop.ru.mdx'
import eventDeleteEn from './event.delete.en.mdx'
import eventDeleteRu from './event.delete.ru.mdx'
import eventRetryEn from './event.retry.en.mdx'
import eventRetryRu from './event.retry.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'
import inputFileItemEn from './inputFileItem.en.mdx'
import inputFileItemRu from './inputFileItem.ru.mdx'
import slotsEn from './slots.en.mdx'
import slotsRu from './slots.ru.mdx'

/**
 * MDX files for InputFileItem component
 *
 * MDX файлы для компонента InputFileItem
 */
export const wikiMdxInputFileItem: StorybookComponentsMdxItem = {
  name: 'InputFileItem',
  descriptions: {
    'event.crop': {
      en: eventCropEn,
      ru: eventCropRu
    },
    'event.delete': {
      en: eventDeleteEn,
      ru: eventDeleteRu
    },
    'event.retry': {
      en: eventRetryEn,
      ru: eventRetryRu
    },
    'expose': {
      en: exposeEn,
      ru: exposeRu
    },
    'inputFileItem': {
      en: inputFileItemEn,
      ru: inputFileItemRu
    },
    'slots': {
      en: slotsEn,
      ru: slotsRu
    }
  }
}
