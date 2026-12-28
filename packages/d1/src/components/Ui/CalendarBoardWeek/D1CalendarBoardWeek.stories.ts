import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarBoardWeek from './D1CalendarBoardWeek.vue'
import { CalendarBoardWeekWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarBoardWeek',
  component: D1CalendarBoardWeek,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarBoardWeekWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarBoardWeekWikiStorybook.getWiki(),
  args: CalendarBoardWeekWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarBoardWeek>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarBoardWeek: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoardWeek },
    setup: () => ({ args }),
    template: `
      <div style="height: 400px;">
      <D1CalendarBoardWeek
        v-bind="args"
        :view-date="args.viewDate || '2026-12-27'"
        :today="args.today || '2026-12-27'"
        :start-hour="args.startHour ?? 8"
        :end-hour="args.endHour ?? 16"
        :events="args.events || [
          { id: 'w1', label: 'Winter Offsite', start: '2026-12-21', end: '2026-12-22', allDay: true },
          { id: 'w2', label: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00' },
          { id: 'w3', label: 'Release Window', start: '2026-12-24T13:00', end: '2026-12-24T15:00' }
        ]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const columns = canvasElement.querySelectorAll('.d1-calendarBoardWeek__column')
    await expect(columns.length).toBe(7)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CalendarBoardWeekTestSevenColumns: Story = {
  name: 'Тест: Семь колонок недели, выходные и полоса all-day',
  render: () => ({
    components: { D1CalendarBoardWeek },
    template: `
        
        <div style="height: 360px;">
          <D1CalendarBoardWeek
            view-date="2026-12-27"
            today="2026-12-27"
            :first-day-of-week="1"
            :start-hour="8"
            :end-hour="14"
            :events="[
              { id: 'span-1', label: 'Sprint Week', start: '2026-12-21', end: '2026-12-23', allDay: true },
              { id: 'meet-1', label: 'Core Sync', start: '2026-12-23T10:00', end: '2026-12-23T11:00' }
            ]"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const columns = canvasElement.querySelectorAll('.d1-calendarBoardWeek__column')
    const allDayItems = canvasElement.querySelectorAll('.d1-calendarBoardWeek__allDayItem')
    await expect(columns.length).toBe(7)
    await expect(allDayItems.length).toBe(1)
  }
}
// :story-items [!] System label / Системная метка
