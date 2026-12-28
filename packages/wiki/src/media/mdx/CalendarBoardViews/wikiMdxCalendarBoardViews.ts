import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import calendarBoardViewsEn from './calendarBoardViews.en.mdx'
import calendarBoardViewsRu from './calendarBoardViews.ru.mdx'
import visibilityEn from './visibility.en.mdx'
import visibilityRu from './visibility.ru.mdx'

/**
 * MDX files for CalendarBoardViews component
 *
 * MDX файлы для компонента CalendarBoardViews
 */
export const wikiMdxCalendarBoardViews: StorybookComponentsMdxItem = {
  name: 'CalendarBoardViews',
  descriptions: {
    calendarBoardViews: { en: calendarBoardViewsEn, ru: calendarBoardViewsRu },
    visibility: { en: visibilityEn, ru: visibilityRu }
  }
}
