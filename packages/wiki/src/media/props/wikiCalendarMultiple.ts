import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * Descriptions of CalendarMultiple properties
 *
 * Описания свойств CalendarMultiple
 */
export const wikiCalendarMultiple: StorybookArgsToList = {
  'calendarMultiple.columns': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Number of side-by-side months shown in desktop layout',
        ru: 'Количество месяцев рядом в десктопной раскладке'
      }
    }
  },
  'calendarMultiple.mobileWindowSize': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Number of months rendered simultaneously in mobile vertical scroll window',
        ru: 'Количество месяцев в окне мобильной вертикальной прокрутки'
      }
    }
  },
  'calendarMultiple.ssrLayout': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: '\'desktop\' | \'mobile\'',
      options: ['desktop', 'mobile'],
      description: {
        en: 'Deterministic layout used during SSR before CSS adaptive/container evaluation',
        ru: 'Детерминированная раскладка для SSR до вычисления CSS adaptive/container'
      }
    }
  }
}
