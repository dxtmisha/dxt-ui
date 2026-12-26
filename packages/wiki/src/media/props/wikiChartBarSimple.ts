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
        en: 'Minimum pixel width per bar before collapsing overflow',
        ru: 'Минимальная ширина столбца в пикселях до сворачивания'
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
  }
}
