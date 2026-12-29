import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartPieSimpleEn from './chartPieSimple.en.mdx'
import chartPieSimpleRu from './chartPieSimple.ru.mdx'
import pieAndDonutEn from './pieAndDonut.en.mdx'
import pieAndDonutRu from './pieAndDonut.ru.mdx'
import emptyAndSkeletonEn from './emptyAndSkeleton.en.mdx'
import emptyAndSkeletonRu from './emptyAndSkeleton.ru.mdx'
import eventSelectEn from './event.select.en.mdx'
import eventSelectRu from './event.select.ru.mdx'

/**
 * MDX files for ChartPieSimple component
 *
 * MDX файлы для компонента ChartPieSimple
 */
export const wikiMdxChartPieSimple: StorybookComponentsMdxItem = {
  name: 'ChartPieSimple',
  descriptions: {
    'chartPieSimple': {
      en: chartPieSimpleEn,
      ru: chartPieSimpleRu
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
