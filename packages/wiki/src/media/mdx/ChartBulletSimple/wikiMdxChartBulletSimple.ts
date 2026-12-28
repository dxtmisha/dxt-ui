import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartBulletSimpleEn from './chartBulletSimple.en.mdx'
import chartBulletSimpleRu from './chartBulletSimple.ru.mdx'
import sizesAndRangesEn from './sizesAndRanges.en.mdx'
import sizesAndRangesRu from './sizesAndRanges.ru.mdx'

/**
 * MDX files for ChartBulletSimple component
 *
 * MDX файлы для компонента ChartBulletSimple
 */
export const wikiMdxChartBulletSimple: StorybookComponentsMdxItem = {
  name: 'ChartBulletSimple',
  descriptions: {
    chartBulletSimple: {
      en: chartBulletSimpleEn,
      ru: chartBulletSimpleRu
    },
    sizesAndRanges: {
      en: sizesAndRangesEn,
      ru: sizesAndRangesRu
    }
  }
}
