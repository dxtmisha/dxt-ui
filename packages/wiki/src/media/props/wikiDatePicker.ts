import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of DatePicker properties
 *
 * Описания свойств DatePicker
 */
export const wikiDatePicker: StorybookArgsToList = {
  'datePicker.allowInput': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Allows switching from calendar view to manual ISO date input mode',
        ru: 'Разрешает переключение в режим ручного ввода даты ISO'
      }
    }
  },
  'datePicker.autoConfirm': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Automatically confirms and commits when selection completes',
        ru: 'Автоматически подтверждает выбор при завершении'
      }
    }
  },
  'datePicker.endInputAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: 'ConstrBind<InputPropsBasic>',
      description: {
        en: 'Attributes forwarded to the end date input in range mode',
        ru: 'Атрибуты для поля конечной даты в режиме диапазона'
      }
    }
  },
  'datePicker.iconCalendar': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: 'IconValue',
      description: {
        en: 'Icon for toggling back into calendar mode',
        ru: 'Иконка возврата в режим календаря'
      }
    }
  },
  'datePicker.iconEdit': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: 'IconValue',
      description: {
        en: 'Icon for toggling into manual input mode',
        ru: 'Иконка переключения в режим ручного ввода'
      }
    }
  },
  'datePicker.inputAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: 'ConstrBind<InputPropsBasic>',
      description: {
        en: 'Attributes forwarded to the single manual date input',
        ru: 'Атрибуты для одиночного поля ручного ввода даты'
      }
    }
  },
  'datePicker.inputMode': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Activates manual text input mode instead of calendar grid',
        ru: 'Включает режим ручного ввода вместо календарной сетки'
      }
    }
  },
  'datePicker.rangeSeparator': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Separator text rendered between formatted start and end dates',
        ru: 'Разделитель между начальной и конечной датами'
      }
    }
  },
  'datePicker.showActions': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows or hides the confirmation actions footer',
        ru: 'Показывает или скрывает нижнюю панель действий'
      }
    }
  },
  'datePicker.showHeader': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows or hides the summary header',
        ru: 'Показывает или скрывает заголовок со сводкой выбора'
      }
    }
  },
  'datePicker.startInputAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: 'ConstrBind<InputPropsBasic>',
      description: {
        en: 'Attributes forwarded to the start date input in range mode',
        ru: 'Атрибуты для поля начальной даты в режиме диапазона'
      }
    }
  }
}
