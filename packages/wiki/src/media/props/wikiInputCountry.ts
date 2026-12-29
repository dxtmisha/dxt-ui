import { wikiSelect } from './wikiSelect'
import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiInputCountry object contains descriptions of component-specific properties for InputCountry
 *
 * Объект wikiInputCountry содержит описание специфичных свойств компонента InputCountry
 */
export const wikiInputCountry: StorybookArgsToList = {
  'inputCountry.editValue': {
    ...wikiSelect['select.editValue'],
    demoOptions: {
      value: 'VN'
    }
  },
  'inputCountry.list': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'List of country codes (ISO 3166-1 alpha-2) for filtering available countries.',
        ru: 'Список кодов стран (ISO 3166-1 alpha-2) для фильтрации доступных стран.'
      }
    },
    hide: true
  },
  'inputCountry.iconShow': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Whether to show the selected country flag icon inside the field and chips.',
        ru: 'Показывать ли иконку флага выбранной страны внутри поля и чипов.'
      }
    }
  }
}
