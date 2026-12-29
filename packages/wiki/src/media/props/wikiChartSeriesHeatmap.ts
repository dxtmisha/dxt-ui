import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * Descriptions of properties for the ChartSeriesHeatmap component
 *
 * Описания свойств для компонента ChartSeriesHeatmap
 */
export const wikiChartSeriesHeatmap: StorybookArgsToList = {
  'chartSeriesHeatmap.cellGap': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Gap between adjacent heatmap cells in CSS pixels',
        ru: 'Зазор между соседними ячейками тепловой карты в пикселях CSS'
      }
    },
    hide: true
  },
  'chartSeriesHeatmap.cellRadius': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Corner radius of heatmap cells in CSS pixels',
        ru: 'Радиус скругления углов ячеек в пикселях CSS'
      }
    },
    hide: true
  },
  'chartSeriesHeatmap.coloredLabel': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Applies the active series palette color to cell labels',
        ru: 'Применяет цвет палитры серии к подписям ячеек'
      }
    },
    hide: true
  },
  'chartSeriesHeatmap.data': wikiChartInclude.data,
  'chartSeriesHeatmap.direction': wikiChartInclude.direction,
  'chartSeriesHeatmap.focusIndex': wikiChartInclude.focusIndex,
  'chartSeriesHeatmap.gridLines': wikiChartInclude.gridLines,
  'chartSeriesHeatmap.labelVisibility': wikiChartInclude.labelVisibility,
  'chartSeriesHeatmap.maxOpacity': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Maximum fill opacity for the highest intensity cell (0..1)',
        ru: 'Максимальная непрозрачность для ячейки с наибольшим значением (0..1)'
      }
    },
    hide: true
  },
  'chartSeriesHeatmap.maxX': wikiChartInclude.maxX,
  'chartSeriesHeatmap.maxY': wikiChartInclude.maxY,
  'chartSeriesHeatmap.minOpacity': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Minimum fill opacity for the lowest intensity cell (0..1)',
        ru: 'Минимальная непрозрачность для ячейки с наименьшим значением (0..1)'
      }
    },
    hide: true
  },
  'chartSeriesHeatmap.minX': wikiChartInclude.minX,
  'chartSeriesHeatmap.minY': wikiChartInclude.minY,
  'chartSeriesHeatmap.paddingTop': wikiChartInclude.paddingTop,
  'chartSeriesHeatmap.maxPoints': wikiChartInclude.maxPoints,
  'chartSeriesHeatmap.paddingX': wikiChartInclude.paddingX,
  'chartSeriesHeatmap.paddingY': wikiChartInclude.paddingY,
  'chartSeriesHeatmap.resolution': wikiChartInclude.resolution,
  'chartSeriesHeatmap.stackedX': wikiChartInclude.stackedX,
  'chartSeriesHeatmap.stackedY': wikiChartInclude.stackedY,
  'chartSeriesHeatmap.tickCountX': wikiChartInclude.tickCountX,
  'chartSeriesHeatmap.tickCountY': wikiChartInclude.tickCountY,
  'chartSeriesHeatmap.tickRounding': wikiChartInclude.tickRounding
}
