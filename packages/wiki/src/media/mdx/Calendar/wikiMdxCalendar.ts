import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import calendarEn from './calendar.en.mdx'
import calendarRu from './calendar.ru.mdx'
import rangeEn from './range.en.mdx'
import rangeRu from './range.ru.mdx'
import constraintsEn from './constraints.en.mdx'
import constraintsRu from './constraints.ru.mdx'
import eventSelectEn from './event.select.en.mdx'
import eventSelectRu from './event.select.ru.mdx'
import eventHoverEn from './event.hover.en.mdx'
import eventHoverRu from './event.hover.ru.mdx'
import eventNavigateEn from './event.navigate.en.mdx'
import eventNavigateRu from './event.navigate.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'

/**
 * MDX files for Calendar component
 *
 * MDX файлы для компонента Calendar
 */
export const wikiMdxCalendar: StorybookComponentsMdxItem = {
  name: 'Calendar',
  descriptions: {
    'calendar': { en: calendarEn, ru: calendarRu },
    'range': { en: rangeEn, ru: rangeRu },
    'constraints': { en: constraintsEn, ru: constraintsRu },
    'event.select': { en: eventSelectEn, ru: eventSelectRu },
    'event.hover': { en: eventHoverEn, ru: eventHoverRu },
    'event.navigate': { en: eventNavigateEn, ru: eventNavigateRu },
    'expose': { en: exposeEn, ru: exposeRu }
  }
}
