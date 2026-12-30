import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiFormattedPercent object contains descriptions of all properties for the FormattedPercent component
 *
 * Объект wikiFormattedPercent содержит описание всех свойств для компонента FormattedPercent
 */
export const wikiFormattedPercent: StorybookArgsToList = {
  'formattedPercent.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Percentage',
        ru: 'Проценты'
      },
      value: '25'
    },
    hide: true
  },
  'formattedPercent.ratio': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'The value is a fraction',
        ru: 'Значение задано долей'
      }
    },
    hide: true
  },
  'formattedPercent.fractionDigits': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: ['number'],
      description: {
        en: 'Maximum digits after the point',
        ru: 'Наибольшее число знаков после запятой'
      }
    },
    hide: true
  }
}
