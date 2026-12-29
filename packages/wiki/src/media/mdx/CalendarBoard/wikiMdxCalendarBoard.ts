import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import calendarBoardEn from './calendarBoard.en.mdx'
import calendarBoardRu from './calendarBoard.ru.mdx'
import toolbarSlotsEn from './toolbarSlots.en.mdx'
import toolbarSlotsRu from './toolbarSlots.ru.mdx'

/**
 * MDX files for CalendarBoard component
 *
 * MDX файлы для компонента CalendarBoard
 */
export const wikiMdxCalendarBoard: StorybookComponentsMdxItem = {
  name: 'CalendarBoard',
  descriptions: {
    calendarBoard: { en: calendarBoardEn, ru: calendarBoardRu },
    toolbarSlots: { en: toolbarSlotsEn, ru: toolbarSlotsRu }
  }
}
