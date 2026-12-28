import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import calendarEventEn from './calendarEvent.en.mdx'
import calendarEventRu from './calendarEvent.ru.mdx'
import variantsEn from './variants.en.mdx'
import variantsRu from './variants.ru.mdx'
import continuationEn from './continuation.en.mdx'
import continuationRu from './continuation.ru.mdx'
import statesEn from './states.en.mdx'
import statesRu from './states.ru.mdx'

/**
 * MDX files for CalendarEvent component
 *
 * MDX файлы для компонента CalendarEvent
 */
export const wikiMdxCalendarEvent: StorybookComponentsMdxItem = {
  name: 'CalendarEvent',
  descriptions: {
    calendarEvent: { en: calendarEventEn, ru: calendarEventRu },
    variants: { en: variantsEn, ru: variantsRu },
    continuation: { en: continuationEn, ru: continuationRu },
    states: { en: statesEn, ru: statesRu }
  }
}
