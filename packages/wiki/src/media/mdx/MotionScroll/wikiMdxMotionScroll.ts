import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import boundsEn from './bounds.en.mdx'
import boundsRu from './bounds.ru.mdx'
import eventPageChangeEn from './event.pageChange.en.mdx'
import eventPageChangeRu from './event.pageChange.ru.mdx'
import eventReachBottomEn from './event.reachBottom.en.mdx'
import eventReachBottomRu from './event.reachBottom.ru.mdx'
import eventReachTopEn from './event.reachTop.en.mdx'
import eventReachTopRu from './event.reachTop.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'
import motionScrollEn from './motionScroll.en.mdx'
import motionScrollRu from './motionScroll.ru.mdx'
import preserveScrollEn from './preserveScroll.en.mdx'
import preserveScrollRu from './preserveScroll.ru.mdx'

/**
 * MDX files for MotionScroll component
 *
 * MDX файлы для компонента MotionScroll
 */
export const wikiMdxMotionScroll: StorybookComponentsMdxItem = {
  name: 'MotionScroll',
  descriptions: {
    'bounds': {
      en: boundsEn,
      ru: boundsRu
    },
    'event.pageChange': {
      en: eventPageChangeEn,
      ru: eventPageChangeRu
    },
    'event.reachBottom': {
      en: eventReachBottomEn,
      ru: eventReachBottomRu
    },
    'event.reachTop': {
      en: eventReachTopEn,
      ru: eventReachTopRu
    },
    'expose': {
      en: exposeEn,
      ru: exposeRu
    },
    'motionScroll': {
      en: motionScrollEn,
      ru: motionScrollRu
    },
    'preserveScroll': {
      en: preserveScrollEn,
      ru: preserveScrollRu
    }
  }
}
