import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of CalendarSelect properties
 *
 * Описания свойств CalendarSelect
 */
export const wikiCalendarSelect: StorybookArgsToList = {
  'calendarSelect.buttonAttrs': {
    type: StorybookControl.object,
    options: {
      category: StorybookCategory.attributes,
      type: 'ConstrBind<ButtonPropsBasic>',
      description: {
        en: 'Shared attributes forwarded to header navigation and period grid buttons',
        ru: 'Общие атрибуты для кнопок навигации и сетки выбора периода'
      }
    }
  },
  'calendarSelect.defaultViewMode': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: 'CalendarSelectViewMode',
      options: ['days', 'months', 'years'],
      description: {
        en: 'Initial uncontrolled view mode (days, months, years)',
        ru: 'Начальный неуправляемый режим отображения (дни, месяцы, годы)'
      }
    }
  },
  'calendarSelect.iconChevron': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: 'IconValue',
      description: {
        en: 'Icon for the month/year view switcher button',
        ru: 'Иконка кнопки переключения режима месяца и года'
      }
    }
  },
  'calendarSelect.iconNext': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: 'IconValue',
      description: {
        en: 'Icon for the next month navigation button',
        ru: 'Иконка кнопки следующего месяца'
      }
    }
  },
  'calendarSelect.iconPrevious': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      type: 'IconValue',
      description: {
        en: 'Icon for the previous month navigation button',
        ru: 'Иконка кнопки предыдущего месяца'
      }
    }
  },
  'calendarSelect.maxYear': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Explicit maximum selectable year in the year grid',
        ru: 'Явный максимальный год в сетке выбора года'
      }
    }
  },
  'calendarSelect.minYear': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Explicit minimum selectable year in the year grid',
        ru: 'Явный минимальный год в сетке выбора года'
      }
    }
  },
  'calendarSelect.viewMode': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.value,
      type: 'CalendarSelectViewMode',
      options: ['days', 'months', 'years'],
      description: {
        en: 'Controlled active view mode (days, months, years)',
        ru: 'Управляемый активный режим отображения (дни, месяцы, годы)'
      }
    }
  }
}
