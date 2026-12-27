import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import inputTimeEn from './inputTime.en.mdx'
import inputTimeRu from './inputTime.ru.mdx'
import limitsEn from './limits.en.mdx'
import limitsRu from './limits.ru.mdx'
import showSecondsEn from './showSeconds.en.mdx'
import showSecondsRu from './showSeconds.ru.mdx'
import eventConfirmEn from './event.confirm.en.mdx'
import eventConfirmRu from './event.confirm.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'

/**
 * MDX files for InputTime component
 *
 * MDX файлы для компонента InputTime
 */
export const wikiMdxInputTime: StorybookComponentsMdxItem = {
  name: 'InputTime',
  descriptions: {
    'inputTime': { en: inputTimeEn, ru: inputTimeRu },
    'limits': { en: limitsEn, ru: limitsRu },
    'showSeconds': { en: showSecondsEn, ru: showSecondsRu },
    'event.confirm': { en: eventConfirmEn, ru: eventConfirmRu },
    'expose': { en: exposeEn, ru: exposeRu }
  }
}
