import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartAxisEn from './chartAxis.en.mdx'
import chartAxisRu from './chartAxis.ru.mdx'
import axisDirectionEn from './axisDirection.en.mdx'
import axisDirectionRu from './axisDirection.ru.mdx'
import customItemsEn from './customItems.en.mdx'
import customItemsRu from './customItems.ru.mdx'

/**
 * MDX files for ChartAxis component
 *
 * MDX файлы для компонента ChartAxis
 */
export const wikiMdxChartAxis: StorybookComponentsMdxItem = {
  name: 'ChartAxis',
  descriptions: {
    chartAxis: {
      en: chartAxisEn,
      ru: chartAxisRu
    },
    axisDirection: {
      en: axisDirectionEn,
      ru: axisDirectionRu
    },
    customItems: {
      en: customItemsEn,
      ru: customItemsRu
    }
  }
}
