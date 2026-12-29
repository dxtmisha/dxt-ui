import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of ClockInput properties
 *
 * Описания свойств ClockInput
 */
export const wikiClockInput: StorybookArgsToList = {
  'clockInput.clockPeriodAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: 'ConstrBind<ClockPeriodProps>',
      description: {
        en: 'Attributes forwarded to the AM/PM switch',
        ru: 'Атрибуты, передаваемые в переключатель AM/PM'
      }
    }
  },
  'clockInput.clockInputAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: 'ConstrBind<ClockInputProps>',
      description: {
        en: 'Attributes forwarded to ClockInput',
        ru: 'Атрибуты, передаваемые в ClockInput'
      }
    }
  },
  'clockInput.hourFormat': {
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
  'clockInput.minuteStep': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Step of allowed minutes',
        ru: 'Шаг допустимых минут'
      }
    }
  },
  'clockInput.mode': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: ['input', 'button'],
      description: {
        en: 'Shows the units as text fields or as buttons',
        ru: 'Показывает единицы полями ввода или кнопками'
      }
    }
  },
  'clockInput.period': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: ['am', 'pm'],
      description: {
        en: 'AM or PM for the 12-hour format while the hour is empty',
        ru: 'AM или PM для 12-часового формата, пока час не задан'
      }
    }
  },
  'clockInput.showPeriod': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      defaultValue: true,
      description: {
        en: 'Shows the AM/PM switch of the 12-hour format',
        ru: 'Показывает переключатель AM/PM для 12-часового формата'
      }
    }
  },
  'clockInput.showSeconds': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Adds the seconds unit',
        ru: 'Добавляет секунды'
      }
    }
  },
  'clockInput.view': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      options: ['hour', 'minute', 'second'],
      description: {
        en: 'Edited time unit',
        ru: 'Редактируемая единица времени'
      }
    }
  }
}
