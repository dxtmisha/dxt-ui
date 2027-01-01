import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import shareEn from './share.en.mdx'
import shareRu from './share.ru.mdx'
import shareSlotsEn from './slots.en.mdx'
import shareSlotsRu from './slots.ru.mdx'
import shareEventCopyEn from './event.copy.en.mdx'
import shareEventCopyRu from './event.copy.ru.mdx'
import shareEventShareEn from './event.share.en.mdx'
import shareEventShareRu from './event.share.ru.mdx'
import shareVerticalEn from './vertical.en.mdx'
import shareVerticalRu from './vertical.ru.mdx'

/**
 * MDX files for Share component
 *
 * MDX файлы для компонента Share
 */
export const wikiMdxShare: StorybookComponentsMdxItem = {
  name: 'Share',
  descriptions: {
    share: {
      en: shareEn,
      ru: shareRu
    },
    slots: {
      en: shareSlotsEn,
      ru: shareSlotsRu
    },
    'event.copy': {
      en: shareEventCopyEn,
      ru: shareEventCopyRu
    },
    'event.share': {
      en: shareEventShareEn,
      ru: shareEventShareRu
    },
    vertical: {
      en: shareVerticalEn,
      ru: shareVerticalRu
    }
  }
}
