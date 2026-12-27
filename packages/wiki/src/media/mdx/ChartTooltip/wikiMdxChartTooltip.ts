import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartTooltipEn from './chartTooltip.en.mdx'
import chartTooltipRu from './chartTooltip.ru.mdx'
import directionEn from './direction.en.mdx'
import directionRu from './direction.ru.mdx'
import openAndDisabledEn from './openAndDisabled.en.mdx'
import openAndDisabledRu from './openAndDisabled.ru.mdx'
import customSlotsEn from './customSlots.en.mdx'
import customSlotsRu from './customSlots.ru.mdx'

/**
 * MDX files for ChartTooltip component
 *
 * MDX файлы для компонента ChartTooltip
 */
export const wikiMdxChartTooltip: StorybookComponentsMdxItem = {
  name: 'ChartTooltip',
  descriptions: {
    chartTooltip: {
      en: chartTooltipEn,
      ru: chartTooltipRu
    },
    direction: {
      en: directionEn,
      ru: directionRu
    },
    openAndDisabled: {
      en: openAndDisabledEn,
      ru: openAndDisabledRu
    },
    customSlots: {
      en: customSlotsEn,
      ru: customSlotsRu
    }
  }
}
