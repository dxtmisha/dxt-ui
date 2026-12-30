import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiFormattedName object contains descriptions of all properties for the FormattedName component
 *
 * Объект wikiFormattedName содержит описание всех свойств для компонента FormattedName
 */
export const wikiFormattedName: StorybookArgsToList = {
  'formattedName.last': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Last name',
        ru: 'Фамилия'
      },
      value: 'Doe'
    },
    hide: true
  },
  'formattedName.first': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'First name',
        ru: 'Имя'
      },
      value: 'John'
    },
    hide: true
  },
  'formattedName.surname': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: ['string'],
      description: {
        en: 'Middle name or patronymic',
        ru: 'Отчество'
      }
    },
    hide: true
  },
  'formattedName.short': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.value,
      type: ['boolean'],
      description: {
        en: 'Shorten the names to initials',
        ru: 'Сократить до инициалов'
      }
    },
    hide: true
  }
}
