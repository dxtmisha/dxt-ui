import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import calendarBoardWeekEn from './calendarBoardWeek.en.mdx'
import calendarBoardWeekRu from './calendarBoardWeek.ru.mdx'

/**
 * MDX files for CalendarBoardWeek component
 *
 * MDX файлы для компонента CalendarBoardWeek
 */
export const wikiMdxCalendarBoardWeek: StorybookComponentsMdxItem = {
  name: 'CalendarBoardWeek',
  descriptions: {
    calendarBoardWeek: { en: calendarBoardWeekEn, ru: calendarBoardWeekRu }
  }
}
