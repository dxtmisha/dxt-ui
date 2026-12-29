import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiFormattedDate object contains descriptions of all properties for the FormattedDate component
 *
 * Объект wikiFormattedDate содержит описание всех свойств для компонента FormattedDate
 */
export const wikiFormattedDate: StorybookArgsToList = {
  'formattedDate.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['Date', 'number', 'string'],
      description: {
        en: 'Date to format',
        ru: 'Дата для форматирования'
      }
    },
    hide: true
  },
  'formattedDate.type': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Parts of the date to show',
        ru: 'Какие части даты показывать'
      }
    },
    hide: true
  },
  'formattedDate.relative': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Show as relative time',
        ru: 'Показывать относительное время'
      }
    },
    hide: true
  },
  'formattedDate.relativeLimit': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: ['number'],
      description: {
        en: 'Days within which the time is relative',
        ru: 'Дней, в пределах которых время относительное'
      }
    },
    hide: true
  },
  'formattedDate.hour24': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Use the 24-hour clock',
        ru: '24-часовой формат'
      }
    },
    hide: true
  }
}
