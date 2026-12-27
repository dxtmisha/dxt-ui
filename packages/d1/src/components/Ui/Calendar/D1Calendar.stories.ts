import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Calendar from './D1Calendar.vue'
import { CalendarWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { CalendarDateString, CalendarExpose, CalendarNavigateEvent, CalendarValue } from '@dxtmisha/constructor/Calendar'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Calendar',
  component: D1Calendar,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarWikiStorybook.getWiki(),
  args: CalendarWikiStorybook.getValues()
} satisfies Meta<typeof D1Calendar>

export default meta

type Story = StoryObj<typeof meta>

export const Calendar: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Calendar },
    setup: () => ({ args }),
    template: `
      <div style="max-width: 320px;">
      <D1Calendar
        v-bind="args"
        :view-date="args.viewDate || '2026-05-01'"
        :today="args.today || '2026-05-14'"
        locale="en-GB"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector('.d1-calendar')
    await expect(grid).toHaveAttribute('role', 'grid')
    await expect(grid?.querySelectorAll('[role="gridcell"]').length).toBeGreaterThanOrEqual(28)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CalendarRange: Story = {
  name: 'Выбор диапазона',
  render: () => ({
    components: { D1Calendar },
    setup() {
      const selectedRange: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-16'])
      return { selectedRange }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Calendar
            v-model="selectedRange"
            range
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">Range: {{ JSON.stringify(selectedRange) }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const grid = canvasElement.querySelector('.d1-calendar')
    await expect(grid).toHaveAttribute('aria-multiselectable', 'true')
    const startCell = canvasElement.querySelector('[data-value="2026-05-10"]')
    const middleCell = canvasElement.querySelector('[data-value="2026-05-13"]')
    const endCell = canvasElement.querySelector('[data-value="2026-05-16"]')
    await expect(startCell).toHaveAttribute('aria-selected', 'true')
    await expect(middleCell).toBeInTheDocument()
    await expect(endCell).toHaveAttribute('aria-selected', 'true')
  }
}
export const CalendarConstraints: Story = {
  name: 'Ограничения и параметры сетки',
  render: () => ({
    components: { D1Calendar },
    setup() {
      const blockedDates: readonly CalendarDateString[] = ['2026-05-12', '2026-05-13']
      return { blockedDates }
    },
    template: `
        
        <div style="max-width: 320px;">
          <D1Calendar
            view-date="2026-05-01"
            today="2026-05-14"
            min="2026-05-05"
            max="2026-05-25"
            :disabled-dates="blockedDates"
            fixed-weeks
            :show-outside-days="false"
            locale="en-GB"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const rows = canvasElement.querySelectorAll('.d1-calendar__week')
    await expect(rows.length).toBe(6)
    const beforeMin = canvasElement.querySelector('button[data-value="2026-05-04"]')
    const blocked = canvasElement.querySelector('button[data-value="2026-05-12"]')
    const afterMax = canvasElement.querySelector('button[data-value="2026-05-26"]')
    await expect(beforeMin).toBeDisabled()
    await expect(blocked).toBeDisabled()
    await expect(afterMax).toBeDisabled()
  }
}
export const CalendarEventSelect: Story = {
  name: 'Событие select',
  render: () => ({
    components: { D1Calendar },
    setup() {
      const picked: Ref<CalendarValue> = ref('2026-05-10')
      const lastEvent: Ref<string> = ref('none')

      const onSelect = (_event: unknown, value: CalendarValue): void => {
        lastEvent.value = JSON.stringify(value)
      }

      return { picked, lastEvent, onSelect }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Calendar
            v-model="picked"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @select="onSelect"
          />
          <div class="wiki-storybook-card">Selected: {{ lastEvent }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector<HTMLButtonElement>('button[data-value="2026-05-18"]')
    const card = canvasElement.querySelector('.wiki-storybook-card')
    if (button) {
      await userEvent.click(button)
    }
    await expect(card).toHaveTextContent('Selected: "2026-05-18"')
  }
}
export const CalendarEventHover: Story = {
  name: 'Событие hover',
  render: () => ({
    components: { D1Calendar },
    setup() {
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10'])
      const hovered: Ref<string> = ref('none')

      const onHover = (_event: unknown, date: CalendarDateString | undefined): void => {
        hovered.value = date ?? 'cleared'
      }

      return { rangeValue, hovered, onHover }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Calendar
            v-model="rangeValue"
            range
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @hover="onHover"
          />
          <div class="wiki-storybook-card">Hover: {{ hovered }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const target = canvasElement.querySelector('[role="gridcell"][data-value="2026-05-15"]')
    const card = canvasElement.querySelector('.wiki-storybook-card')
    if (target) {
      await userEvent.hover(target)
    }
    await waitFor(() => {
      expect(card).toHaveTextContent('Hover: 2026-05-15')
    })
  }
}
export const CalendarEventNavigate: Story = {
  name: 'Событие navigate',
  render: () => ({
    components: { D1Calendar },
    setup() {
      const navTarget: Ref<string> = ref('none')

      const onNavigate = (event: CalendarNavigateEvent): void => {
        navTarget.value = event.month + ' (' + event.date + ')'
      }

      return { navTarget, onNavigate }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1Calendar
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @navigate="onNavigate"
          />
          <div class="wiki-storybook-card">Navigate: {{ navTarget }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector<HTMLButtonElement>('button[data-value="2026-05-14"]')
    const card = canvasElement.querySelector('.wiki-storybook-card')
    if (button) {
      button.focus()
      await userEvent.keyboard('{PageDown}')
    }
    await waitFor(() => {
      expect(card).toHaveTextContent('2026-06')
    })
  }
}
export const CalendarExposedMethods: Story = {
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1Calendar },
    setup() {
      const calendarReference: Ref<CalendarExpose | undefined> = ref()
      const readout: Ref<string> = ref('empty')

      const pickMay20 = (): void => {
        calendarReference.value?.selectDate('2026-05-20')
        readout.value = JSON.stringify(calendarReference.value?.getValue())
      }

      const clearAll = (): void => {
        calendarReference.value?.clear()
        readout.value = String(calendarReference.value?.getValue())
      }

      return { calendarReference, readout, pickMay20, clearAll }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="pickMay20">selectDate</button>
            <button class="wiki-storybook-button" @click="clearAll">clear</button>
          </div>
          <D1Calendar ref="calendarReference" view-date="2026-05-01" today="2026-05-14" locale="en-GB"/>
          <div class="wiki-storybook-card">Value: {{ readout }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'selectDate' }))
    await expect(card).toHaveTextContent('2026-05-20')
    await userEvent.click(canvas.getByRole('button', { name: 'clear' }))
    await expect(card).toHaveTextContent('undefined')
  }
}
export const CalendarTestOptionsAndSlots: Story = {
  name: 'Тест: showWeekdays false, allowOutsideSelection, hoveredDate и disabled/readonly',
  render: () => ({
    components: { D1Calendar },
    template: `
        
        <div class="wiki-storybook-group">
          <D1Calendar
            view-date="2026-05-01"
            today="2026-05-14"
            :show-weekdays="false"
            :show-today="false"
            allow-outside-selection
            range
            :value="['2026-05-10']"
            hovered-date="2026-05-18"
            locale="en-GB"
            class="test-outside-hover"
          />
          <D1Calendar
            view-date="2026-05-01"
            today="2026-05-14"
            disabled
            readonly
            :show-days="false"
            locale="en-GB"
            class="test-disabled-nodays"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const first = canvasElement.querySelector('.test-outside-hover')
    const second = canvasElement.querySelector('.test-disabled-nodays')
    await expect(first?.querySelector('.d1-calendar__weekdays')).toBeNull()
    await expect(first?.querySelector('button[data-value="2026-04-30"]')).not.toBeDisabled()
    await expect(second?.querySelector('.d1-calendar__body')).toBeNull()
    await expect(second).toHaveAttribute('aria-disabled', 'true')
    await expect(second).toHaveAttribute('aria-readonly', 'true')
  }
}
// :story-items [!] System label / Системная метка
