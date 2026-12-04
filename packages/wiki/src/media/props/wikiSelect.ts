import { wikiForm } from './wikiForm'
import { wikiStyle } from './wikiStyle'

import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiSelect object contains properties for the Select component
 *
 * Объект wikiSelect содержит свойства для компонента Select
 */
export const wikiSelect: StorybookArgsToList = {
  'select.arrow': {
    ...wikiForm.arrow,
    hide: true
  },
  'select.editValue': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.form,
      description: {
        en: 'Allows editing the selected value directly inside the input when not in multiple mode',
        ru: 'Позволяет редактировать выбранное значение прямо в input при одиночном выборе'
      }
    },
    isDemo: true,
    hide: true,
    demoOptions: {
      value: 'home'
    }
  },
  'select.inputSearchAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: ['object', 'function'],
      description: {
        en: 'Additional bindings or attributes for the search input inside the dropdown',
        ru: 'Дополнительные привязки или атрибуты для поля поиска внутри выпадающего меню'
      }
    },
    hide: true
  },
  'select.option': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: ['array', 'object', 'function'],
      description: {
        en: 'List of options to display in the dropdown - accepts array, object, or function returning options',
        ru: 'Список опций для отображения в выпадающем списке - принимает массив, объект или функцию, возвращающую опции'
      },
      value: [
        { label: 'Home', value: 'home', icon: 'home' },
        { label: 'Dashboard', value: 'dashboard', icon: 'dashboard' },
        { label: 'Profile', value: 'profile', icon: 'person' },
        { label: 'Settings', value: 'settings', icon: 'settings' },
        { label: 'Notifications', value: 'notifications', icon: 'notifications' },
        { label: 'Messages', value: 'messages', icon: 'message' },
        { label: 'Calendar', value: 'calendar', icon: 'calendar_today' },
        { label: 'Tasks', value: 'tasks', icon: 'task' },
        { label: 'Projects', value: 'projects', icon: 'work' },
        { label: 'Team', value: 'team', icon: 'group' },
        { label: 'Documents', value: 'documents', icon: 'description' }
      ]
    },
    hide: true
  },
  'select.selectionStyle': {
    ...wikiStyle.selectionStyle,
    demoOptions: {
      value: 'home'
    }
  }
}
