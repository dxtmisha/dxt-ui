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
  'calendarMultiple.desktopBreakpoint': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      type: 'number',
      description: {
        en: 'Container width threshold in pixels separating desktop and mobile layouts',
        ru: 'Порог ширины контейнера в пикселях между desktop и mobile раскладками'
      }
    }
  },
  'calendarMultiple.layout': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: "'auto' | 'desktop' | 'mobile'",
      options: ['auto', 'desktop', 'mobile'],
      description: {
        en: 'Responsive layout mode (auto observes container width)',
        ru: 'Режим адаптивной раскладки (auto отслеживает ширину контейнера)'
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
      type: "'desktop' | 'mobile'",
      options: ['desktop', 'mobile'],
      description: {
        en: 'Deterministic layout used during SSR when layout is auto',
        ru: 'Детерминированная раскладка для SSR при layout = auto'
      }
    }
  }
}
