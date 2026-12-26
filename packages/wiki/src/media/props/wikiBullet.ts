import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiBullet object contains properties for the Bullet component
 *
 * Объект wikiBullet содержит свойства для компонента Bullet
 */
export const wikiBullet: StorybookArgsToList = {
  'bullet.list': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: 'array',
      description: {
        en: 'List of bullet items',
        ru: 'Список элементов маркированного списка'
      },
      value: [
        'First item',
        'Second item',
        'Third item'
      ]
    },
    hide: true
  },
  'bullet.sanitizeHtml': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.technical,
      description: {
        en: 'Enables XSS sanitization for raw html markup',
        ru: 'Включает XSS-санитизацию для сырой HTML-разметки'
      }
    },
    hide: true
  }
}
