import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartReferenceLineEn from './chartReferenceLine.en.mdx'
import chartReferenceLineRu from './chartReferenceLine.ru.mdx'
import lineStyleEn from './lineStyle.en.mdx'
import lineStyleRu from './lineStyle.ru.mdx'
import labelsEn from './labels.en.mdx'
import labelsRu from './labels.ru.mdx'

/**
 * MDX files for ChartReferenceLine component
 *
 * MDX файлы для компонента ChartReferenceLine
 */
export const wikiMdxChartReferenceLine: StorybookComponentsMdxItem = {
  name: 'ChartReferenceLine',
  descriptions: {
    chartReferenceLine: {
      en: chartReferenceLineEn,
      ru: chartReferenceLineRu
    },
    lineStyle: {
      en: lineStyleEn,
      ru: lineStyleRu
    },
    labels: {
      en: labelsEn,
      ru: labelsRu
    }
  }
}
