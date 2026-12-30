import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import inputPlaceEn from './inputPlace.en.mdx'
import inputPlaceRu from './inputPlace.ru.mdx'
import placeTypesEn from './placeTypes.en.mdx'
import placeTypesRu from './placeTypes.ru.mdx'
import hiddenPrefixEn from './hiddenPrefix.en.mdx'
import hiddenPrefixRu from './hiddenPrefix.ru.mdx'
import valueModesEn from './valueModes.en.mdx'
import valueModesRu from './valueModes.ru.mdx'
import eventSelectEn from './event.select.en.mdx'
import eventSelectRu from './event.select.ru.mdx'
import eventSuggestionsEn from './event.suggestions.en.mdx'
import eventSuggestionsRu from './event.suggestions.ru.mdx'
import eventErrorEn from './event.error.en.mdx'
import eventErrorRu from './event.error.ru.mdx'

/**
 * MDX files for InputPlace component.
 *
 * MDX файлы для компонента InputPlace.
 */
export const wikiMdxInputPlace: StorybookComponentsMdxItem = {
  name: 'InputPlace',
  descriptions: {
    'inputPlace': {
      en: inputPlaceEn,
      ru: inputPlaceRu
    },
    'placeTypes': {
      en: placeTypesEn,
      ru: placeTypesRu
    },
    'hiddenPrefix': {
      en: hiddenPrefixEn,
      ru: hiddenPrefixRu
    },
    'valueModes': {
      en: valueModesEn,
      ru: valueModesRu
    },
    'event.select': {
      en: eventSelectEn,
      ru: eventSelectRu
    },
    'event.suggestions': {
      en: eventSuggestionsEn,
      ru: eventSuggestionsRu
    },
    'event.error': {
      en: eventErrorEn,
      ru: eventErrorRu
    }
  }
}
