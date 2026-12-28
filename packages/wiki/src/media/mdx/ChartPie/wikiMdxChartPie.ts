import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartPieEn from './chartPie.en.mdx'
import chartPieRu from './chartPie.ru.mdx'
import pieAndDonutEn from './pieAndDonut.en.mdx'
import pieAndDonutRu from './pieAndDonut.ru.mdx'
import emptyAndSkeletonEn from './emptyAndSkeleton.en.mdx'
import emptyAndSkeletonRu from './emptyAndSkeleton.ru.mdx'
import eventSelectEn from './event.select.en.mdx'
import eventSelectRu from './event.select.ru.mdx'

/**
 * MDX files for ChartPie component
 *
 * MDX файлы для компонента ChartPie
 */
export const wikiMdxChartPie: StorybookComponentsMdxItem = {
  name: 'ChartPie',
  descriptions: {
    'chartPie': {
      en: chartPieEn,
      ru: chartPieRu
    },
    'pieAndDonut': {
      en: pieAndDonutEn,
      ru: pieAndDonutRu
    },
    'emptyAndSkeleton': {
      en: emptyAndSkeletonEn,
      ru: emptyAndSkeletonRu
    },
    'event.select': {
      en: eventSelectEn,
      ru: eventSelectRu
    }
  }
}
