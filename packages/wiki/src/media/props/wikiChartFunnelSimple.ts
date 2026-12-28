import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of properties for the ChartFunnelSimple component
 *
 * Описания свойств для компонента ChartFunnelSimple
 */
export const wikiChartFunnelSimple: StorybookArgsToList = {
  'chartFunnelSimple.adaptive': {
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
  'chartFunnelSimple.align': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['center', 'start'],
      description: {
        en: 'Horizontal alignment of funnel stage bars (centered pyramid or start-aligned)',
        ru: 'Выравнивание полос воронки (по центру или по начальному краю)'
      }
    },
    hide: true
  },
  'chartFunnelSimple.container': {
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
  'chartFunnelSimple.data': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Ordered funnel stages from entry to conversion',
        ru: 'Упорядоченные этапы воронки от входа до конверсии'
      }
    },
    hide: true
  },
  'chartFunnelSimple.palettes': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Optional palette sequence cycled for stages omitting palette',
        ru: 'Последовательность палитр для этапов без собственного свойства palette'
      }
    },
    hide: true
  },
  'chartFunnelSimple.showConversion': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays step-to-step conversion rate badge relative to the previous stage',
        ru: 'Отображает бейдж конверсии перехода относительно предыдущего этапа'
      }
    },
    hide: true
  },
  'chartFunnelSimple.showPercent': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays cumulative share percentage relative to the first stage',
        ru: 'Отображает долю в процентах относительно первого этапа'
      }
    },
    hide: true
  },
  'chartFunnelSimple.textNoData': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Custom text displayed when no stages exist',
        ru: 'Пользовательский текст при отсутствии данных'
      }
    },
    hide: true
  }
}
