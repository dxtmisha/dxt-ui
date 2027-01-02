import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import featureCardEn from './featureCard.en.mdx'
import featureCardRu from './featureCard.ru.mdx'
import featureCardSlotsEn from './slots.en.mdx'
import featureCardSlotsRu from './slots.ru.mdx'
import featureCardLinkEn from './link.en.mdx'
import featureCardLinkRu from './link.ru.mdx'

/**
 * MDX files for FeatureCard component
 *
 * MDX файлы для компонента FeatureCard
 */
export const wikiMdxFeatureCard: StorybookComponentsMdxItem = {
  name: 'FeatureCard',
  descriptions: {
    featureCard: {
      en: featureCardEn,
      ru: featureCardRu
    },
    slots: {
      en: featureCardSlotsEn,
      ru: featureCardSlotsRu
    },
    link: {
      en: featureCardLinkEn,
      ru: featureCardLinkRu
    }
  }
}
