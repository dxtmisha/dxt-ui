import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import eventSelectEn from './event.select.en.mdx'
import eventSelectRu from './event.select.ru.mdx'
import mapControlSearchEn from './mapControlSearch.en.mdx'
import mapControlSearchRu from './mapControlSearch.ru.mdx'
import statesEn from './states.en.mdx'
import statesRu from './states.ru.mdx'

/**
 * MDX files for MapControlSearch component.
 *
 * MDX файлы для компонента MapControlSearch.
 */
export const wikiMdxMapControlSearch: StorybookComponentsMdxItem = {
  name: 'MapControlSearch',
  descriptions: {
    'mapControlSearch': {
      en: mapControlSearchEn,
      ru: mapControlSearchRu
    },
    'states': {
      en: statesEn,
      ru: statesRu
    },
    'event.select': {
      en: eventSelectEn,
      ru: eventSelectRu
    }
  }
}
