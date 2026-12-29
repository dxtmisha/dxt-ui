import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of properties for the ChartBulletSimple component
 *
 * Описания свойств для компонента ChartBulletSimple
 */
export const wikiChartBulletSimple: StorybookArgsToList = {
  'chartBulletSimple.adaptive': {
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
  'chartBulletSimple.container': {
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
  'chartBulletSimple.data': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'KPI rows comparing actual values against optional targets and qualitative ranges',
        ru: 'Строки KPI, сравнивающие фактические значения с целевыми ориентирами и фоновыми зонами'
      }
    },
    hide: true
  },
  'chartBulletSimple.showPercent': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays completion percentage relative to target or scale max',
        ru: 'Отображает процент выполнения цели'
      }
    },
    hide: true
  },
  'chartBulletSimple.showTarget': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays vertical target benchmark marker and target value label',
        ru: 'Отображает вертикальный маркер цели и подпись целевого значения'
      }
    },
    hide: true
  },
  'chartBulletSimple.size': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['sm', 'md', 'lg'],
      description: {
        en: 'Track and bar thickness preset',
        ru: 'Пресет высоты дорожки и полосы'
      }
    },
    hide: true
  },
  'chartBulletSimple.textNoData': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Custom text displayed when no rows exist',
        ru: 'Пользовательский текст при отсутствии данных'
      }
    },
    hide: true
  }
}
