import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartSparklineEn from './chartSparkline.en.mdx'
import chartSparklineRu from './chartSparkline.ru.mdx'
import variantsEn from './variants.en.mdx'
import variantsRu from './variants.ru.mdx'
import curvesAndStylesEn from './curvesAndStyles.en.mdx'
import curvesAndStylesRu from './curvesAndStyles.ru.mdx'

/**
 * MDX files for ChartSparkline component
 *
 * MDX файлы для компонента ChartSparkline
 */
export const wikiMdxChartSparkline: StorybookComponentsMdxItem = {
  name: 'ChartSparkline',
  descriptions: {
    chartSparkline: {
      en: chartSparklineEn,
      ru: chartSparklineRu
    },
    variants: {
      en: variantsEn,
      ru: variantsRu
    },
    curvesAndStyles: {
      en: curvesAndStylesEn,
      ru: curvesAndStylesRu
    }
  }
}
