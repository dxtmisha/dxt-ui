import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of properties for the ChartPieSimple component
 *
 * Описания свойств для компонента ChartPieSimple
 */
export const wikiChartPieSimple: StorybookArgsToList = {
  'chartPieSimple.activeIndex': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.status,
      type: 'number',
      description: {
        en: 'Controlled index of the highlighted slice',
        ru: 'Управляемый индекс выделенного сегмента'
      }
    },
    hide: true
  },
  'chartPieSimple.adaptive': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.adaptive,
      type: 'string',
      options: ['full', 'compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
      description: {
        en: 'Viewport-based adaptive compact mode stacking chart and legend vertically',
        ru: 'Адаптивный компактный режим по ширине экрана с вертикальным расположением легенды'
      }
    },
    hide: true
  },
  'chartPieSimple.centerLabel': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Secondary label displayed inside the donut center beneath the total',
        ru: 'Вторичная подпись в центре кольцевой диаграммы под итогом'
      }
    },
    hide: true
  },
  'chartPieSimple.centerValue': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Custom primary value displayed inside the donut center',
        ru: 'Пользовательское основное значение в центре кольцевой диаграммы'
      }
    },
    hide: true
  },
  'chartPieSimple.container': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.adaptive,
      type: 'string',
      options: ['compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
      description: {
        en: 'Container-query adaptive compact mode',
        ru: 'Адаптивный компактный режим по ширине родительского контейнера (@container)'
      }
    },
    hide: true
  },
  'chartPieSimple.data': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Slice items with labels, positive values, and optional palettes',
        ru: 'Сегменты с подписями, положительными значениями и опциональными палитрами'
      }
    },
    hide: true
  },
  'chartPieSimple.donut': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Renders the chart as a donut ring with center summary',
        ru: 'Отображает диаграмму в виде кольца (donut) с итогом в центре'
      }
    },
    hide: true
  },
  'chartPieSimple.innerRadius': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Inner cutout radius ratio in [0.2..0.85] when donut is enabled',
        ru: 'Коэффициент внутреннего радиуса в [0.2..0.85] в режиме donut'
      }
    },
    hide: true
  },
  'chartPieSimple.interactive': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables hover, keyboard focus, and click selection on slices and legend',
        ru: 'Включает наведение, клавиатурную навигацию и выбор сегментов'
      }
    },
    hide: true
  },
  'chartPieSimple.legendPosition': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['right', 'bottom'],
      description: {
        en: 'Placement of the built-in legend relative to the pie visual',
        ru: 'Расположение встроенной легенды относительно диаграммы'
      }
    },
    hide: true
  },
  'chartPieSimple.padAngle': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Angular gap in degrees between adjacent slices',
        ru: 'Угловой зазор в градусах между соседними сегментами'
      }
    },
    hide: true
  },
  'chartPieSimple.palettes': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Optional sequence of palette names cycled for slices omitting palette',
        ru: 'Последовательность палитр для сегментов без собственного свойства palette'
      }
    },
    hide: true
  },
  'chartPieSimple.showLegend': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays the built-in interactive legend',
        ru: 'Отображает встроенную интерактивную легенду'
      }
    },
    hide: true
  },
  'chartPieSimple.showPercent': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays percentage shares alongside formatted values',
        ru: 'Показывает доли в процентах рядом с отформатированными значениями'
      }
    },
    hide: true
  },
  'chartPieSimple.startAngle': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Starting angle in degrees (-90 starts at 12 o’clock)',
        ru: 'Начальный угол в градусах (-90 соответствует 12 часам)'
      }
    },
    hide: true
  },
  'chartPieSimple.textNoData': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Custom empty state label when no positive slices exist',
        ru: 'Пользовательский текст пустого состояния при отсутствии данных'
      }
    },
    hide: true
  }
}
