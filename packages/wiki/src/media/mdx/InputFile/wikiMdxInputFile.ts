import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import inputFileEn from './inputFile.en.mdx'
import inputFileRu from './inputFile.ru.mdx'
import inputFileEventAddEn from './event.add.en.mdx'
import inputFileEventAddRu from './event.add.ru.mdx'
import inputFileEventRejectEn from './event.reject.en.mdx'
import inputFileEventRejectRu from './event.reject.ru.mdx'
import inputFileEventDeleteEn from './event.delete.en.mdx'
import inputFileEventDeleteRu from './event.delete.ru.mdx'
import inputFileEventRetryEn from './event.retry.en.mdx'
import inputFileEventRetryRu from './event.retry.ru.mdx'
import inputFileEventCropEn from './event.crop.en.mdx'
import inputFileEventCropRu from './event.crop.ru.mdx'
import inputFileAppearanceEn from './appearance.en.mdx'
import inputFileAppearanceRu from './appearance.ru.mdx'
import inputFileStatusesEn from './statuses.en.mdx'
import inputFileStatusesRu from './statuses.ru.mdx'
import inputFileCropEn from './crop.en.mdx'
import inputFileCropRu from './crop.ru.mdx'
import inputFileLimitsEn from './limits.en.mdx'
import inputFileLimitsRu from './limits.ru.mdx'
import inputFileDeletionEn from './deletion.en.mdx'
import inputFileDeletionRu from './deletion.ru.mdx'
import inputFileExposeEn from './expose.en.mdx'
import inputFileExposeRu from './expose.ru.mdx'

/**
 * MDX files for InputFile component
 *
 * MDX файлы для компонента InputFile
 */
export const wikiMdxInputFile: StorybookComponentsMdxItem = {
  name: 'InputFile',
  descriptions: {
    'inputFile': {
      en: inputFileEn,
      ru: inputFileRu
    },
    'event.add': {
      en: inputFileEventAddEn,
      ru: inputFileEventAddRu
    },
    'event.reject': {
      en: inputFileEventRejectEn,
      ru: inputFileEventRejectRu
    },
    'event.delete': {
      en: inputFileEventDeleteEn,
      ru: inputFileEventDeleteRu
    },
    'event.retry': {
      en: inputFileEventRetryEn,
      ru: inputFileEventRetryRu
    },
    'event.crop': {
      en: inputFileEventCropEn,
      ru: inputFileEventCropRu
    },
    'appearance': {
      en: inputFileAppearanceEn,
      ru: inputFileAppearanceRu
    },
    'statuses': {
      en: inputFileStatusesEn,
      ru: inputFileStatusesRu
    },
    'crop': {
      en: inputFileCropEn,
      ru: inputFileCropRu
    },
    'limits': {
      en: inputFileLimitsEn,
      ru: inputFileLimitsRu
    },
    'deletion': {
      en: inputFileDeletionEn,
      ru: inputFileDeletionRu
    },
    'expose': {
      en: inputFileExposeEn,
      ru: inputFileExposeRu
    }
  }
}
