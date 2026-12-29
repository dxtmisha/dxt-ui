import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiRating object contains descriptions of all properties for the Rating component
 *
 * Объект wikiRating содержит описание всех свойств для компонента Rating
 */
export const wikiRating: StorybookArgsToList = {
  'rating.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Rating value',
        ru: 'Значение рейтинга'
      }
    },
    hide: true
  },
  'rating.max': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: ['number'],
      description: {
        en: 'Number of stars',
        ru: 'Количество звёзд'
      }
    },
    hide: true
  },
  'rating.count': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'Number of reviews',
        ru: 'Количество отзывов'
      }
    },
    hide: true
  },
  'rating.valueHide': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Hides the numeric value',
        ru: 'Скрывает числовое значение'
      }
    },
    hide: true
  }
}
