import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of properties for the ChartStackedSimple component
 *
 * Описания свойств для компонента ChartStackedSimple
 */
export const wikiChartStackedSimple: StorybookArgsToList = {
  'chartStackedSimple.activeIndex': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.status,
      type: 'number',
      description: {
        en: 'Controlled index of the highlighted segment',
        ru: 'Управляемый индекс выделенного сегмента'
      }
    },
    hide: true
  },
  'chartStackedSimple.adaptive': {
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
  'chartStackedSimple.container': {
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
  'chartStackedSimple.data': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Proportional segments distributed across 100% bar width',
        ru: 'Пропорциональные сегменты на 100% ширины полосы'
      }
    },
    hide: true
  },
  'chartStackedSimple.interactive': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables hover, keyboard focus, and click selection',
        ru: 'Включает наведение, клавиатурный фокус и выбор сегментов'
      }
    },
    hide: true
  },
  'chartStackedSimple.palettes': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Optional palette sequence cycled for segments omitting palette',
        ru: 'Последовательность палитр для сегментов без собственного свойства palette'
      }
    },
    hide: true
  },
  'chartStackedSimple.showLegend': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays the synchronized legend below the bar',
        ru: 'Отображает синхронизированную легенду под полосой'
      }
    },
    hide: true
  },
  'chartStackedSimple.showPercent': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays share percentage in legend entries',
        ru: 'Показывает процент доли в пунктах легенды'
      }
    },
    hide: true
  },
  'chartStackedSimple.showValues': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays formatted values in legend entries',
        ru: 'Показывает отформатированные значения в пунктах легенды'
      }
    },
    hide: true
  },
  'chartStackedSimple.size': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['sm', 'md', 'lg'],
      description: {
        en: 'Bar thickness preset',
        ru: 'Толщина составной полосы'
      }
    },
    hide: true
  },
  'chartStackedSimple.textNoData': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Custom text displayed when no positive segments exist',
        ru: 'Пользовательский текст при отсутствии данных'
      }
    },
    hide: true
  }
}
