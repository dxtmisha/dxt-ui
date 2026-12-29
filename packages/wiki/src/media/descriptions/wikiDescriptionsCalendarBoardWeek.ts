import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CalendarBoardWeek properties
 *
 * Описания свойств компонента CalendarBoardWeek
 */
export const wikiDescriptionsCalendarBoardWeek: StorybookComponentsDescriptionItem = {
  name: 'CalendarBoardWeek',
  description: {
    en: '7-day weekly hourly schedule view (days = 7) inheriting CalendarBoardTimeline',
    ru: '7-дневное почасовое расписание недели (days = 7), наследующее CalendarBoardTimeline'
  },
  possibilities: {
    en: [
      '7-column weekly grid aligned to firstDayOfWeek',
      'multi-day all-day banner strip across week columns',
      'automatic overlap packing for concurrent timed events',
      'eventClick, dayClick, and slotClick events with custom slots'
    ],
    ru: [
      '7-колоночная недельная сетка с выравниванием по firstDayOfWeek',
      'верхняя полоса многодневных событий на несколько дней недели',
      'автоматическая раскладка пересекающихся событий по времени',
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
          { id: 'w1', title: 'Winter Offsite', start: '2026-12-21', end: '2026-12-22', allDay: true },
          { id: 'w2', title: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00' },
          { id: 'w3', title: 'Release Window', start: '2026-12-24T13:00', end: '2026-12-24T15:00' }
        ]"
      />
    </div>
  `,
  play: `
const columns = canvasElement.querySelectorAll('.design-component__column')
await expect(columns.length).toBe(7)
  `,
  stories: [
    {
      id: 'CalendarBoardWeekTestSevenColumns',
      name: {
        en: 'Test: Seven week columns, weekends and all-day strip',
        ru: 'Тест: Семь колонок недели, выходные и полоса all-day'
      },
      propsName: ['viewDate', 'firstDayOfWeek', 'highlightWeekends', 'startHour', 'endHour'],
      template: `
        <div style="height: 360px;">
          <DesignComponent
            view-date="2026-12-27"
            today="2026-12-27"
            :first-day-of-week="1"
            :start-hour="8"
            :end-hour="14"
            :events="[
              { id: 'span-1', title: 'Sprint Week', start: '2026-12-21', end: '2026-12-23', allDay: true },
              { id: 'meet-1', title: 'Core Sync', start: '2026-12-23T10:00', end: '2026-12-23T11:00' }
            ]"
          />
        </div>
      `,
      play: `
const columns = canvasElement.querySelectorAll('.design-component__column')
const allDayItems = canvasElement.querySelectorAll('.design-component__allDayItem')
await expect(columns.length).toBe(7)
await expect(allDayItems.length).toBe(1)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CalendarBoardWeek'} type={'calendarBoardWeek'}/>
    `
  },
  ai: {
    render: `
      <div style="height: 360px;">
        <CalendarBoardWeek view-date="2026-12-27" :start-hour="8" :end-hour="16" />
      </div>
    `,
    description: '7-day weekly hourly schedule view inheriting CalendarBoardTimeline with days = 7.',
    hide: true
  }
}
