import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarSelect from './D1CalendarSelect.vue'
import { CalendarSelectWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { CalendarValue } from '@dxtmisha/constructor/Calendar'
import type { CalendarSelectExpose, CalendarSelectViewEvent, CalendarSelectViewMode } from '@dxtmisha/constructor/CalendarSelect'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarSelect',
  component: D1CalendarSelect,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarSelectWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarSelectWikiStorybook.getWiki(),
  args: CalendarSelectWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarSelect>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarSelect: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarSelect },
    setup: () => ({ args }),
    template: `
      <div style="max-width: 320px;">
      <D1CalendarSelect
        v-bind="args"
        :view-date="args.viewDate || '2026-05-01'"
        :today="args.today || '2026-05-14'"
        locale="en-GB"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-calendarSelect')
    const header = canvasElement.querySelector('.d1-calendarSelect__header')
    await expect(root).toBeInTheDocument()
    await expect(header).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CalendarSelectViewModes: Story = {
  name: 'Режимы отображения (days, months, years)',
  render: () => ({
    components: { D1CalendarSelect },
    setup() {
      const viewMode: Ref<CalendarSelectViewMode> = ref('days')
      return { viewMode }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="viewMode = 'days'">days</button>
            <button class="wiki-storybook-button" @click="viewMode = 'months'">months</button>
            <button class="wiki-storybook-button" @click="viewMode = 'years'">years</button>
          </div>
          <D1CalendarSelect
            v-model:view-mode="viewMode"
            view-date="2026-05-01"
            today="2026-05-14"
            :min-year="2020"
            :max-year="2030"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">Mode: {{ viewMode }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'years' }))
    await expect(card).toHaveTextContent('Mode: years')
    await userEvent.click(canvas.getByRole('button', { name: 'months' }))
    await expect(card).toHaveTextContent('Mode: months')
    await userEvent.click(canvas.getByRole('button', { name: 'days' }))
    await expect(card).toHaveTextContent('Mode: days')
  }
}
export const CalendarSelectEventViewChange: Story = {
  name: 'Событие viewChange',
  render: () => ({
    components: { D1CalendarSelect },
    setup() {
      const lastView: Ref<string> = ref('none')

      const onViewChange = (event: CalendarSelectViewEvent): void => {
        lastView.value = event.viewMode + ' ' + event.year + '-' + event.month
      }

      return { lastView, onViewChange }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1CalendarSelect
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @view-change="onViewChange"
          />
          <div class="wiki-storybook-card">Last view: {{ lastView }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const buttons = canvasElement.querySelectorAll<HTMLButtonElement>('.d1-calendarSelect__controls button')
    const card = canvasElement.querySelector('.wiki-storybook-card')
    if (buttons[1]) {
      await userEvent.click(buttons[1])
    }
    await waitFor(() => {
      expect(card).toHaveTextContent('2026-6')
    })
  }
}
export const CalendarSelectExposedMethods: Story = {
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1CalendarSelect },
    setup() {
      const selectReference: Ref<CalendarSelectExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const nextMonth = (): void => {
        selectReference.value?.nextMonth()
        readout.value = String(selectReference.value?.getViewDate())
      }

      const prevMonth = (): void => {
        selectReference.value?.previousMonth()
        readout.value = String(selectReference.value?.getViewDate())
      }

      const goToday = (): void => {
        selectReference.value?.goToToday()
        readout.value = String(selectReference.value?.getViewDate())
      }

      return { selectReference, readout, nextMonth, prevMonth, goToday }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="prevMonth">prev</button>
            <button class="wiki-storybook-button" @click="nextMonth">next</button>
            <button class="wiki-storybook-button" @click="goToday">today</button>
          </div>
          <D1CalendarSelect ref="selectReference" view-date="2026-05-01" today="2026-05-14" locale="en-GB"/>
          <div class="wiki-storybook-card">ViewDate: {{ readout }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'next' }))
    await expect(card).toHaveTextContent('2026-06-01')
    await userEvent.click(canvas.getByRole('button', { name: 'prev' }))
    await expect(card).toHaveTextContent('2026-05-01')
  }
}
export const CalendarSelectTestStatesAndBounds: Story = {
  name: 'Тест: Режим диапазона, границы min/max и disabled/readonly',
  render: () => ({
    components: { D1CalendarSelect },
    setup() {
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-16'])
      return { rangeValue }
    },
    template: `
        
        <div class="wiki-storybook-group">
          <D1CalendarSelect
            v-model="rangeValue"
            range
            view-date="2026-05-01"
            today="2026-05-14"
            min="2026-05-01"
            max="2026-05-31"
            fixed-weeks
            locale="en-GB"
            class="test-bounded-select"
            style="width: 280px;"
          />
          <D1CalendarSelect
            view-date="2026-05-01"
            today="2026-05-14"
            disabled
            readonly
            :show-today="false"
            :show-weekdays="false"
            :show-outside-days="false"
            allow-outside-selection
            locale="en-GB"
            class="test-disabled-select"
            style="width: 280px;"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const bounded = canvasElement.querySelector('.test-bounded-select')
    const disabled = canvasElement.querySelector('.test-disabled-select')
    const navButtons = bounded?.querySelectorAll<HTMLButtonElement>('.d1-calendarSelect__controls button')
    await expect(navButtons?.[0]).toBeDisabled()
    await expect(navButtons?.[1]).toBeDisabled()
    await expect(disabled).toHaveClass('d1-calendarSelect--disabled')
    await expect(disabled).toHaveClass('d1-calendarSelect--readonly')
  }
}
// :story-items [!] System label / Системная метка
