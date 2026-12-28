import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CalendarBoardDay properties
 *
 * Описания свойств компонента CalendarBoardDay
 */
export const wikiDescriptionsCalendarBoardDay: StorybookComponentsDescriptionItem = {
  name: 'CalendarBoardDay',
  description: {
    en: 'Single-day hourly schedule view (days = 1) inheriting CalendarBoardTimeline',
    ru: 'Почасовое расписание одного дня (days = 1), наследующее CalendarBoardTimeline'
  },
  possibilities: {
    en: [
      'dedicated single-day column layout anchored at viewDate',
      'all-day strip and automatic overlap column packing for timed events',
      'configurable startHour, endHour, and live current-time line',
      'eventClick, dayClick, and slotClick events with custom slots'
    ],
    ru: [
      'выделенная однодневная колонка для выбранной даты viewDate',
      'полоса all-day и автоматическая раскладка пересекающихся карточек',
      'настраиваемые startHour, endHour и линия текущего времени',
      'события eventClick, dayClick, slotClick и пользовательские слоты'
    ]
  },
  render: `
    <div style="height: 400px;">
      <DesignComponent
        v-bind="args"
        :view-date="args.viewDate || '2026-12-27'"
        :today="args.today || '2026-12-27'"
        :start-hour="args.startHour ?? 8"
        :end-hour="args.endHour ?? 16"
        :events="args.events || [
          { id: '1', label: 'Year-End Review', start: '2026-12-27T10:00', end: '2026-12-27T11:30' },
          { id: '2', label: 'Coffee Sync', start: '2026-12-27T10:30', end: '2026-12-27T11:15' }
        ]"
      />
    </div>
  `,
  play: `
const columns = canvasElement.querySelectorAll('.design-component__column')
await expect(columns.length).toBe(1)
  `,
  stories: [
    {
      id: 'CalendarBoardDayTestSingleColumn',
      name: {
        en: 'Test: Default single day column and timed events',
        ru: 'Тест: Одна колонка дня и события по времени'
      },
      propsName: ['viewDate', 'startHour', 'endHour', 'bordered'],
      template: `
        <div style="height: 360px;">
          <DesignComponent
            view-date="2026-12-27"
            today="2026-12-27"
            :start-hour="9"
            :end-hour="15"
            :events="[
              { id: 'd1', label: 'Morning Briefing', start: '2026-12-27T09:30', end: '2026-12-27T10:30' },
              { id: 'd2', label: 'Roadmap Draft', start: '2026-12-27T13:00', end: '2026-12-27T14:30' }
            ]"
          />
        </div>
      `,
      play: `
const columns = canvasElement.querySelectorAll('.design-component__column')
const timedItems = canvasElement.querySelectorAll('.design-component__eventItem')
await expect(columns.length).toBe(1)
await expect(timedItems.length).toBe(2)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CalendarBoardDay'} type={'calendarBoardDay'}/>
    `
  },
  ai: {
    render: `
      <div style="height: 360px;">
        <CalendarBoardDay view-date="2026-12-27" :start-hour="8" :end-hour="16" />
      </div>
    `,
    description: 'Single-day hourly schedule view inheriting CalendarBoardTimeline with days = 1.',
    hide: true
  }
}
