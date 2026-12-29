import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartBarSimpleEn from './chartBarSimple.en.mdx'
import chartBarSimpleRu from './chartBarSimple.ru.mdx'
import emptyAndSkeletonEn from './emptyAndSkeleton.en.mdx'
import emptyAndSkeletonRu from './emptyAndSkeleton.ru.mdx'
import orientationEn from './orientation.en.mdx'
import orientationRu from './orientation.ru.mdx'

/**
 * MDX files for ChartBarSimple component
 *
 * MDX файлы для компонента ChartBarSimple
 */
export const wikiMdxChartBarSimple: StorybookComponentsMdxItem = {
  name: 'ChartBarSimple',
  descriptions: {
    chartBarSimple: {
      en: chartBarSimpleEn,
      ru: chartBarSimpleRu
    },
    emptyAndSkeleton: {
      en: emptyAndSkeletonEn,
      ru: emptyAndSkeletonRu
    },
    orientation: {
      en: orientationEn,
      ru: orientationRu
    }
  }
}
