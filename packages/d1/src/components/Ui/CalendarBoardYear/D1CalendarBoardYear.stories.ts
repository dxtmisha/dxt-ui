import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarBoardYear from './D1CalendarBoardYear.vue'
import { CalendarBoardYearWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { CalendarBoardEventInput, CalendarBoardYearMonthClickPayload } from '@dxtmisha/constructor/CalendarBoardYear'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarBoardYear',
  component: D1CalendarBoardYear,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarBoardYearWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarBoardYearWikiStorybook.getWiki(),
  args: CalendarBoardYearWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarBoardYear>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarBoardYear: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoardYear },
    setup: () => ({ args }),
    template: `
      <D1CalendarBoardYear
      v-bind="args"
      :view-date="args.viewDate || '2026-12-27'"
      :today="args.today || '2026-12-27'"
      :events="args.events || [
        { id: 'y1', title: 'Kickoff', start: '2026-01-12' },
        { id: 'y2', title: 'Offsite', start: '2026-02-17', end: '2026-02-20' },
        { id: 'y3', title: 'Release', start: '2026-12-25' },
        { id: 'y4', title: 'Review', start: '2026-12-27' }
      ]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const months = canvasElement.querySelectorAll('.d1-calendarBoardYear__month')
    const dots = canvasElement.querySelectorAll('.d1-calendarBoardYear__dot')
    await expect(months.length).toBe(12)
    await expect(dots.length).toBeGreaterThanOrEqual(4)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CalendarBoardYearTestMonthClickAndDots: Story = {
  name: 'Тест: 12 месяцев, ограничение maxDots и событие monthClick',
  render: () => ({
    components: { D1CalendarBoardYear },
    setup() {
      const clickedMonth: Ref<string> = ref('none')
      const yearEvents: CalendarBoardEventInput[] = [
        { id: 'a1', title: 'E1', start: '2026-03-10' },
        { id: 'a2', title: 'E2', start: '2026-03-10' },
        { id: 'a3', title: 'E3', start: '2026-03-10' },
        { id: 'a4', title: 'E4', start: '2026-03-10' }
      ]

      const onMonthClick = (payload: CalendarBoardYearMonthClickPayload): void => {
        clickedMonth.value = payload.viewDate
      }

      return { clickedMonth, yearEvents, onMonthClick }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1CalendarBoardYear
            view-date="2026-03-10"
            today="2026-03-10"
            :max-dots="2"
            :events="yearEvents"
            @month-click="onMonthClick"
          />
          <div class="wiki-storybook-card">Clicked month: {{ clickedMonth }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const months = canvasElement.querySelectorAll('.d1-calendarBoardYear__month')
    const dots = canvasElement.querySelectorAll('.d1-calendarBoardYear__dot')
    const firstTitle = canvasElement.querySelector('.d1-calendarBoardYear__monthTitle')
    const card = canvasElement.querySelector('.wiki-storybook-card')

    await expect(months.length).toBe(12)
    await expect(dots.length).toBe(2)

    if (firstTitle) {
      await userEvent.click(firstTitle)
    }
    await expect(card).toHaveTextContent('Clicked month: 2026-01-01')
  }
}
// :story-items [!] System label / Системная метка
