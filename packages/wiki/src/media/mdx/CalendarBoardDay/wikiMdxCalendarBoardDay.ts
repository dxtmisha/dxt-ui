import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import calendarBoardDayEn from './calendarBoardDay.en.mdx'
import calendarBoardDayRu from './calendarBoardDay.ru.mdx'

/**
 * MDX files for CalendarBoardDay component
 *
 * MDX файлы для компонента CalendarBoardDay
 */
export const wikiMdxCalendarBoardDay: StorybookComponentsMdxItem = {
  name: 'CalendarBoardDay',
  descriptions: {
    calendarBoardDay: { en: calendarBoardDayEn, ru: calendarBoardDayRu }
  }
}
