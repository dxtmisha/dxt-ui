import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of TimePicker properties
 *
 * Описания свойств TimePicker
 */
export const wikiTimePicker: StorybookArgsToList = {
  'timePicker.allowInput': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Allows switching to keyboard input',
        ru: 'Разрешает переключение в режим ввода с клавиатуры'
      }
    }
  },
  'timePicker.autoConfirm': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Confirms as soon as the last unit is picked on the dial',
        ru: 'Подтверждает после выбора последней единицы на циферблате'
      }
    }
  },
  'timePicker.buttonAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: 'ConstrBind<ButtonPropsBasic>',
      description: {
        en: 'Attributes forwarded to the header toggle button',
        ru: 'Атрибуты кнопки переключения режима в заголовке'
      }
    }
  },
  'timePicker.clockInputAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: 'ConstrBind<ClockInputProps>',
      description: {
        en: 'Attributes forwarded to the time row (ClockInput)',
        ru: 'Атрибуты, передаваемые в строку времени (ClockInput)'
      }
    }
  },
  'timePicker.hourFormat': {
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
  'timePicker.iconClock': {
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
  'timePicker.iconEdit': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: 'IconValue',
      description: {
        en: 'Icon for switching to keyboard input',
        ru: 'Иконка переключения в режим ввода'
      }
    }
  },
  'timePicker.inputMode': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Activates keyboard input instead of the clock dial',
        ru: 'Включает ввод с клавиатуры вместо циферблата'
      }
    }
  },
  'timePicker.minuteStep': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Step of selectable minutes',
        ru: 'Шаг доступных минут'
      }
    }
  },
  'timePicker.showActions': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows or hides the confirmation actions footer',
        ru: 'Показывает или скрывает нижнюю панель действий'
      }
    }
  },
  'timePicker.showHeader': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows or hides the header',
        ru: 'Показывает или скрывает заголовок'
      }
    }
  },
  'timePicker.showSeconds': {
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
