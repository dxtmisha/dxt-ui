import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import heroEn from './hero.en.mdx'
import heroRu from './hero.ru.mdx'
import heroMediaPositionEn from './mediaPosition.en.mdx'
import heroMediaPositionRu from './mediaPosition.ru.mdx'
import heroAlignEn from './align.en.mdx'
import heroAlignRu from './align.ru.mdx'
import heroSlotEn from './slot.en.mdx'
import heroSlotRu from './slot.ru.mdx'

/**
 * MDX files for Hero component
 *
 * MDX файлы для компонента Hero
 */
export const wikiMdxHero: StorybookComponentsMdxItem = {
  name: 'Hero',
  descriptions: {
    hero: {
      en: heroEn,
      ru: heroRu
    },
    mediaPosition: {
      en: heroMediaPositionEn,
      ru: heroMediaPositionRu
    },
    align: {
      en: heroAlignEn,
      ru: heroAlignRu
    },
    slot: {
      en: heroSlotEn,
      ru: heroSlotRu
    }
  }
}
