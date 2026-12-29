import { wikiSelect } from './wikiSelect'
import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiInputLanguage object contains descriptions of component-specific properties for InputLanguage
 *
 * Объект wikiInputLanguage содержит описание специфичных свойств компонента InputLanguage
 */
export const wikiInputLanguage: StorybookArgsToList = {
  'inputLanguage.editValue': {
    ...wikiSelect['select.editValue'],
    demoOptions: {
      value: 'vi'
    }
  },
  'inputLanguage.list': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'List of language or country codes (ISO 639-1 / ISO 3166-1 alpha-2) for filtering available languages.',
        ru: 'Список кодов языков или стран (ISO 639-1 / ISO 3166-1 alpha-2) для фильтрации доступных языков.'
      }
    },
    hide: true
  },
  'inputLanguage.iconShow': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Whether to show the selected language flag icon inside the field and chips.',
        ru: 'Показывать ли иконку флага выбранного языка внутри поля и чипов.'
      }
    }
  }
}
