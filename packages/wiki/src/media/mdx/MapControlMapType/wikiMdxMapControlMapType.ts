import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import mapControlMapTypeEn from './mapControlMapType.en.mdx'
import mapControlMapTypeRu from './mapControlMapType.ru.mdx'
import eventChangeEn from './event.change.en.mdx'
import eventChangeRu from './event.change.ru.mdx'
import modesEn from './modes.en.mdx'
import modesRu from './modes.ru.mdx'

/**
 * MDX files for MapControlMapType component.
 *
 * MDX файлы для компонента MapControlMapType.
 */
export const wikiMdxMapControlMapType: StorybookComponentsMdxItem = {
  name: 'MapControlMapType',
  descriptions: {
    'mapControlMapType': {
      en: mapControlMapTypeEn,
      ru: mapControlMapTypeRu
    },
    'event.change': {
      en: eventChangeEn,
      ru: eventChangeRu
    },
    'modes': {
      en: modesEn,
      ru: modesRu
    }
  }
}
