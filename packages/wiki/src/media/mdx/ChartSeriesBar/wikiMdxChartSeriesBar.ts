import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartSeriesBarEn from './chartSeriesBar.en.mdx'
import chartSeriesBarRu from './chartSeriesBar.ru.mdx'
import directionEn from './direction.en.mdx'
import directionRu from './direction.ru.mdx'
import variantsEn from './variants.en.mdx'
import variantsRu from './variants.ru.mdx'
import connectorsAndFloatingEn from './connectorsAndFloating.en.mdx'
import connectorsAndFloatingRu from './connectorsAndFloating.ru.mdx'
import labelsEn from './labels.en.mdx'
import labelsRu from './labels.ru.mdx'

/**
 * MDX files for ChartSeriesBar component
 *
 * MDX файлы для компонента ChartSeriesBar
 */
export const wikiMdxChartSeriesBar: StorybookComponentsMdxItem = {
  name: 'ChartSeriesBar',
  descriptions: {
    chartSeriesBar: {
      en: chartSeriesBarEn,
      ru: chartSeriesBarRu
    },
    direction: {
      en: directionEn,
      ru: directionRu
    },
    variants: {
      en: variantsEn,
      ru: variantsRu
    },
    connectorsAndFloating: {
      en: connectorsAndFloatingEn,
      ru: connectorsAndFloatingRu
    },
    labels: {
      en: labelsEn,
      ru: labelsRu
    }
  }
}
