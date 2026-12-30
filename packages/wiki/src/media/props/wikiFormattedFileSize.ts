import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiFormattedFileSize object contains descriptions of all properties for the FormattedFileSize component
 *
 * Объект wikiFormattedFileSize содержит описание всех свойств для компонента FormattedFileSize
 */
export const wikiFormattedFileSize: StorybookArgsToList = {
  'formattedFileSize.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['number', 'string'],
      description: {
        en: 'File size',
        ru: 'Размер файла'
      },
      value: '1536'
    },
    hide: true
  },
  'formattedFileSize.unit': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      options: ['byte', 'kilobyte', 'megabyte', 'gigabyte', 'terabyte', 'petabyte'],
      description: {
        en: 'Unit of the value',
        ru: 'Единица значения'
      },
      value: 'byte'
    },
    hide: true
  }
}
