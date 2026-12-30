import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiFormattedList object contains descriptions of all properties for the FormattedList component
 *
 * Объект wikiFormattedList содержит описание всех свойств для компонента FormattedList
 */
export const wikiFormattedList: StorybookArgsToList = {
  'formattedList.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['array'],
      description: {
        en: 'Items of the list',
        ru: 'Элементы перечня'
      }
    },
    hide: true
  },
  'formattedList.type': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      options: ['conjunction', 'disjunction', 'unit'],
      description: {
        en: 'How the items are related',
        ru: 'Как связаны элементы'
      },
      value: 'conjunction'
    },
    hide: true
  },
  'formattedList.format': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      options: ['long', 'short', 'narrow'],
      description: {
        en: 'Length of the conjunctions',
        ru: 'Длина союзов'
      },
      value: 'long'
    },
    hide: true
  }
}
