import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiTag object contains descriptions of all properties for the Tag component
 *
 * Объект wikiTag содержит описание всех свойств для компонента Tag
 */
export const wikiTag: StorybookArgsToList = {
  'tag.dot': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      type: ['boolean'],
      description: {
        en: 'Displays a decorative circular status dot before the label',
        ru: 'Отображает декоративную точку-индикатор перед текстом метки'
      }
    }
  },
  'tag.closable': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Shows a dismiss button that emits the close event',
        ru: 'Показывает кнопку закрытия, испускающую событие close'
      }
    }
  },
  'tag.iconClose': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: ['string', 'object'],
      description: {
        en: 'Icon used inside the close button',
        ru: 'Иконка кнопки закрытия метки'
      }
    },
    hide: true
  },
  'tag.tag': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.technical,
      type: ['string'],
      description: {
        en: 'HTML tag name used for the root element',
        ru: 'Имя HTML-тега для корневого элемента'
      }
    }
  },
  'tag.hide': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      type: ['boolean'],
      description: {
        en: 'Visually hides the tag and marks it aria-hidden',
        ru: 'Скрывает метку и устанавливает aria-hidden'
      }
    }
  }
}
