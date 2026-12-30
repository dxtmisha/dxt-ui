import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiFormattedGeo object contains descriptions of all properties for the FormattedGeo component
 *
 * Объект wikiFormattedGeo содержит описание всех свойств для компонента FormattedGeo
 */
export const wikiFormattedGeo: StorybookArgsToList = {
  'formattedGeo.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Country, language or currency code, or a full locale',
        ru: 'Код страны, языка или валюты либо полная локаль'
      },
      value: 'VN'
    },
    hide: true
  },
  'formattedGeo.type': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      options: ['country', 'language', 'currency'],
      description: {
        en: 'Which name to show',
        ru: 'Какое название показывать'
      },
      value: 'country'
    },
    hide: true
  },
  'formattedGeo.valueInvalid': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Text shown instead of a code that has no name',
        ru: 'Текст вместо кода, для которого нет названия'
      },
      value: '--'
    },
    hide: true
  }
}
