import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'
import { wikiChartInclude } from './wikiChartInclude'

/**
 * Descriptions of properties for the ChartSeriesScatter component
 *
 * Описания свойств для компонента ChartSeriesScatter
 */
export const wikiChartSeriesScatter: StorybookArgsToList = {
  'chartSeriesScatter.coloredLabel': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Applies the active series palette color to point value labels',
        ru: 'Применяет цвет палитры серии к подписям значений точек'
      }
    },
    hide: true
  },
  'chartSeriesScatter.data': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Data points with x, y, and optional bubble size values',
        ru: 'Точки данных с координатами x, y и опциональным размером пузырька size'
      }
    },
    hide: true
  },
  'chartSeriesScatter.direction': wikiChartInclude.direction,
  'chartSeriesScatter.focusIndex': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.status,
      type: 'number',
      description: {
        en: 'Explicitly highlighted point index',
        ru: 'Явно выделенный индекс точки'
      }
    },
    hide: true
  },
  'chartSeriesScatter.gridLines': wikiChartInclude.gridLines,
  'chartSeriesScatter.labelVisibility': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: ['all', 'edge', 'start', 'end', 'none'],
      description: {
        en: 'Controls which scatter points display value labels',
        ru: 'Управляет тем, у каких точек отображаются подписи значений'
      }
    },
    hide: true
  },
  'chartSeriesScatter.maxPoints': wikiChartInclude.maxPoints,
  'chartSeriesScatter.maxPointSize': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Maximum bubble marker diameter in pixels when scaling size values',
        ru: 'Максимальный диаметр пузырька в пикселях при масштабировании size'
      }
    },
    hide: true
  },
  'chartSeriesScatter.maxX': wikiChartInclude.maxX,
  'chartSeriesScatter.maxY': wikiChartInclude.maxY,
  'chartSeriesScatter.minPointSize': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Minimum bubble marker diameter in pixels when scaling size values',
        ru: 'Минимальный диаметр пузырька в пикселях при масштабировании size'
      }
    },
    hide: true
  },
  'chartSeriesScatter.minX': wikiChartInclude.minX,
  'chartSeriesScatter.minY': wikiChartInclude.minY,
  'chartSeriesScatter.paddingTop': wikiChartInclude.paddingTop,
  'chartSeriesScatter.paddingX': wikiChartInclude.paddingX,
  'chartSeriesScatter.paddingY': wikiChartInclude.paddingY,
  'chartSeriesScatter.pointSize': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Default marker diameter in pixels when data points omit size',
        ru: 'Диаметр маркера по умолчанию в пикселях, если точки не задают size'
      }
    },
    hide: true
  },
  'chartSeriesScatter.pointStyle': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['filled', 'tinted', 'outlined'],
      description: {
        en: 'Marker fill and outline visual style',
        ru: 'Визуальный стиль заливки и обводки маркеров'
      }
    },
    hide: true
  },
  'chartSeriesScatter.resolution': wikiChartInclude.resolution,
  'chartSeriesScatter.shape': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['circle', 'square', 'diamond', 'triangle'],
      description: {
        en: 'Geometric marker shape',
        ru: 'Геометрическая форма маркеров'
      }
    },
    hide: true
  },
  'chartSeriesScatter.showTrendLine': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Renders a linear regression (OLS) trend line across valid points',
        ru: 'Отображает линию линейного тренда (МНК) по валидным точкам'
      }
    },
    hide: true
  },
  'chartSeriesScatter.stackedX': wikiChartInclude.stackedX,
  'chartSeriesScatter.stackedY': wikiChartInclude.stackedY,
  'chartSeriesScatter.tickCountX': wikiChartInclude.tickCountX,
  'chartSeriesScatter.tickCountY': wikiChartInclude.tickCountY,
  'chartSeriesScatter.tickRounding': wikiChartInclude.tickRounding
}
