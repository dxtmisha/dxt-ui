import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Shared descriptions of CalendarBoard family properties
 *
 * Общие описания свойств семейства CalendarBoard
 */
export const wikiCalendarBoard: StorybookArgsToList = {
  'calendarBoard.bordered': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Displays outer and inner grid borders',
        ru: 'Отображает внешние и внутренние границы сетки'
      }
    }
  },
  'calendarBoard.calendarBoardDayAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes forwarded to the embedded CalendarBoardDay view',
        ru: 'Дополнительные атрибуты для встроенного вида CalendarBoardDay'
      }
    }
  },
  'calendarBoard.calendarBoardMonthAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes forwarded to the embedded CalendarBoardMonth view',
        ru: 'Дополнительные атрибуты для встроенного вида CalendarBoardMonth'
      }
    }
  },
  'calendarBoard.calendarBoardViewsAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes forwarded to the embedded CalendarBoardViews switcher',
        ru: 'Дополнительные атрибуты для встроенного переключателя CalendarBoardViews'
      }
    }
  },
  'calendarBoard.calendarBoardWeekAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes forwarded to the embedded CalendarBoardWeek view',
        ru: 'Дополнительные атрибуты для встроенного вида CalendarBoardWeek'
      }
    }
  },
  'calendarBoard.calendarBoardYearAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes forwarded to the embedded CalendarBoardYear view',
        ru: 'Дополнительные атрибуты для встроенного вида CalendarBoardYear'
      }
    }
  },
  'calendarBoard.days': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Number of day columns displayed in the timeline (1 for Day, 7 for Week)',
        ru: 'Число колонок дней в расписании (1 для дня, 7 для недели)'
      }
    }
  },
  'calendarBoard.endHour': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Exclusive end hour of the hourly timeline (1..24)',
        ru: 'Конечный час почасовой шкалы (1..24, не включительно)'
      }
    }
  },
  'calendarBoard.eventAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes forwarded to each rendered CalendarEvent item',
        ru: 'Дополнительные атрибуты, передаваемые каждому элементу CalendarEvent'
      }
    }
  },
  'calendarBoard.events': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.value,
      type: 'CalendarBoardEventInput[]',
      description: {
        en: 'List of calendar events and markers rendered across views',
        ru: 'Список событий и меток, отображаемых в календаре'
      }
    }
  },
  'calendarBoard.hideSingle': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Hides the view switcher automatically when 1 or fewer views remain visible',
        ru: 'Автоматически скрывает переключатель, если доступен 1 или 0 режимов'
      }
    }
  },
  'calendarBoard.highlightWeekends': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Highlights Saturday and Sunday columns',
        ru: 'Подсвечивает колонки выходных дней (суббота и воскресенье)'
      }
    }
  },
  'calendarBoard.iconNext': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Icon for the next-period navigation button',
        ru: 'Иконка кнопки перехода к следующему периоду'
      }
    }
  },
  'calendarBoard.iconPrevious': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Icon for the previous-period navigation button',
        ru: 'Иконка кнопки перехода к предыдущему периоду'
      }
    }
  },
  'calendarBoard.iconToday': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Icon for the jump-to-today navigation button',
        ru: 'Иконка кнопки перехода к сегодняшней дате'
      }
    }
  },
  'calendarBoard.maxDots': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Maximum number of event indicator dots displayed per day cell in Year view',
        ru: 'Максимальное число точек-индикаторов событий на один день в годовом виде'
      }
    }
  },
  'calendarBoard.maxVisibleEvents': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Maximum visible event lanes per week row before collapsing into "+N more"',
        ru: 'Максимум видимых дорожек событий на неделю до сворачивания в «+N ещё»'
      }
    }
  },
  'calendarBoard.moreButtonAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes forwarded to "+N more" overflow trigger buttons',
        ru: 'Дополнительные атрибуты для кнопок «+N ещё»'
      }
    }
  },
  'calendarBoard.navigationButtonAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes forwarded to toolbar navigation buttons',
        ru: 'Дополнительные атрибуты для кнопок навигации в тулбаре'
      }
    }
  },
  'calendarBoard.segmentControlAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      description: {
        en: 'Additional attributes forwarded to the embedded SegmentControl component',
        ru: 'Дополнительные атрибуты для встроенного компонента SegmentControl'
      }
    }
  },
  'calendarBoard.showDay': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows or hides the Day view mode option',
        ru: 'Показывает или скрывает режим «День»'
      }
    }
  },
  'calendarBoard.showMonth': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows or hides the Month view mode option',
        ru: 'Показывает или скрывает режим «Месяц»'
      }
    }
  },
  'calendarBoard.showNowIndicator': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Displays the live current-time horizontal indicator line on today column',
        ru: 'Отображает горизонтальную линию текущего времени в колонке сегодняшнего дня'
      }
    }
  },
  'calendarBoard.showWeek': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows or hides the Week view mode option',
        ru: 'Показывает или скрывает режим «Неделя»'
      }
    }
  },
  'calendarBoard.showYear': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows or hides the Year view mode option',
        ru: 'Показывает или скрывает режим «Год»'
      }
    }
  },
  'calendarBoard.startHour': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'First visible hour of the hourly timeline (0..23)',
        ru: 'Первый отображаемый час почасовой шкалы (0..23)'
      }
    }
  },
  'calendarBoard.textAllDay': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Localized label for the all-day timeline strip',
        ru: 'Локализованная подпись полосы событий на весь день'
      }
    }
  },
  'calendarBoard.textDay': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Localized label for the Day view option',
        ru: 'Локализованная подпись режима «День»'
      }
    }
  },
  'calendarBoard.textMonth': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Localized label for the Month view option',
        ru: 'Локализованная подпись режима «Месяц»'
      }
    }
  },
  'calendarBoard.textMoreEvents': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Localized template for the "+N more" overflow trigger',
        ru: 'Локализованный шаблон кнопки «+N ещё»'
      }
    }
  },
  'calendarBoard.textNoEvents': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Localized empty-state text when no events exist on a day',
        ru: 'Локализованный текст при отсутствии событий на день'
      }
    }
  },
  'calendarBoard.textWeek': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Localized label for the Week view option',
        ru: 'Локализованная подпись режима «Неделя»'
      }
    }
  },
  'calendarBoard.textYear': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.text,
      description: {
        en: 'Localized label for the Year view option',
        ru: 'Локализованная подпись режима «Год»'
      }
    }
  },
  'calendarBoard.view': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.value,
      options: ['day', 'week', 'month', 'year'],
      description: {
        en: 'Active calendar view mode (day, week, month, or year)',
        ru: 'Активный режим отображения календаря (day, week, month или year)'
      }
    }
  },
  'calendarBoard.views': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.option,
      type: 'CalendarBoardView[]',
      description: {
        en: 'Ordered list of enabled view modes',
        ru: 'Упорядоченный список доступных режимов отображения'
      }
    }
  }
}
