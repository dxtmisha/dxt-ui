import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import inputAddressEn from './inputAddress.en.mdx'
import inputAddressRu from './inputAddress.ru.mdx'
import geolocationEn from './geolocation.en.mdx'
import geolocationRu from './geolocation.ru.mdx'
import hiddenContextEn from './hiddenContext.en.mdx'
import hiddenContextRu from './hiddenContext.ru.mdx'
import eventLocateEn from './event.locate.en.mdx'
import eventLocateRu from './event.locate.ru.mdx'

/**
 * MDX files for InputAddress component.
 *
 * MDX файлы для компонента InputAddress.
 */
export const wikiMdxInputAddress: StorybookComponentsMdxItem = {
  name: 'InputAddress',
  descriptions: {
    'inputAddress': {
      en: inputAddressEn,
      ru: inputAddressRu
    },
    'geolocation': {
      en: geolocationEn,
      ru: geolocationRu
    },
    'hiddenContext': {
      en: hiddenContextEn,
      ru: hiddenContextRu
    },
    'event.locate': {
      en: eventLocateEn,
      ru: eventLocateRu
    }
  }
}
