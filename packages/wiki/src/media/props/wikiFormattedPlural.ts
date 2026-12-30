import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiFormattedPlural object contains descriptions of all properties for the FormattedPlural component
 *
 * Объект wikiFormattedPlural содержит описание всех свойств для компонента FormattedPlural
 */
export const wikiFormattedPlural: StorybookArgsToList = {
  'formattedPlural.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Count',
        ru: 'Количество'
      },
      value: '5'
    },
    hide: true
  },
  'formattedPlural.words': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Word forms separated by |',
        ru: 'Формы слова через |'
      },
      value: 'file|files'
    },
    hide: true
  }
}
