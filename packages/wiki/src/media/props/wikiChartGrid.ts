import {
  type StorybookArgsToList
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * The wikiChartGrid object contains descriptions of properties for the ChartGrid component
 *
 * Объект wikiChartGrid содержит описание свойств для компонента ChartGrid
 */
export const wikiChartGrid: StorybookArgsToList = {
  'chartGrid.gridLines': wikiChartInclude.gridLines,
  'chartGrid.gridVisibility': wikiChartInclude.gridVisibility,
  'chartGrid.lineStyle': wikiChartInclude.lineStyle,
  'chartGrid.maxX': wikiChartInclude.maxX,
  'chartGrid.maxY': wikiChartInclude.maxY,
  'chartGrid.minX': wikiChartInclude.minX,
  'chartGrid.minY': wikiChartInclude.minY,
  'chartGrid.paddingTop': wikiChartInclude.paddingTop,
  'chartGrid.maxPoints': wikiChartInclude.maxPoints,
  'chartGrid.paddingX': wikiChartInclude.paddingX,
  'chartGrid.paddingY': wikiChartInclude.paddingY,
  'chartGrid.resolution': wikiChartInclude.resolution,
  'chartGrid.showBaseline': wikiChartInclude.showBaseline,
  'chartGrid.stackedX': wikiChartInclude.stackedX,
  'chartGrid.stackedY': wikiChartInclude.stackedY,
  'chartGrid.tickCountX': wikiChartInclude.tickCountX,
  'chartGrid.tickCountY': wikiChartInclude.tickCountY,
  'chartGrid.tickRounding': wikiChartInclude.tickRounding
}
