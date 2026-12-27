import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartLegendEn from './chartLegend.en.mdx'
import chartLegendRu from './chartLegend.ru.mdx'
import itemsAndPalettesEn from './itemsAndPalettes.en.mdx'
import itemsAndPalettesRu from './itemsAndPalettes.ru.mdx'
import customSlotEn from './customSlot.en.mdx'
import customSlotRu from './customSlot.ru.mdx'
import eventSelectEn from './event.select.en.mdx'
import eventSelectRu from './event.select.ru.mdx'

/**
 * MDX files for ChartLegend component
 *
 * MDX файлы для компонента ChartLegend
 */
export const wikiMdxChartLegend: StorybookComponentsMdxItem = {
  name: 'ChartLegend',
  descriptions: {
    chartLegend: {
      en: chartLegendEn,
      ru: chartLegendRu
    },
    itemsAndPalettes: {
      en: itemsAndPalettesEn,
      ru: itemsAndPalettesRu
    },
    customSlot: {
      en: customSlotEn,
      ru: customSlotRu
    },
    'event.select': {
      en: eventSelectEn,
      ru: eventSelectRu
    }
  }
}
