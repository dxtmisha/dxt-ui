import type { StorybookComponentsMdxItem } from '../../../types/storybookTypes'

import chartGridEn from './chartGrid.en.mdx'
import chartGridRu from './chartGrid.ru.mdx'
import customLinesEn from './customLines.en.mdx'
import customLinesRu from './customLines.ru.mdx'
import gridVisibilityEn from './gridVisibility.en.mdx'
import gridVisibilityRu from './gridVisibility.ru.mdx'
import lineStyleEn from './lineStyle.en.mdx'
import lineStyleRu from './lineStyle.ru.mdx'
import showBaselineEn from './showBaseline.en.mdx'
import showBaselineRu from './showBaseline.ru.mdx'

/**
 * MDX files for ChartGrid component
 *
 * MDX файлы для компонента ChartGrid
 */
export const wikiMdxChartGrid: StorybookComponentsMdxItem = {
  name: 'ChartGrid',
  descriptions: {
    chartGrid: {
      en: chartGridEn,
      ru: chartGridRu
    },
    gridVisibility: {
      en: gridVisibilityEn,
      ru: gridVisibilityRu
    },
    lineStyle: {
      en: lineStyleEn,
      ru: lineStyleRu
    },
    showBaseline: {
      en: showBaselineEn,
      ru: showBaselineRu
    },
    customLines: {
      en: customLinesEn,
      ru: customLinesRu
    }
  }
}
