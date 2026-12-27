import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of CalendarWeekdays properties
 *
 * Описания свойств CalendarWeekdays
 */
export const wikiCalendarWeekdays: StorybookArgsToList = {
  'calendarWeekdays.firstDayOfWeek': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'GeoFirstDay',
      options: [0, 1, 5, 6],
      description: {
        en: 'Explicit first day of week override (0 = Sunday, 1 = Monday, 5 = Friday, 6 = Saturday)',
        ru: 'Явное переопределение первого дня недели (0 = воскресенье, 1 = понедельник, 5 = пятница, 6 = суббота)'
      }
    }
  },
  'calendarWeekdays.locale': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      type: 'string',
      description: {
        en: 'BCP 47 locale identifier used to format weekday labels',
        ru: 'Идентификатор локали BCP 47 для форматирования подписей дней недели'
      }
    }
  },
  'calendarWeekdays.weekdayFormat': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'Intl.DateTimeFormatOptions["weekday"]',
      options: ['narrow', 'short', 'long'],
      description: {
        en: 'Intl weekday display format',
        ru: 'Формат отображения дней недели Intl'
      }
    }
  },
  'calendarWeekdays.weekdays': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: 'readonly CalendarWeekdayItem[]',
      description: {
        en: 'Explicit list of weekday header items overriding automatic locale generation',
        ru: 'Явный список заголовков дней недели, переопределяющий автоматическую локализацию'
      }
    }
  }
}
