import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of properties for the ChartTreemapSimple component
 *
 * Описания свойств для компонента ChartTreemapSimple
 */
export const wikiChartTreemapSimple: StorybookArgsToList = {
  'chartTreemapSimple.activeIndex': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.status,
      type: 'number',
      description: {
        en: 'Controlled active tile index',
        ru: 'Управляемый индекс активной плитки'
      }
    },
    hide: true
  },
  'chartTreemapSimple.adaptive': {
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
  'chartTreemapSimple.container': {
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
  'chartTreemapSimple.data': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Treemap items with positive numeric values proportional to tile area',
        ru: 'Элементы treemap с положительными значениями площади'
      }
    },
    hide: true
  },
  'chartTreemapSimple.interactive': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables hover, keyboard focus, and click selection on tiles',
        ru: 'Включает наведение, клавиатурный фокус и выбор плиток'
      }
    },
    hide: true
  },
  'chartTreemapSimple.palettes': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Palette sequence cycled for tiles omitting palette',
        ru: 'Последовательность палитр для плиток без собственной палитры'
      }
    },
    hide: true
  },
  'chartTreemapSimple.showPercent': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays share percentage alongside numeric values inside tiles',
        ru: 'Отображает долю в процентах внутри плиток'
      }
    },
    hide: true
  },
  'chartTreemapSimple.showValue': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays formatted numeric value inside tiles',
        ru: 'Отображает форматированное числовое значение внутри плиток'
      }
    },
    hide: true
  },
  'chartTreemapSimple.textNoData': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Custom empty state label when no positive items exist',
        ru: 'Пользовательский текст пустого состояния при отсутствии данных'
      }
    },
    hide: true
  },
  'chartTreemapSimple.unit': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Unit suffix appended to formatted tile values',
        ru: 'Суффикс единицы измерения, добавляемый к значениям'
      }
    },
    hide: true
  }
}
