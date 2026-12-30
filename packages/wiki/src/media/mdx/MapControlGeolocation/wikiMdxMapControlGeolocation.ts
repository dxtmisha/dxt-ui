import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import mapControlGeolocationEn from './mapControlGeolocation.en.mdx'
import mapControlGeolocationRu from './mapControlGeolocation.ru.mdx'
import eventErrorEn from './event.error.en.mdx'
import eventErrorRu from './event.error.ru.mdx'
import eventLocateEn from './event.locate.en.mdx'
import eventLocateRu from './event.locate.ru.mdx'
import locateActionEn from './locateAction.en.mdx'
import locateActionRu from './locateAction.ru.mdx'

/**
 * MDX files for MapControlGeolocation component.
 *
 * MDX файлы для компонента MapControlGeolocation.
 */
export const wikiMdxMapControlGeolocation: StorybookComponentsMdxItem = {
  name: 'MapControlGeolocation',
  descriptions: {
    'mapControlGeolocation': {
      en: mapControlGeolocationEn,
      ru: mapControlGeolocationRu
    },
    'event.error': {
      en: eventErrorEn,
      ru: eventErrorRu
    },
    'event.locate': {
      en: eventLocateEn,
      ru: eventLocateRu
    },
    'locateAction': {
      en: locateActionEn,
      ru: locateActionRu
    }
  }
}
