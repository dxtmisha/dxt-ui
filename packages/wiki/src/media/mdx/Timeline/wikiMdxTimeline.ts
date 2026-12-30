import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import timelineEn from './timeline.en.mdx'
import timelineRu from './timeline.ru.mdx'
import timelineAlignmentsEn from './alignments.en.mdx'
import timelineAlignmentsRu from './alignments.ru.mdx'
import timelinePendingAndReverseEn from './pendingAndReverse.en.mdx'
import timelinePendingAndReverseRu from './pendingAndReverse.ru.mdx'
import timelineSlotEn from './slot.en.mdx'
import timelineSlotRu from './slot.ru.mdx'

/**
 * MDX files for Timeline component
 *
 * MDX файлы для компонента Timeline
 */
export const wikiMdxTimeline: StorybookComponentsMdxItem = {
  name: 'Timeline',
  descriptions: {
    timeline: {
      en: timelineEn,
      ru: timelineRu
    },
    alignments: {
      en: timelineAlignmentsEn,
      ru: timelineAlignmentsRu
    },
    pendingAndReverse: {
      en: timelinePendingAndReverseEn,
      ru: timelinePendingAndReverseRu
    },
    slot: {
      en: timelineSlotEn,
      ru: timelineSlotRu
    }
  }
}
