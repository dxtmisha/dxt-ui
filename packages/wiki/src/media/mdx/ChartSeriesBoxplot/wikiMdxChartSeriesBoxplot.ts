import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartSeriesBoxplotEn from './chartSeriesBoxplot.en.mdx'
import chartSeriesBoxplotRu from './chartSeriesBoxplot.ru.mdx'

/**
 * MDX files for ChartSeriesBoxplot component
 *
 * MDX файлы для компонента ChartSeriesBoxplot
 */
export const wikiMdxChartSeriesBoxplot: StorybookComponentsMdxItem = {
  name: 'ChartSeriesBoxplot',
  descriptions: {
    chartSeriesBoxplot: {
      en: chartSeriesBoxplotEn,
      ru: chartSeriesBoxplotRu
    }
  }
}
