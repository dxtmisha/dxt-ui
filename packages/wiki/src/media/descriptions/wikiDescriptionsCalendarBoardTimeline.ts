import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CalendarBoardTimeline properties
 *
 * Описания свойств компонента CalendarBoardTimeline
 */
export const wikiDescriptionsCalendarBoardTimeline: StorybookComponentsDescriptionItem = {
  name: 'CalendarBoardTimeline',
  description: {
    en: 'Base hourly schedule timeline with all-day strip, overlapping event column packing, and configurable day count',
    ru: 'Базовая почасовая шкала расписания с полосой all-day, раскладкой пересекающихся событий и настраиваемым числом дней'
  },
  possibilities: {
    en: [
      'configurable number of day columns via days (1, 3, 5, 7)',
      'automatic all-day strip and sweep-line overlap layout for timed cards',
      'customizable hour range via startHour and endHour with live now indicator',
      'eventClick, dayClick, and slotClick events plus dayHeader, event, and timeLabel slots'
    ],
    ru: [
      'настраиваемое число колонок дней через days (1, 3, 5, 7)',
      'автоматическая полоса all-day и раскладка пересекающихся карточек по времени',
      'диапазон часов через startHour и endHour с линией текущего времени',
      'события eventClick, dayClick, slotClick и слоты dayHeader, event, timeLabel'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { CalendarBoardEventClickPayload, CalendarBoardEventInput } from \'@dxtmisha/constructor/CalendarBoardTimeline\''
  ],
  render: `
    <div style="height: 420px;">
      <DesignComponent
        v-bind="args"
        :view-date="args.viewDate || '2026-12-27'"
        :today="args.today || '2026-12-27'"
        :start-hour="args.startHour ?? 8"
        :end-hour="args.endHour ?? 16"
        :days="args.days ?? 3"
        :events="args.events || [
          { id: '1', title: 'Offsite Retreat', start: '2026-12-27', allDay: true },
          { id: '2', title: 'Architecture Sync', start: '2026-12-27T09:00', end: '2026-12-27T10:30' },
          { id: '3', title: 'Design Review', start: '2026-12-27T09:30', end: '2026-12-27T11:00' }
        ]"
      />
    </div>
  `,
  play: `
const rootElement = canvasElement.querySelector('.design-component')
const columns = canvasElement.querySelectorAll('.design-component__column')
await expect(rootElement).toBeInTheDocument()
await expect(columns.length).toBeGreaterThanOrEqual(1)
  `,
  stories: [
    {
      id: 'CalendarBoardTimelineTestLayoutAndEvents',
      name: {
        en: 'Test: Day columns, hour range, overlap layout and click events',
        ru: 'Тест: Колонки дней, диапазон часов, пересечения и клики'
      },
      propsName: ['days', 'startHour', 'endHour', 'bordered', 'disabled', 'readonly'],
      setup: `
      const lastEventLabel: Ref<string> = ref('none')
      const sampleEvents: CalendarBoardEventInput[] = [
        { id: 'all-1', title: 'Release Freeze', start: '2026-12-27', allDay: true },
        { id: 'timed-1', title: 'Core Standup', start: '2026-12-27T09:00', end: '2026-12-27T10:00' },
        { id: 'timed-2', title: 'QA Triage', start: '2026-12-27T09:30', end: '2026-12-27T10:30' }
      ]

      const onEventClick = (payload: CalendarBoardEventClickPayload): void => {
        lastEventLabel.value = payload.event.title
      }

      return { lastEventLabel, sampleEvents, onEventClick }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div style="height: 360px;">
            <DesignComponent
              view-date="2026-12-27"
              today="2026-12-27"
              :days="3"
              :start-hour="8"
              :end-hour="13"
              :events="sampleEvents"
              @event-click="onEventClick"
            />
          </div>
          <div class="wiki-storybook-card">Clicked: {{ lastEventLabel }}</div>
        </div>
      `,
      play: `
const columns = canvasElement.querySelectorAll('.design-component__column')
const hours = canvasElement.querySelectorAll('.design-component__gutterHour')
const timedItems = canvasElement.querySelectorAll('.design-component__eventItem')
const card = canvasElement.querySelector('.wiki-storybook-card')

await expect(columns.length).toBe(3)
await expect(hours.length).toBe(5)
await expect(timedItems.length).toBe(2)

const firstButton = timedItems[0]?.querySelector('button')
if (firstButton) {
  await userEvent.click(firstButton)
}
await expect(card).toHaveTextContent('Clicked: Core Standup')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CalendarBoardTimeline'} type={'calendarBoardTimeline'}/>
    `
  },
  ai: {
    render: `
      <div style="height: 360px;">
        <CalendarBoardTimeline view-date="2026-12-27" :days="3" :start-hour="8" :end-hour="16" />
      </div>
    `,
    description: 'Base hourly schedule timeline supporting configurable day counts, all-day strips, and overlapping timed cards.',
    hide: true
  }
}
