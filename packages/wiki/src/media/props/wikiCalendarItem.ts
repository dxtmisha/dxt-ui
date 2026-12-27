import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of CalendarItem properties
 *
 * Описания свойств CalendarItem
 */
export const wikiCalendarItem: StorybookArgsToList = {
  'calendarItem.ariaLabel': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'Full localized date label for assistive technologies',
        ru: 'Полная локализованная подпись даты для вспомогательных технологий'
      }
    }
  },
  'calendarItem.edgeEnd': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Rounds the trailing edge of a range connector at row or month boundaries',
        ru: 'Скругляет завершающий край соединителя диапазона на границе строки или месяца'
      }
    }
  },
  'calendarItem.edgeStart': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Rounds the leading edge of a range connector at row or month boundaries',
        ru: 'Скругляет начальный край соединителя диапазона на границе строки или месяца'
      }
    }
  },
  'calendarItem.focused': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Marks the cell as the currently focused roving grid item',
        ru: 'Отмечает ячейку как текущий элемент с фокусом в сетке календаря'
      }
    }
  },
  'calendarItem.hidden': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Visually hides the cell and marks it aria-hidden while preserving grid layout',
        ru: 'Скрывает ячейку и добавляет aria-hidden, сохраняя сетку календаря'
      }
    }
  },
  'calendarItem.hoverEnd': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Marks the day as the end of the active hover preview range',
        ru: 'Отмечает день как конец активного диапазона предпросмотра при наведении'
      }
    }
  },
  'calendarItem.hoverStart': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Marks the day as the start of the active hover preview range',
        ru: 'Отмечает день как начало активного диапазона предпросмотра при наведении'
      }
    }
  },
  'calendarItem.inHoverRange': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Marks the day as lying within the hover preview range',
        ru: 'Отмечает день как находящийся внутри диапазона предпросмотра при наведении'
      }
    }
  },
  'calendarItem.inRange': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Marks the day as lying within the selected date range',
        ru: 'Отмечает день как находящийся внутри выбранного диапазона дат'
      }
    }
  },
  'calendarItem.item': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: 'CalendarDayView',
      description: {
        en: 'Optional full day view metadata object forwarded to custom slots',
        ru: 'Необязательный полный объект метаданных дня для пользовательских слотов'
      }
    }
  },
  'calendarItem.label': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.information,
      type: 'string | number',
      description: {
        en: 'Visible day label rendered inside the button',
        ru: 'Отображаемая подпись дня внутри кнопки'
      }
    }
  },
  'calendarItem.outside': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Marks the day as belonging to an adjacent month',
        ru: 'Отмечает день как принадлежащий соседнему месяцу'
      }
    }
  },
  'calendarItem.rangeEnd': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Marks the day as the end boundary of the selected range',
        ru: 'Отмечает день как конечную границу выбранного диапазона'
      }
    }
  },
  'calendarItem.rangeStart': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Marks the day as the start boundary of the selected range',
        ru: 'Отмечает день как начальную границу выбранного диапазона'
      }
    }
  },
  'calendarItem.tabindex': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Roving keyboard tabindex applied to the inner day button',
        ru: 'Значение roving tabindex для внутренней кнопки дня'
      }
    }
  },
  'calendarItem.today': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Highlights the day as today and sets aria-current="date"',
        ru: 'Выделяет день как сегодняшний и задаёт aria-current="date"'
      }
    }
  },
  'calendarItem.value': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'CalendarDateString',
      description: {
        en: 'Canonical ISO date string in YYYY-MM-DD format',
        ru: 'Каноническая строка даты ISO в формате YYYY-MM-DD'
      }
    }
  }
}
