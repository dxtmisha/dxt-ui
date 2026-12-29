import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartGaugeSimpleEn from './chartGaugeSimple.en.mdx'
import chartGaugeSimpleRu from './chartGaugeSimple.ru.mdx'

/**
 * MDX files for ChartGaugeSimple component
 *
 * MDX файлы для компонента ChartGaugeSimple
 */
export const wikiMdxChartGaugeSimple: StorybookComponentsMdxItem = {
  name: 'ChartGaugeSimple',
  descriptions: {
    chartGaugeSimple: {
      en: chartGaugeSimpleEn,
      ru: chartGaugeSimpleRu
    }
  }
}
