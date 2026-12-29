import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartSeriesHeatmapEn from './chartSeriesHeatmap.en.mdx'
import chartSeriesHeatmapRu from './chartSeriesHeatmap.ru.mdx'

/**
 * MDX files for ChartSeriesHeatmap component
 *
 * MDX файлы для компонента ChartSeriesHeatmap
 */
export const wikiMdxChartSeriesHeatmap: StorybookComponentsMdxItem = {
  name: 'ChartSeriesHeatmap',
  descriptions: {
    chartSeriesHeatmap: {
      en: chartSeriesHeatmapEn,
      ru: chartSeriesHeatmapRu
    }
  }
}
