import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * Descriptions of properties for the ChartSeriesWaterfall component
 *
 * Описания свойств для компонента ChartSeriesWaterfall
 */
export const wikiChartSeriesWaterfall: StorybookArgsToList = {
  'chartSeriesWaterfall.barStyle': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['filled', 'tinted', 'gradient'],
      description: {
        en: 'Fill style for waterfall bars',
        ru: 'Стиль заливки столбцов каскадного графика'
      }
    },
    hide: true
  },
  'chartSeriesWaterfall.borderRadius': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Corner radius of waterfall bars in CSS pixels',
        ru: 'Радиус скругления углов столбцов в пикселях CSS'
      }
    },
    hide: true
  },
  'chartSeriesWaterfall.coloredLabel': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Applies the active series palette color to bar value labels',
        ru: 'Применяет цвет палитры серии к подписям значений столбцов'
      }
    },
    hide: true
  },
  'chartSeriesWaterfall.data': wikiChartInclude.data,
  'chartSeriesWaterfall.direction': wikiChartInclude.direction,
  'chartSeriesWaterfall.focusIndex': wikiChartInclude.focusIndex,
  'chartSeriesWaterfall.gridLines': wikiChartInclude.gridLines,
  'chartSeriesWaterfall.labelVisibility': wikiChartInclude.labelVisibility,
  'chartSeriesWaterfall.maxSize': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Maximum waterfall bar thickness in CSS pixels',
        ru: 'Максимальная толщина столбца в пикселях CSS'
      }
    },
    hide: true
  },
  'chartSeriesWaterfall.maxX': wikiChartInclude.maxX,
  'chartSeriesWaterfall.maxY': wikiChartInclude.maxY,
  'chartSeriesWaterfall.minX': wikiChartInclude.minX,
  'chartSeriesWaterfall.minY': wikiChartInclude.minY,
  'chartSeriesWaterfall.paddingTop': wikiChartInclude.paddingTop,
  'chartSeriesWaterfall.maxPoints': wikiChartInclude.maxPoints,
  'chartSeriesWaterfall.paddingX': wikiChartInclude.paddingX,
  'chartSeriesWaterfall.paddingY': wikiChartInclude.paddingY,
  'chartSeriesWaterfall.paletteNegative': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      description: {
        en: 'Optional palette override for negative delta bars',
        ru: 'Переопределение палитры для отрицательных изменений'
      }
    },
    hide: true
  },
  'chartSeriesWaterfall.palettePositive': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      description: {
        en: 'Optional palette override for positive delta bars',
        ru: 'Переопределение палитры для положительных изменений'
      }
    },
    hide: true
  },
  'chartSeriesWaterfall.paletteTotal': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      description: {
        en: 'Optional palette override for subtotal and total bars',
        ru: 'Переопределение палитры для итоговых столбцов'
      }
    },
    hide: true
  },
  'chartSeriesWaterfall.resolution': wikiChartInclude.resolution,
  'chartSeriesWaterfall.showConnectors': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Shows dashed bridge connector lines between consecutive bars',
        ru: 'Отображает пунктирные соединительные линии между соседними столбцами'
      }
    },
    hide: true
  },
  'chartSeriesWaterfall.stackedX': wikiChartInclude.stackedX,
  'chartSeriesWaterfall.stackedY': wikiChartInclude.stackedY,
  'chartSeriesWaterfall.tickCountX': wikiChartInclude.tickCountX,
  'chartSeriesWaterfall.tickCountY': wikiChartInclude.tickCountY,
  'chartSeriesWaterfall.tickRounding': wikiChartInclude.tickRounding
}
