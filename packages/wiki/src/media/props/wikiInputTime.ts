import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of InputTime properties
 *
 * Описания свойств InputTime
 */
export const wikiInputTime: StorybookArgsToList = {
  'inputTime.allowInput': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Allows switching to keyboard input',
        ru: 'Разрешает переключение в режим ввода с клавиатуры'
      }
    }
  },
  'inputTime.autoConfirm': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Confirms as soon as the last unit is picked on the dial',
        ru: 'Подтверждает после выбора последней единицы на циферблате'
      }
    }
  },
  'inputTime.closeOnConfirm': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Closes the popup window automatically after confirmation',
        ru: 'Автоматически закрывает всплывающее окно после подтверждения'
      }
    }
  },
  'inputTime.hourFormat': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: ['auto', '12', '24'],
      description: {
        en: 'Hour format, auto takes it from the locale',
        ru: 'Формат часов, auto берёт его из локали'
      }
    }
  },
  'inputTime.iconClock': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: 'IconValue',
      description: {
        en: 'Clock icon',
        ru: 'Иконка часов'
      }
    }
  },
  'inputTime.minuteStep': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Step of selectable minutes',
        ru: 'Шаг доступных минут'
      }
    }
  },
  'inputTime.showSeconds': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Adds the seconds unit',
        ru: 'Добавляет секунды'
      }
    }
  }
}
