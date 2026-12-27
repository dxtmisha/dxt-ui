import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of InputDate properties
 *
 * Описания свойств InputDate
 */
export const wikiInputDate: StorybookArgsToList = {
  'inputDate.closeOnConfirm': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Closes the popup window automatically after confirmation',
        ru: 'Автоматически закрывает всплывающее окно после подтверждения'
      }
    }
  }
}
