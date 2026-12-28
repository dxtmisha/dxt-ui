import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarBoardDay from './D1CalendarBoardDay.vue'
import { CalendarBoardDayWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { expect } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarBoardDay',
  component: D1CalendarBoardDay,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarBoardDayWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarBoardDayWikiStorybook.getWiki(),
  args: CalendarBoardDayWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarBoardDay>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarBoardDay: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoardDay },
    setup: () => ({ args }),
    template: `
      <div style="height: 400px;">
      <D1CalendarBoardDay
        v-bind="args"
        :view-date="args.viewDate || '2026-12-27'"
        :today="args.today || '2026-12-27'"
        :start-hour="args.startHour ?? 8"
        :end-hour="args.endHour ?? 16"
        :events="args.events || [
          { id: '1', title: 'Year-End Review', start: '2026-12-27T10:00', end: '2026-12-27T11:30' },
          { id: '2', title: 'Coffee Sync', start: '2026-12-27T10:30', end: '2026-12-27T11:15' }
        ]"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const columns = canvasElement.querySelectorAll('.d1-calendarBoardDay__column')
    await expect(columns.length).toBe(1)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CalendarBoardDayTestSingleColumn: Story = {
  name: 'Тест: Одна колонка дня и события по времени',
  render: () => ({
    components: { D1CalendarBoardDay },
    template: `
        
        <div style="height: 360px;">
          <D1CalendarBoardDay
            view-date="2026-12-27"
            today="2026-12-27"
            :start-hour="9"
            :end-hour="15"
            :events="[
              { id: 'd1', title: 'Morning Briefing', start: '2026-12-27T09:30', end: '2026-12-27T10:30' },
              { id: 'd2', title: 'Roadmap Draft', start: '2026-12-27T13:00', end: '2026-12-27T14:30' }
            ]"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const columns = canvasElement.querySelectorAll('.d1-calendarBoardDay__column')
    const timedItems = canvasElement.querySelectorAll('.d1-calendarBoardDay__eventItem')
    await expect(columns.length).toBe(1)
    await expect(timedItems.length).toBe(2)
  }
}
// :story-items [!] System label / Системная метка
