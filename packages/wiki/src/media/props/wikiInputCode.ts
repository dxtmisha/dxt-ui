import { wikiInputCodeItem } from './wikiInputCodeItem'

import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiInputCode object contains descriptions of all properties for the InputCode component
 *
 * Объект wikiInputCode содержит описание всех свойств для компонента InputCode
 */
export const wikiInputCode: StorybookArgsToList = {
  'inputCode.hide': wikiInputCodeItem['inputCodeItem.hide'],
  'inputCode.length': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.value,
      type: 'number',
      description: {
        en: 'Code length (number of input characters)',
        ru: 'Длина кода (количество вводимых символов)'
      }
    },
    isDemo: true,
    hide: true,
    demo: 4
  },
  'inputCode.match': wikiInputCodeItem['inputCodeItem.match']
}
