import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartSeriesLineEn from './chartSeriesLine.en.mdx'
import chartSeriesLineRu from './chartSeriesLine.ru.mdx'
import curveAndAreaEn from './curveAndArea.en.mdx'
import curveAndAreaRu from './curveAndArea.ru.mdx'
import lineStylesAndSizesEn from './lineStylesAndSizes.en.mdx'
import lineStylesAndSizesRu from './lineStylesAndSizes.ru.mdx'
import variantsEn from './variants.en.mdx'
import variantsRu from './variants.ru.mdx'
import pointsAndLabelsEn from './pointsAndLabels.en.mdx'
import pointsAndLabelsRu from './pointsAndLabels.ru.mdx'
import emptyStateEn from './emptyState.en.mdx'
import emptyStateRu from './emptyState.ru.mdx'

/**
 * MDX files for ChartSeriesLine component
 *
 * MDX файлы для компонента ChartSeriesLine
 */
export const wikiMdxChartSeriesLine: StorybookComponentsMdxItem = {
  name: 'ChartSeriesLine',
  descriptions: {
    chartSeriesLine: {
      en: chartSeriesLineEn,
      ru: chartSeriesLineRu
    },
    curveAndArea: {
      en: curveAndAreaEn,
      ru: curveAndAreaRu
    },
    lineStylesAndSizes: {
      en: lineStylesAndSizesEn,
      ru: lineStylesAndSizesRu
    },
    variants: {
      en: variantsEn,
      ru: variantsRu
    },
    pointsAndLabels: {
      en: pointsAndLabelsEn,
      ru: pointsAndLabelsRu
    },
    emptyState: {
      en: emptyStateEn,
      ru: emptyStateRu
    }
  }
}
