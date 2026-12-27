import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of Calendar properties
 *
 * Описания свойств Calendar
 */
export const wikiCalendar: StorybookArgsToList = {
  'calendar.allowOutsideSelection': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Allows selecting visible days belonging to adjacent months',
        ru: 'Разрешает выбор видимых дней из соседних месяцев'
      }
    }
  },
  'calendar.disabledDates': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      type: 'CalendarDisabledDates',
      description: {
        en: 'List of disabled ISO dates or predicate function',
        ru: 'Список отключённых дат ISO или функция-предикат'
      }
    }
  },
  'calendar.fixedWeeks': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Always renders 6 week rows for consistent grid height',
        ru: 'Всегда отображает 6 строк недель для постоянной высоты сетки'
      }
    }
  },
  'calendar.hoveredDate': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'CalendarDateString',
      description: {
        en: 'Controlled hovered date for synchronized multi-calendar range preview',
        ru: 'Управляемая дата наведения для синхронного предпросмотра диапазона'
      }
    }
  },
  'calendar.max': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'NumberOrStringOrDate',
      description: {
        en: 'Maximum selectable date boundary',
        ru: 'Максимальная доступная для выбора дата'
      }
    }
  },
  'calendar.min': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'NumberOrStringOrDate',
      description: {
        en: 'Minimum selectable date boundary',
        ru: 'Минимальная доступная для выбора дата'
      }
    }
  },
  'calendar.range': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables inclusive date-range selection with hover preview',
        ru: 'Включает выбор диапазона дат с предпросмотром при наведении'
      }
    }
  },
  'calendar.showDays': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows or hides the month day grid body',
        ru: 'Показывает или скрывает сетку дней месяца'
      }
    }
  },
  'calendar.showOutsideDays': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows days from adjacent months inside the first and last week rows',
        ru: 'Отображает дни соседних месяцев в первой и последней строках недель'
      }
    }
  },
  'calendar.showToday': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Highlights the current date with today state and aria-current="date"',
        ru: 'Выделяет текущую дату состоянием today и aria-current="date"'
      }
    }
  },
  'calendar.showWeekdays': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows or hides the weekday header row',
        ru: 'Показывает или скрывает строку заголовков дней недели'
      }
    }
  },
  'calendar.today': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'NumberOrStringOrDate',
      description: {
        en: 'Explicit current date override for deterministic SSR rendering',
        ru: 'Явное переопределение текущей даты для детерминированного SSR'
      }
    }
  },
  'calendar.value': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: 'CalendarValue',
      description: {
        en: 'Selected date or date-range tuple',
        ru: 'Выбранная дата или пара дат диапазона'
      }
    }
  },
  'calendar.viewDate': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      type: 'NumberOrStringOrDate',
      description: {
        en: 'Date determining which month is currently displayed',
        ru: 'Дата, определяющая отображаемый месяц'
      }
    }
  }
}
