import { wikiList } from './wikiList'

import {
  type StorybookArgsToItem,
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiMenu object contains descriptions of all properties for the Menu component
 *
 * Объект wikiMenu содержит описание всех свойств для компонента Menu
 */
export const wikiMenu: StorybookArgsToList = {
  'menu.ajax': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'URL or function to load menu items asynchronously. Function may return a promise.',
        ru: 'URL или функция для асинхронной загрузки пунктов меню. Функция может возвращать промис.'
      }
    },
    hide: true
  },
  'menu.cache': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables caching of loaded menu data to reduce network requests.',
        ru: 'Включает кэширование загруженных данных меню для уменьшения сетевых запросов.'
      }
    },
    hide: true
  },
  'menu.itemAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes applied to each menu item.',
        ru: 'Дополнительные атрибуты, применяемые к каждому пункту меню.'
      }
    },
    hide: true
  },
  'menu.list': wikiList['list.list'] as StorybookArgsToItem,
  'menu.listAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes applied to the menu list container.',
        ru: 'Дополнительные атрибуты, применяемые к контейнеру списка меню.'
      }
    },
    hide: true
  },
  'menu.liteThreshold': wikiList['list.liteThreshold'] as StorybookArgsToItem,
  'menu.request': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Custom request handler configuration for fetching menu data.',
        ru: 'Пользовательская конфигурация обработчика запросов для получения данных меню.'
      }
    },
    hide: true
  },
  'menu.selected': {
    ...(wikiList['list.selected'] as StorybookArgsToItem),
    isDemo: false,
    hide: true
  },
  'menu.selectionStyle': wikiList['list.selectionStyle'] as StorybookArgsToItem
}
