import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of properties for the ChartGaugeSimple component
 *
 * Описания свойств для компонента ChartGaugeSimple
 */
export const wikiChartGaugeSimple: StorybookArgsToList = {
  'chartGaugeSimple.activeIndex': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.status,
      type: 'number',
      description: {
        en: 'Controlled active ring index',
        ru: 'Управляемый индекс активного кольца'
      }
    },
    hide: true
  },
  'chartGaugeSimple.adaptive': {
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
  'chartGaugeSimple.centerLabel': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Secondary label displayed beneath the primary KPI value',
        ru: 'Вторичная подпись под основным значением KPI'
      }
    },
    hide: true
  },
  'chartGaugeSimple.centerValue': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Explicit primary value override in the gauge center',
        ru: 'Явное переопределение основного значения в центре спидометра'
      }
    },
    hide: true
  },
  'chartGaugeSimple.container': {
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
  'chartGaugeSimple.data': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Multi-ring radial bar items',
        ru: 'Элементы многокольцевого радиального прогресса'
      }
    },
    hide: true
  },
  'chartGaugeSimple.interactive': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables hover, keyboard focus, and click selection on rings',
        ru: 'Включает наведение, клавиатурный фокус и выбор колец'
      }
    },
    hide: true
  },
  'chartGaugeSimple.legendPosition': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['right', 'bottom'],
      description: {
        en: 'Position of the multi-ring legend relative to the gauge',
        ru: 'Расположение легенды относительно спидометра'
      }
    },
    hide: true
  },
  'chartGaugeSimple.max': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Maximum scale bound',
        ru: 'Максимальная граница шкалы'
      }
    },
    hide: true
  },
  'chartGaugeSimple.min': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Minimum scale bound',
        ru: 'Минимальная граница шкалы'
      }
    },
    hide: true
  },
  'chartGaugeSimple.palettes': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Palette sequence cycled for rings omitting individual palette',
        ru: 'Последовательность палитр для колец без собственной палитры'
      }
    },
    hide: true
  },
  'chartGaugeSimple.ringGap': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Radial gap between concentric rings',
        ru: 'Радиальный зазор между концентрическими кольцами'
      }
    },
    hide: true
  },
  'chartGaugeSimple.rounded': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Uses rounded stroke line caps on tracks and arcs',
        ru: 'Использовать скруглённые окончания дуг и дорожек'
      }
    },
    hide: true
  },
  'chartGaugeSimple.shape': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['arch', 'semicircle', 'circle'],
      description: {
        en: 'Arc sweep geometry (arch 260°, semicircle 180°, or circle 360°)',
        ru: 'Форма дуги (arch 260°, semicircle 180° или circle 360°)'
      }
    },
    hide: true
  },
  'chartGaugeSimple.showLegend': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays the synchronized legend list',
        ru: 'Отображать синхронизированную легенду'
      }
    },
    hide: true
  },
  'chartGaugeSimple.showPercent': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays percentage instead of raw value in the center readout',
        ru: 'Отображать процент вместо сырого значения в центре'
      }
    },
    hide: true
  },
  'chartGaugeSimple.strokeWidth': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Arc stroke thickness in viewBox units',
        ru: 'Толщина дуги в единицах viewBox'
      }
    },
    hide: true
  },
  'chartGaugeSimple.target': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Optional target marker value rendered along the arc',
        ru: 'Целевое значение маркера на дуге'
      }
    },
    hide: true
  },
  'chartGaugeSimple.textNoData': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Custom empty state label when no values exist',
        ru: 'Пользовательский текст пустого состояния при отсутствии данных'
      }
    },
    hide: true
  },
  'chartGaugeSimple.unit': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Unit suffix appended to formatted numeric values',
        ru: 'Суффикс единицы измерения, добавляемый к значениям'
      }
    },
    hide: true
  },
  'chartGaugeSimple.value': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Single-gauge KPI numeric value',
        ru: 'Числовое значение для одиночного спидометра'
      }
    },
    hide: true
  }
}
