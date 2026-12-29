import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of properties for the ChartSparkline component
 *
 * Описания свойств для компонента ChartSparkline
 */
export const wikiChartSparkline: StorybookArgsToList = {
  'chartSparkline.curve': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['smooth', 'linear', 'step'],
      description: {
        en: 'Curve interpolation mode for line and area variants',
        ru: 'Режим интерполяции кривой для вариантов line и area'
      }
    },
    hide: true
  },
  'chartSparkline.data': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Sequence of numeric values or point objects to visualize',
        ru: 'Последовательность чисел или объектов точек для отображения'
      }
    },
    hide: true
  },
  'chartSparkline.lineStyle': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['solid', 'dashed', 'dotted'],
      description: {
        en: 'Stroke dash pattern for line and area variants',
        ru: 'Стиль начертания линии (сплошная, пунктир, точки)'
      }
    },
    hide: true
  },
  'chartSparkline.max': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Explicit upper scale bound',
        ru: 'Явная верхняя граница шкалы'
      }
    },
    hide: true
  },
  'chartSparkline.maxPoints': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Maximum number of points after lazy LTTB downsampling (enabled when >= 2)',
        ru: 'Максимальное количество точек после ленивого прореживания LTTB (активно при >= 2)'
      }
    },
    hide: true
  },
  'chartSparkline.min': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Explicit lower scale bound',
        ru: 'Явная нижняя граница шкалы'
      }
    },
    hide: true
  },
  'chartSparkline.showEndPoint': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Highlights the final point on line and area sparklines',
        ru: 'Выделяет последнюю точку на линейных и area спарклайнах'
      }
    },
    hide: true
  },
  'chartSparkline.showMinMax': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Highlights minimum and maximum points on line and area sparklines',
        ru: 'Выделяет минимальную и максимальную точки на спарклайне'
      }
    },
    hide: true
  },
  'chartSparkline.size': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['sm', 'md', 'lg'],
      description: {
        en: 'Preset sparkline dimensions',
        ru: 'Предустановленный размер спарклайна'
      }
    },
    hide: true
  },
  'chartSparkline.variant': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['line', 'area', 'bar'],
      description: {
        en: 'Sparkline visualization style (line, area gradient, or mini bars)',
        ru: 'Вариант отображения спарклайна (линия, область с градиентом или мини-столбцы)'
      }
    },
    hide: true
  }
}
