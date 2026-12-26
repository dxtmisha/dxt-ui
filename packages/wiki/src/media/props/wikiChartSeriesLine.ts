import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

import { wikiChartInclude } from './wikiChartInclude'

/**
 * The wikiChartSeriesLine object contains descriptions of properties for the ChartSeriesLine component
 *
 * Объект wikiChartSeriesLine содержит описание свойств для компонента ChartSeriesLine
 */
export const wikiChartSeriesLine: StorybookArgsToList = {
  'chartSeriesLine.curve': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['smooth', 'linear'],
      description: {
        en: 'Curve interpolation mode for the line series',
        ru: 'Режим интерполяции кривой для линейной серии'
      }
    },
    hide: true
  },
  'chartSeriesLine.data': wikiChartInclude.data,
  'chartSeriesLine.direction': wikiChartInclude.direction,
  'chartSeriesLine.emptyHeight': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Baseline offset for the empty line state',
        ru: 'Смещение базовой линии для пустого состояния'
      }
    },
    hide: true
  },
  'chartSeriesLine.emptyInset': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Side inset for the empty line state',
        ru: 'Боковой отступ для пустого состояния'
      }
    },
    hide: true
  },
  'chartSeriesLine.focusIndex': wikiChartInclude.focusIndex,
  'chartSeriesLine.gridLines': wikiChartInclude.gridLines,
  'chartSeriesLine.labelVisibility': wikiChartInclude.labelVisibility,
  'chartSeriesLine.lineSize': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['sm', 'md', 'lg', 'xl'],
      description: {
        en: 'Stroke width preset for the line series',
        ru: 'Пресет толщины линии для линейной серии'
      }
    },
    hide: true
  },
  'chartSeriesLine.lineStyle': wikiChartInclude.lineStyle,
  'chartSeriesLine.maxX': wikiChartInclude.maxX,
  'chartSeriesLine.maxY': wikiChartInclude.maxY,
  'chartSeriesLine.minX': wikiChartInclude.minX,
  'chartSeriesLine.minY': wikiChartInclude.minY,
  'chartSeriesLine.mutedStroke': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Applies a muted stroke appearance to the line series',
        ru: 'Применяет приглушённое начертание линии серии'
      }
    },
    hide: true
  },
  'chartSeriesLine.paddingTop': wikiChartInclude.paddingTop,
  'chartSeriesLine.paddingX': wikiChartInclude.paddingX,
  'chartSeriesLine.paddingY': wikiChartInclude.paddingY,
  'chartSeriesLine.paletteGradient': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Start and end palette names for gradient line stroke',
        ru: 'Названия начальной и конечной палитр для градиентной линии'
      }
    },
    hide: true
  },
  'chartSeriesLine.pointVisibility': wikiChartInclude.pointVisibility,
  'chartSeriesLine.resolution': wikiChartInclude.resolution,
  'chartSeriesLine.showArea': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Renders gradient area fill under the line',
        ru: 'Отображает градиентную заливку под линией'
      }
    },
    hide: true
  },
  'chartSeriesLine.stackedX': wikiChartInclude.stackedX,
  'chartSeriesLine.stackedY': wikiChartInclude.stackedY,
  'chartSeriesLine.tickCountX': wikiChartInclude.tickCountX,
  'chartSeriesLine.tickCountY': wikiChartInclude.tickCountY
}
