import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiSnippet object contains descriptions of all properties for the Snippet component
 *
 * Объект wikiSnippet содержит описание всех свойств для компонента Snippet
 */
export const wikiSnippet: StorybookArgsToList = {
  'snippet.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Text that is displayed and copied to the clipboard',
        ru: 'Текст, который отображается и копируется в буфер обмена'
      },
      value: 'npm install @dxtmisha/constructor'
    },
    hide: true
  },
  'snippet.code': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Displays the value as preformatted code',
        ru: 'Показывает значение как блок кода'
      }
    },
    hide: true
  },
  'snippet.iconCopy': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Icon of the copy button',
        ru: 'Иконка кнопки копирования'
      }
    },
    hide: true
  },
  'snippet.iconCopied': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Icon of the copy button after copying',
        ru: 'Иконка кнопки копирования после копирования'
      }
    },
    hide: true
  }
}
