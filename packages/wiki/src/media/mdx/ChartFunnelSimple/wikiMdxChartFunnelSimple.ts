import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartFunnelSimpleEn from './chartFunnelSimple.en.mdx'
import chartFunnelSimpleRu from './chartFunnelSimple.ru.mdx'
import alignmentEn from './alignment.en.mdx'
import alignmentRu from './alignment.ru.mdx'

/**
 * MDX files for ChartFunnelSimple component
 *
 * MDX файлы для компонента ChartFunnelSimple
 */
export const wikiMdxChartFunnelSimple: StorybookComponentsMdxItem = {
  name: 'ChartFunnelSimple',
  descriptions: {
    chartFunnelSimple: {
      en: chartFunnelSimpleEn,
      ru: chartFunnelSimpleRu
    },
    alignment: {
      en: alignmentEn,
      ru: alignmentRu
    }
  }
}
