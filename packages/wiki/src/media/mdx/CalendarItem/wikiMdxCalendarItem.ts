import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import calendarItemEn from './calendarItem.en.mdx'
import calendarItemRu from './calendarItem.ru.mdx'
import statesEn from './states.en.mdx'
import statesRu from './states.ru.mdx'
import rangeEn from './range.en.mdx'
import rangeRu from './range.ru.mdx'
import eventSelectEn from './event.select.en.mdx'
import eventSelectRu from './event.select.ru.mdx'
import eventHoverEn from './event.hover.en.mdx'
import eventHoverRu from './event.hover.ru.mdx'
import eventFocusEn from './event.focus.en.mdx'
import eventFocusRu from './event.focus.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'

/**
 * MDX files for CalendarItem component
 *
 * MDX файлы для компонента CalendarItem
 */
export const wikiMdxCalendarItem: StorybookComponentsMdxItem = {
  name: 'CalendarItem',
  descriptions: {
    'calendarItem': { en: calendarItemEn, ru: calendarItemRu },
    'states': { en: statesEn, ru: statesRu },
    'range': { en: rangeEn, ru: rangeRu },
    'event.select': { en: eventSelectEn, ru: eventSelectRu },
    'event.hover': { en: eventHoverEn, ru: eventHoverRu },
    'event.focus': { en: eventFocusEn, ru: eventFocusRu },
    'expose': { en: exposeEn, ru: exposeRu }
  }
}
