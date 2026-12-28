import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of CalendarEvent properties
 *
 * Описания свойств CalendarEvent
 */
export const wikiCalendarEvent: StorybookArgsToList = {
  'calendarEvent.allDay': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Renders the event as a filled full-day or multi-day banner without a leading dot',
        ru: 'Отображает событие в виде заполненной полосы на весь день или несколько дней без точки'
      }
    }
  },
  'calendarEvent.card': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Renders the event as a vertical timeline card with title stacked above time',
        ru: 'Отображает событие в виде карточки таймлайна с заголовком над временем'
      }
    }
  },
  'calendarEvent.continuedEnd': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Flattens the trailing inline edge when a multi-day event continues into the next row',
        ru: 'Убирает скругление с конечного края при переносе многодневного события на следующую строку'
      }
    }
  },
  'calendarEvent.continuedStart': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Flattens the leading inline edge when a multi-day event continues from the previous row',
        ru: 'Убирает скругление с начального края при продолжении многодневного события с предыдущей строки'
      }
    }
  },
  'calendarEvent.time': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Formatted event time label (for example, 09:30 or 09:30 – 10:30)',
        ru: 'Отформатированная подпись времени события (например, 09:30 или 09:30 – 10:30)'
      }
    }
  }
}
