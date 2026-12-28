import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiChartBarSimple object contains descriptions of properties for the ChartBarSimple component
 *
 * Объект wikiChartBarSimple содержит описание свойств для компонента ChartBarSimple
 */
export const wikiChartBarSimple: StorybookArgsToList = {
  'chartBarSimple.adaptive': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.adaptive,
      type: 'string',
      options: ['full', 'compactAlways', 'compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
      description: {
        en: 'Viewport-based adaptive compact mode when space is limited',
        ru: 'Адаптивный компактный режим по ширине экрана при нехватке места'
      }
    },
    hide: true
  },
  'chartBarSimple.barGap': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Horizontal gap in pixels between bars used in width calculation',
        ru: 'Горизонтальный отступ между столбцами в пикселях'
      }
    },
    hide: true
  },
  'chartBarSimple.container': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.adaptive,
      type: 'string',
      options: ['compactSm', 'compactMd', 'compactLg', 'compactXl', 'compact2xl'],
      description: {
        en: 'Container-query adaptive compact mode when parent container width is limited',
        ru: 'Адаптивный компактный режим по ширине родительского контейнера (@container)'
      }
    },
    hide: true
  },
  'chartBarSimple.data': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Bar items to display',
        ru: 'Элементы столбцов для отображения'
      }
    },
    hide: true
  },
  'chartBarSimple.maxItems': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Maximum number of visible bars before collapsing overflow',
        ru: 'Максимальное количество видимых столбцов до сворачивания'
      }
    },
    hide: true
  },
  'chartBarSimple.minBarWidth': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.style,
      type: 'number',
      description: {
        en: 'Minimum pixel width per bar before collapsing overflow in vertical orientation',
        ru: 'Минимальная ширина столбца в пикселях до сворачивания в вертикальной ориентации'
      }
    },
    hide: true
  },
  'chartBarSimple.orientation': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['vertical', 'horizontal'],
      description: {
        en: 'Bar layout orientation (vertical columns or horizontal bars)',
        ru: 'Ориентация столбцов (вертикальные колонки или горизонтальные полосы)'
      }
    },
    hide: true
  },
  'chartBarSimple.showPercent': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays value labels as percentages of the total sum',
        ru: 'Отображает значения как проценты от общей суммы'
      }
    },
    hide: true
  },
  'chartBarSimple.textNoData': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Custom text displayed when the chart has no data',
        ru: 'Пользовательский текст, отображаемый при отсутствии данных'
      }
    },
    hide: true
  }
}
