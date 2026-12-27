import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import calendarWeekdaysEn from './calendarWeekdays.en.mdx'
import calendarWeekdaysRu from './calendarWeekdays.ru.mdx'
import formatsEn from './formats.en.mdx'
import formatsRu from './formats.ru.mdx'
import firstDayOfWeekEn from './firstDayOfWeek.en.mdx'
import firstDayOfWeekRu from './firstDayOfWeek.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'

/**
 * MDX files for CalendarWeekdays component
 *
 * MDX файлы для компонента CalendarWeekdays
 */
export const wikiMdxCalendarWeekdays: StorybookComponentsMdxItem = {
  name: 'CalendarWeekdays',
  descriptions: {
    'calendarWeekdays': { en: calendarWeekdaysEn, ru: calendarWeekdaysRu },
    'formats': { en: formatsEn, ru: formatsRu },
    'firstDayOfWeek': { en: firstDayOfWeekEn, ru: firstDayOfWeekRu },
    'expose': { en: exposeEn, ru: exposeRu }
  }
}
