import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiNavigationPanel object contains descriptions of properties for the NavigationPanel component
 *
 * Объект wikiNavigationPanel содержит описание свойств для компонента NavigationPanel
 */
export const wikiNavigationPanel: StorybookArgsToList = {
  'navigationPanel.listBottom': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Menu list at the bottom of the navigation panel',
        ru: 'Список меню в нижней части панели навигации'
      }
    },
    hide: true
  },
  'navigationPanel.listBottomCompact': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Bottom menu list used in compact mode (falls back to listBottom)',
        ru: 'Нижний список меню для компактного режима (иначе используется listBottom)'
      }
    },
    hide: true
  },
  'navigationPanel.listTop': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Menu list at the top of the navigation panel',
        ru: 'Список меню в верхней части панели навигации'
      }
    },
    hide: true
  },
  'navigationPanel.listTopCompact': {
    type: StorybookControl.array,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Top menu list used in compact mode (falls back to listTop)',
        ru: 'Верхний список меню для компактного режима (иначе используется listTop)'
      }
    },
    hide: true
  },
  'navigationPanel.menu': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.status,
      type: 'string',
      description: {
        en: 'Name of the open additional menu whose content is provided by a matching slot',
        ru: 'Название открытого дополнительного меню, содержимое которого берётся из одноимённого слота'
      }
    },
    hide: true
  }
}
