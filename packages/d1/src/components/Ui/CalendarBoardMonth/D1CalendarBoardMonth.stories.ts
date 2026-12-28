import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarBoardMonth from './D1CalendarBoardMonth.vue'
import { CalendarBoardMonthWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { CalendarBoardEventClickPayload, CalendarBoardEventInput } from '@dxtmisha/constructor/CalendarBoardMonth'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarBoardMonth',
  component: D1CalendarBoardMonth,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarBoardMonthWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarBoardMonthWikiStorybook.getWiki(),
  args: CalendarBoardMonthWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarBoardMonth>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarBoardMonth: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoardMonth },
    setup: () => ({ args }),
    template: `
      <D1CalendarBoardMonth
      v-bind="args"
      :view-date="args.viewDate || '2026-12-27'"
      :today="args.today || '2026-12-27'"
      :events="args.events || [
        { id: 'm1', title: 'Frontend Summit', start: '2026-12-08', end: '2026-12-10', allDay: true },
        { id: 'm2', title: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00' },
        { id: 'm3', title: 'Holiday Check-in', start: '2026-12-25T09:00' },
        { id: 'm4', title: 'Family Brunch', start: '2026-12-25T11:00' },
        { id: 'm5', title: 'Gift Exchange', start: '2026-12-25T15:00' },
        { id: 'm6', title: 'Evening Concert', start: '2026-12-25T19:00' }
      ]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector('.d1-calendarBoardMonth__grid')
    const weeks = canvasElement.querySelectorAll('.d1-calendarBoardMonth__week')
    await expect(grid).toBeInTheDocument()
    await expect(weeks.length).toBeGreaterThanOrEqual(4)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CalendarBoardMonthTestOverflowAndClicks: Story = {
  name: 'Тест: Переполнение «+N ещё», fixedWeeks и eventClick',
  render: () => ({
    components: { D1CalendarBoardMonth },
    setup() {
      const lastClicked: Ref<string> = ref('none')
      const monthEvents: CalendarBoardEventInput[] = [
        { id: 'e1', title: 'Sprint Kickoff', start: '2026-12-14', end: '2026-12-16', allDay: true },
        { id: 'e2', title: 'Event 1', start: '2026-12-25T09:00' },
        { id: 'e3', title: 'Event 2', start: '2026-12-25T10:00' },
        { id: 'e4', title: 'Event 3', start: '2026-12-25T11:00' },
        { id: 'e5', title: 'Event 4', start: '2026-12-25T12:00' }
      ]

      const onEventClick = (payload: CalendarBoardEventClickPayload): void => {
        lastClicked.value = payload.event.title
      }

      return { lastClicked, monthEvents, onEventClick }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1CalendarBoardMonth
            view-date="2026-12-27"
            today="2026-12-27"
            fixed-weeks
            :max-visible-events="2"
            :events="monthEvents"
            @event-click="onEventClick"
          />
          <div class="wiki-storybook-card">Clicked: {{ lastClicked }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const weeks = canvasElement.querySelectorAll('.d1-calendarBoardMonth__week')
    const moreButtons = canvasElement.querySelectorAll('.d1-calendarBoardMonth__moreButton')
    const firstEventButton = canvasElement.querySelector('.d1-calendarBoardMonth__laneItem button')
    const card = canvasElement.querySelector('.wiki-storybook-card')

    await expect(weeks.length).toBe(6)
    await expect(moreButtons.length).toBeGreaterThanOrEqual(1)

    if (firstEventButton) {
      await userEvent.click(firstEventButton)
    }
    await expect(card).toHaveTextContent('Clicked: Sprint Kickoff')
  }
}
// :story-items [!] System label / Системная метка
