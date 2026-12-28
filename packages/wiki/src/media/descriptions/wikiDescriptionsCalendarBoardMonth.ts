import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CalendarBoardMonth properties
 *
 * Описания свойств компонента CalendarBoardMonth
 */
export const wikiDescriptionsCalendarBoardMonth: StorybookComponentsDescriptionItem = {
  name: 'CalendarBoardMonth',
  description: {
    en: 'Full-size monthly calendar grid with multi-day spanning event tracks and "+N more" overflow popover',
    ru: 'Полноразмерная месячная сетка календаря с многодневными полосами событий и попапом переполнения «+N ещё»'
  },
  possibilities: {
    en: [
      '7-column month grid reusing CalendarWeekdays and CalendarGrid',
      'greedy multi-day spanning lanes with continuation edges',
      'automatic "+N more" overflow button and Window popover controlled by maxVisibleEvents',
      'dayHeader, event, dayExtra, and morePopover slots with eventClick, dayClick, and moreClick events'
    ],
    ru: [
      '7-колоночная сетка месяца на базе CalendarWeekdays и CalendarGrid',
      'упаковка многодневных событий в сквозные дорожки со стыками переноса',
      'автоматическая кнопка «+N ещё» и попап Window по лимиту maxVisibleEvents',
      'слоты dayHeader, event, dayExtra, morePopover и события eventClick, dayClick, moreClick'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { CalendarBoardEventClickPayload, CalendarBoardEventInput } from \'@dxtmisha/constructor/CalendarBoardMonth\''
  ],
  render: `
    <DesignComponent
      v-bind="args"
      :view-date="args.viewDate || '2026-12-27'"
      :today="args.today || '2026-12-27'"
      :events="args.events || [
        { id: 'm1', label: 'Frontend Summit', start: '2026-12-08', end: '2026-12-10', allDay: true },
        { id: 'm2', label: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00' },
        { id: 'm3', label: 'Holiday Check-in', start: '2026-12-25T09:00' },
        { id: 'm4', label: 'Family Brunch', start: '2026-12-25T11:00' },
        { id: 'm5', label: 'Gift Exchange', start: '2026-12-25T15:00' },
        { id: 'm6', label: 'Evening Concert', start: '2026-12-25T19:00' }
      ]"
    />
  `,
  play: `
const grid = canvasElement.querySelector('.design-component__grid')
const weeks = canvasElement.querySelectorAll('.design-component__week')
await expect(grid).toBeInTheDocument()
await expect(weeks.length).toBeGreaterThanOrEqual(4)
  `,
  stories: [
    {
      id: 'CalendarBoardMonthTestOverflowAndClicks',
      name: {
        en: 'Test: Overflow "+N more", fixedWeeks, and eventClick',
        ru: 'Тест: Переполнение «+N ещё», fixedWeeks и eventClick'
      },
      propsName: ['fixedWeeks', 'maxVisibleEvents', 'showOutsideDays', 'highlightWeekends'],
      setup: `
      const lastClicked: Ref<string> = ref('none')
      const monthEvents: CalendarBoardEventInput[] = [
        { id: 'e1', label: 'Sprint Kickoff', start: '2026-12-14', end: '2026-12-16', allDay: true },
        { id: 'e2', label: 'Event 1', start: '2026-12-25T09:00' },
        { id: 'e3', label: 'Event 2', start: '2026-12-25T10:00' },
        { id: 'e4', label: 'Event 3', start: '2026-12-25T11:00' },
        { id: 'e5', label: 'Event 4', start: '2026-12-25T12:00' }
      ]

      const onEventClick = (payload: CalendarBoardEventClickPayload): void => {
        lastClicked.value = payload.event.label
      }

      return { lastClicked, monthEvents, onEventClick }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            view-date="2026-12-27"
            today="2026-12-27"
            fixed-weeks
            :max-visible-events="2"
            :events="monthEvents"
            @event-click="onEventClick"
          />
          <div class="wiki-storybook-card">Clicked: {{ lastClicked }}</div>
        </div>
      `,
      play: `
const weeks = canvasElement.querySelectorAll('.design-component__week')
const moreButtons = canvasElement.querySelectorAll('.design-component__moreButton')
const firstEventButton = canvasElement.querySelector('.design-component__laneItem button')
const card = canvasElement.querySelector('.wiki-storybook-card')

await expect(weeks.length).toBe(6)
await expect(moreButtons.length).toBeGreaterThanOrEqual(1)

if (firstEventButton) {
  await userEvent.click(firstEventButton)
}
await expect(card).toHaveTextContent('Clicked: Sprint Kickoff')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CalendarBoardMonth'} type={'calendarBoardMonth'}/>
    `
  },
  ai: {
    render: `
      <CalendarBoardMonth view-date="2026-12-27" />
    `,
    description: 'Full-size monthly event calendar grid with multi-day spanning tracks and "+N more" overflow popover.',
    hide: true
  }
}
