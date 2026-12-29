import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of properties for the ChartRadarSimple component
 *
 * Описания свойств для компонента ChartRadarSimple
 */
export const wikiChartRadarSimple: StorybookArgsToList = {
  'chartRadarSimple.activeIndex': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.status,
      type: 'number',
      description: {
        en: 'Controlled active series index',
        ru: 'Управляемый индекс активной серии'
      }
    },
    hide: true
  },
  'chartRadarSimple.adaptive': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.adaptive,
      type: 'string',
      options: ['full', 'compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
      description: {
        en: 'Viewport-based adaptive compact mode',
        ru: 'Адаптивный компактный режим по ширине экрана'
      }
    },
    hide: true
  },
  'chartRadarSimple.areaStyle': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['tinted', 'soft', 'none'],
      description: {
        en: 'Fill style inside each radar series polygon',
        ru: 'Стиль заливки внутри многоугольника каждой серии'
      }
    },
    hide: true
  },
  'chartRadarSimple.axes': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Polar axis definitions (minimum 3 axes)',
        ru: 'Определения полярных осей (минимум 3 оси)'
      }
    },
    hide: true
  },
  'chartRadarSimple.container': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.adaptive,
      type: 'string',
      options: ['compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
      description: {
        en: 'Container-query adaptive compact mode',
        ru: 'Адаптивный компактный режим по ширине контейнера (@container)'
      }
    },
    hide: true
  },
  'chartRadarSimple.data': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Radar polygon series with numeric values per axis',
        ru: 'Серии многоугольников со значениями по каждой оси'
      }
    },
    hide: true
  },
  'chartRadarSimple.gridShape': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['polygon', 'circle'],
      description: {
        en: 'Concentric web grid geometry (polygon or circle)',
        ru: 'Геометрия концентрической сетки (многоугольник или окружность)'
      }
    },
    hide: true
  },
  'chartRadarSimple.interactive': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables hover, keyboard focus, and click selection on series',
        ru: 'Включает наведение, клавиатурный фокус и выбор серий'
      }
    },
    hide: true
  },
  'chartRadarSimple.legendPosition': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['bottom', 'right'],
      description: {
        en: 'Position of the series legend relative to the radar web',
        ru: 'Расположение легенды относительно радарной сетки'
      }
    },
    hide: true
  },
  'chartRadarSimple.levels': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Number of concentric web rings',
        ru: 'Количество концентрических колец сетки'
      }
    },
    hide: true
  },
  'chartRadarSimple.max': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Optional global maximum scale bound across all axes',
        ru: 'Глобальный максимум шкалы для всех осей'
      }
    },
    hide: true
  },
  'chartRadarSimple.palettes': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Palette sequence cycled for series omitting palette',
        ru: 'Последовательность палитр для серий без собственной палитры'
      }
    },
    hide: true
  },
  'chartRadarSimple.showLegend': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays the synchronized series legend',
        ru: 'Отображать синхронизированную легенду серий'
      }
    },
    hide: true
  },
  'chartRadarSimple.showPoints': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Renders circular vertex markers at each axis intersection',
        ru: 'Отображает круглые маркеры в вершинах многоугольника'
      }
    },
    hide: true
  },
  'chartRadarSimple.textNoData': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Custom empty state label when fewer than 3 axes or no series exist',
        ru: 'Пользовательский текст пустого состояния при отсутствии данных'
      }
    },
    hide: true
  }
}
