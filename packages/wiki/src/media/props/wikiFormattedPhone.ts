import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiFormattedPhone object contains descriptions of all properties for the FormattedPhone component
 *
 * Объект wikiFormattedPhone содержит описание всех свойств для компонента FormattedPhone
 */
export const wikiFormattedPhone: StorybookArgsToList = {
  'formattedPhone.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Phone number with the country code',
        ru: 'Номер телефона с кодом страны'
      },
      value: '84912345678'
    },
    hide: true
  }
}
