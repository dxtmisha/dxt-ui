import {
  type StorybookArgsToList
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * The wikiChartReferenceLine object contains descriptions of properties for the ChartReferenceLine component
 *
 * Объект wikiChartReferenceLine содержит описание свойств для компонента ChartReferenceLine
 */
export const wikiChartReferenceLine: StorybookArgsToList = {
  'chartReferenceLine.data': wikiChartInclude.data,
  'chartReferenceLine.direction': wikiChartInclude.direction,
  'chartReferenceLine.gridLines': wikiChartInclude.gridLines,
  'chartReferenceLine.lineStyle': wikiChartInclude.lineStyle,
  'chartReferenceLine.maxX': wikiChartInclude.maxX,
  'chartReferenceLine.maxY': wikiChartInclude.maxY,
  'chartReferenceLine.minX': wikiChartInclude.minX,
  'chartReferenceLine.minY': wikiChartInclude.minY,
  'chartReferenceLine.paddingTop': wikiChartInclude.paddingTop,
  'chartReferenceLine.maxPoints': wikiChartInclude.maxPoints,
  'chartReferenceLine.paddingX': wikiChartInclude.paddingX,
  'chartReferenceLine.paddingY': wikiChartInclude.paddingY,
  'chartReferenceLine.resolution': wikiChartInclude.resolution,
  'chartReferenceLine.stackedX': wikiChartInclude.stackedX,
  'chartReferenceLine.stackedY': wikiChartInclude.stackedY,
  'chartReferenceLine.tickCountX': wikiChartInclude.tickCountX,
  'chartReferenceLine.tickCountY': wikiChartInclude.tickCountY,
  'chartReferenceLine.tickRounding': wikiChartInclude.tickRounding
}
