import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarBoard from './D1CalendarBoard.vue'
import { CalendarBoardWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { CalendarBoardEventInput, CalendarBoardExpose, CalendarBoardView } from '@dxtmisha/constructor/CalendarBoard'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarBoard',
  component: D1CalendarBoard,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarBoardWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarBoardWikiStorybook.getWiki(),
  args: CalendarBoardWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarBoard>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarBoard: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoard },
    setup: () => ({ args }),
    template: `
      <D1CalendarBoard
      v-bind="args"
      :view="args.view || 'month'"
      :view-date="args.viewDate || '2026-12-27'"
      :today="args.today || '2026-12-27'"
      :start-hour="args.startHour ?? 8"
      :end-hour="args.endHour ?? 18"
      :events="args.events || [
        { id: 'b1', label: 'Frontend Summit', start: '2026-12-08', end: '2026-12-10', allDay: true },
        { id: 'b2', label: 'Weekly Planning', start: '2026-12-21T09:30', end: '2026-12-21T11:00' },
        { id: 'b3', label: 'Release Window', start: '2026-12-24T13:00', end: '2026-12-24T15:00' },
        { id: 'b4', label: 'Year-End Review', start: '2026-12-27T10:00', end: '2026-12-27T11:30' }
      ]"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector('.d1-calendarBoard')
    const toolbar = canvasElement.querySelector('.d1-calendarBoard__toolbar')
    const body = canvasElement.querySelector('.d1-calendarBoard__body')
    await expect(rootElement).toBeInTheDocument()
    await expect(toolbar).toBeInTheDocument()
    await expect(body).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CalendarBoardToolbarSlots: Story = {
  name: 'Слоты тулбара',
  render: () => ({
    components: { D1CalendarBoard },
    template: `
        
        <D1CalendarBoard
          view="month"
          view-date="2026-12-27"
          today="2026-12-27"
          :events="[
            { id: 's1', label: 'Team Sync', start: '2026-12-27T10:00', end: '2026-12-27T11:00' }
          ]"
        >
          <template #toolbarCenter>
            <div class="wiki-storybook-card test-custom-center">Custom Center Slot</div>
          </template>
          <template #toolbarEnd>
            <button class="wiki-storybook-button test-custom-end">+ Add event</button>
          </template>
        </D1CalendarBoard>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.test-custom-center')).toBeInTheDocument()
    await expect(canvasElement.querySelector('.test-custom-end')).toBeInTheDocument()
  }
}
export const CalendarBoardTestNavigationAndExpose: Story = {
  name: 'Тест: Переключение видов, методы навигации expose и фильтрация видов',
  render: () => ({
    components: { D1CalendarBoard },
    setup() {
      const boardReference: Ref<CalendarBoardExpose | undefined> = ref()
      const currentView: Ref<CalendarBoardView> = ref('month')
      const currentDate: Ref<string> = ref('2026-12-27')
      const sampleEvents: CalendarBoardEventInput[] = [
        { id: 'n1', label: 'Daily Standup', start: '2026-12-27T09:00', end: '2026-12-27T09:30' }
      ]

      const goNext = (): void => {
        boardReference.value?.next()
      }

      const switchToDay = (): void => {
        boardReference.value?.setView('day')
      }

      return { boardReference, currentView, currentDate, sampleEvents, goNext, switchToDay }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="goNext">Next Period</button>
            <button class="wiki-storybook-button" @click="switchToDay">Switch Day</button>
            <div class="wiki-storybook-card">View: {{ currentView }} | Date: {{ currentDate }}</div>
          </div>
          <D1CalendarBoard
            ref="boardReference"
            v-model:view="currentView"
            v-model:view-date="currentDate"
            today="2026-12-27"
            :start-hour="8"
            :end-hour="14"
            :events="sampleEvents"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')

    await userEvent.click(canvas.getByRole('button', { name: 'Next Period' }))
    await expect(card).toHaveTextContent('Date: 2027-01-01')

    await userEvent.click(canvas.getByRole('button', { name: 'Switch Day' }))
    await expect(card).toHaveTextContent('View: day')
  }
}
// :story-items [!] System label / Системная метка
