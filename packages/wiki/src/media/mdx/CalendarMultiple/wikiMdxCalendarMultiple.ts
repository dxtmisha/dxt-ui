import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import calendarMultipleEn from './calendarMultiple.en.mdx'
import calendarMultipleRu from './calendarMultiple.ru.mdx'
import columnsEn from './columns.en.mdx'
import columnsRu from './columns.ru.mdx'
import mobileLayoutEn from './mobileLayout.en.mdx'
import mobileLayoutRu from './mobileLayout.ru.mdx'
import eventLayoutChangeEn from './event.layoutChange.en.mdx'
import eventLayoutChangeRu from './event.layoutChange.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'

/**
 * MDX files for CalendarMultiple component
 *
 * MDX файлы для компонента CalendarMultiple
 */
export const wikiMdxCalendarMultiple: StorybookComponentsMdxItem = {
  name: 'CalendarMultiple',
  descriptions: {
    'calendarMultiple': { en: calendarMultipleEn, ru: calendarMultipleRu },
    'columns': { en: columnsEn, ru: columnsRu },
    'mobileLayout': { en: mobileLayoutEn, ru: mobileLayoutRu },
    'event.layoutChange': { en: eventLayoutChangeEn, ru: eventLayoutChangeRu },
    'expose': { en: exposeEn, ru: exposeRu }
  }
}
