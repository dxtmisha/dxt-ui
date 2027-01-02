import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import pricingCardEn from './pricingCard.en.mdx'
import pricingCardRu from './pricingCard.ru.mdx'
import pricingCardSlotsEn from './slots.en.mdx'
import pricingCardSlotsRu from './slots.ru.mdx'
import pricingCardFeaturesEn from './features.en.mdx'
import pricingCardFeaturesRu from './features.ru.mdx'

/**
 * MDX files for PricingCard component
 *
 * MDX файлы для компонента PricingCard
 */
export const wikiMdxPricingCard: StorybookComponentsMdxItem = {
  name: 'PricingCard',
  descriptions: {
    pricingCard: {
      en: pricingCardEn,
      ru: pricingCardRu
    },
    slots: {
      en: pricingCardSlotsEn,
      ru: pricingCardSlotsRu
    },
    features: {
      en: pricingCardFeaturesEn,
      ru: pricingCardFeaturesRu
    }
  }
}
