import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiSidebar object contains descriptions of the own properties of the Sidebar component
 *
 * Объект wikiSidebar содержит описание собственных свойств компонента Sidebar
 */
export const wikiSidebar: StorybookArgsToList = {
  'sidebar.side': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: 'string',
      options: ['left', 'right'],
      description: {
        en: 'Edge of the screen the panel comes from',
        ru: 'Край экрана, из-за которого появляется панель'
      }
    }
  }
}
