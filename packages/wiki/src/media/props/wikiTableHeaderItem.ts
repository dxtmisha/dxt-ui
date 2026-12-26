import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiTableHeaderItem object contains properties for the TableHeaderItem component
 *
 * Объект wikiTableHeaderItem содержит свойства для компонента TableHeaderItem
 */
export const wikiTableHeaderItem: StorybookArgsToList = {
  'tableHeaderItem.isFoot': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Whether the cell belongs to a table footer row',
        ru: 'Принадлежит ли ячейка строке подвала таблицы'
      }
    },
    hide: true
  },
  'tableHeaderItem.scope': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Header scope',
        ru: 'Область видимости заголовка'
      }
    },
    hide: true
  }
}
