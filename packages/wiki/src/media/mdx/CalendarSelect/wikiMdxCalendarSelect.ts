import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import calendarSelectEn from './calendarSelect.en.mdx'
import calendarSelectRu from './calendarSelect.ru.mdx'
import viewModesEn from './viewModes.en.mdx'
import viewModesRu from './viewModes.ru.mdx'
import eventViewChangeEn from './event.viewChange.en.mdx'
import eventViewChangeRu from './event.viewChange.ru.mdx'
import exposeEn from './expose.en.mdx'
import exposeRu from './expose.ru.mdx'

/**
 * MDX files for CalendarSelect component
 *
 * MDX файлы для компонента CalendarSelect
 */
export const wikiMdxCalendarSelect: StorybookComponentsMdxItem = {
  name: 'CalendarSelect',
  descriptions: {
    'calendarSelect': { en: calendarSelectEn, ru: calendarSelectRu },
    'viewModes': { en: viewModesEn, ru: viewModesRu },
    'event.viewChange': { en: eventViewChangeEn, ru: eventViewChangeRu },
    'expose': { en: exposeEn, ru: exposeRu }
  }
}
