import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarBoardTimeline from './D1CalendarBoardTimeline.vue'
import { CalendarBoardTimelineWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { CalendarBoardEventClickPayload, CalendarBoardEventInput } from '@dxtmisha/constructor/CalendarBoardTimeline'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarBoardTimeline',
  component: D1CalendarBoardTimeline,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarBoardTimelineWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarBoardTimelineWikiStorybook.getWiki(),
  args: CalendarBoardTimelineWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarBoardTimeline>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarBoardTimeline: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoardTimeline },
    setup: () => ({ args }),
    template: `
      <div style="height: 420px;">
      <D1CalendarBoardTimeline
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
    `
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector('.d1-calendarBoardTimeline')
    const columns = canvasElement.querySelectorAll('.d1-calendarBoardTimeline__column')
    await expect(rootElement).toBeInTheDocument()
    await expect(columns.length).toBeGreaterThanOrEqual(1)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CalendarBoardTimelineTestLayoutAndEvents: Story = {
  name: 'Тест: Колонки дней, диапазон часов, пересечения и клики',
  render: () => ({
    components: { D1CalendarBoardTimeline },
    setup() {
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
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div style="height: 360px;">
            <D1CalendarBoardTimeline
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
      
    `
  }),
  play: async ({ canvasElement }) => {
    const columns = canvasElement.querySelectorAll('.d1-calendarBoardTimeline__column')
    const hours = canvasElement.querySelectorAll('.d1-calendarBoardTimeline__gutterHour')
    const timedItems = canvasElement.querySelectorAll('.d1-calendarBoardTimeline__eventItem')
    const card = canvasElement.querySelector('.wiki-storybook-card')

    await expect(columns.length).toBe(3)
    await expect(hours.length).toBe(5)
    await expect(timedItems.length).toBe(2)

    const firstButton = timedItems[0]?.querySelector('button')
    if (firstButton) {
      await userEvent.click(firstButton)
    }
    await expect(card).toHaveTextContent('Clicked: Core Standup')
  }
}
// :story-items [!] System label / Системная метка
