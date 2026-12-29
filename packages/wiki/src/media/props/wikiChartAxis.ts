import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * The wikiChartAxis object contains descriptions of properties for the ChartAxis component
 *
 * Объект wikiChartAxis содержит описание свойств для компонента ChartAxis
 */
export const wikiChartAxis: StorybookArgsToList = {
  'chartAxis.direction': wikiChartInclude.direction,
  'chartAxis.gridLines': wikiChartInclude.gridLines,
  'chartAxis.items': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Explicit precomputed tick items overriding context ticks',
        ru: 'Явный список элементов оси, переопределяющий деления контекста'
      }
    },
    hide: true
  },
  'chartAxis.maxX': wikiChartInclude.maxX,
  'chartAxis.maxY': wikiChartInclude.maxY,
  'chartAxis.minX': wikiChartInclude.minX,
  'chartAxis.minY': wikiChartInclude.minY,
  'chartAxis.paddingTop': wikiChartInclude.paddingTop,
  'chartAxis.maxPoints': wikiChartInclude.maxPoints,
  'chartAxis.paddingX': wikiChartInclude.paddingX,
  'chartAxis.paddingY': wikiChartInclude.paddingY,
  'chartAxis.resolution': wikiChartInclude.resolution,
  'chartAxis.stackedX': wikiChartInclude.stackedX,
  'chartAxis.stackedY': wikiChartInclude.stackedY,
  'chartAxis.tickCountX': wikiChartInclude.tickCountX,
  'chartAxis.tickCountY': wikiChartInclude.tickCountY,
  'chartAxis.tickRounding': wikiChartInclude.tickRounding
}
