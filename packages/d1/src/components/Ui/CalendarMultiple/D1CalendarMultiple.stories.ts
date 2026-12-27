import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarMultiple from './D1CalendarMultiple.vue'
import { CalendarMultipleWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { CalendarValue } from '@dxtmisha/constructor/Calendar'
import type { CalendarMultipleExpose, CalendarMultipleResolvedLayout } from '@dxtmisha/constructor/CalendarMultiple'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarMultiple',
  component: D1CalendarMultiple,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarMultipleWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarMultipleWikiStorybook.getWiki(),
  args: CalendarMultipleWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarMultiple>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarMultiple: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarMultiple },
    setup: () => ({ args }),
    template: `
      <div style="max-width: 660px;">
      <D1CalendarMultiple
        v-bind="args"
        :view-date="args.viewDate || '2026-05-01'"
        :today="args.today || '2026-05-14'"
        layout="desktop"
        locale="en-GB"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-calendarMultiple')
    const panels = canvasElement.querySelectorAll('.d1-calendarMultiple__month')
    await expect(root).toBeInTheDocument()
    await expect(panels.length).toBeGreaterThanOrEqual(2)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CalendarMultipleColumns: Story = {
  name: 'Колонки на десктопе',
  render: () => ({
    components: { D1CalendarMultiple },
    setup() {
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-25', '2026-06-05'])
      return { rangeValue }
    },
    template: `
        
        <div style="max-width: 660px;">
          <D1CalendarMultiple
            v-model="rangeValue"
            layout="desktop"
            :columns="2"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-calendarMultiple')
    const monthPanels = canvasElement.querySelectorAll('.d1-calendarMultiple__month')
    await expect(root).toHaveClass('d1-calendarMultiple--layout--desktop')
    await expect(monthPanels.length).toBe(2)
  }
}
export const CalendarMultipleMobileLayout: Story = {
  name: 'Мобильная раскладка с бесконечным скроллом',
  render: () => ({
    components: { D1CalendarMultiple },
    setup() {
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-20'])
      return { rangeValue }
    },
    template: `
        
        <div style="max-width: 340px;">
          <D1CalendarMultiple
            v-model="rangeValue"
            layout="mobile"
            :mobile-window-size="5"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-calendarMultiple')
    const scroll = canvasElement.querySelector('.d1-calendarMultiple__scroll')
    const weekdays = canvasElement.querySelector('.d1-calendarMultiple__weekdays')
    await expect(root).toHaveClass('d1-calendarMultiple--layout--mobile')
    await expect(scroll).toBeInTheDocument()
    await expect(weekdays).toBeInTheDocument()
  }
}
export const CalendarMultipleEventLayoutChange: Story = {
  name: 'Событие layoutChange',
  render: () => ({
    components: { D1CalendarMultiple },
    setup() {
      const resolved: Ref<string> = ref('initial')

      const onLayoutChange = (layout: CalendarMultipleResolvedLayout): void => {
        resolved.value = layout
      }

      return { resolved, onLayoutChange }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 660px;">
          <D1CalendarMultiple
            layout="auto"
            ssr-layout="desktop"
            :desktop-breakpoint="600"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @layout-change="onLayoutChange"
          />
          <div class="wiki-storybook-card">Layout event: {{ resolved }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-calendarMultiple')
    await expect(root).toBeInTheDocument()
  }
}
export const CalendarMultipleExposedMethods: Story = {
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1CalendarMultiple },
    setup() {
      const multipleReference: Ref<CalendarMultipleExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const nextMonth = (): void => {
        multipleReference.value?.nextMonth()
        readout.value = String(multipleReference.value?.getViewDate()) + ' (' + multipleReference.value?.getResolvedLayout() + ')'
      }

      const prevMonth = (): void => {
        multipleReference.value?.previousMonth()
        readout.value = String(multipleReference.value?.getViewDate()) + ' (' + multipleReference.value?.getResolvedLayout() + ')'
      }

      return { multipleReference, readout, nextMonth, prevMonth }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 660px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="prevMonth">prev</button>
            <button class="wiki-storybook-button" @click="nextMonth">next</button>
          </div>
          <D1CalendarMultiple
            ref="multipleReference"
            layout="desktop"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">State: {{ readout }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'next' }))
    await expect(card).toHaveTextContent('2026-06-01 (desktop)')
    await userEvent.click(canvas.getByRole('button', { name: 'prev' }))
    await expect(card).toHaveTextContent('2026-05-01 (desktop)')
  }
}
export const CalendarMultipleTestStatesAndBounds: Story = {
  name: 'Тест: Disabled, readonly, границы min/max и одна колонка',
  render: () => ({
    components: { D1CalendarMultiple },
    template: `
        
        <div style="max-width: 340px;">
          <D1CalendarMultiple
            layout="desktop"
            :columns="1"
            disabled
            readonly
            min="2026-05-01"
            max="2026-05-31"
            view-date="2026-05-01"
            today="2026-05-14"
            fixed-weeks
            locale="en-GB"
            class="test-multiple-bounded"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.test-multiple-bounded')
    await expect(root).toHaveClass('d1-calendarMultiple--disabled')
    await expect(root).toHaveClass('d1-calendarMultiple--readonly')
    await expect(root?.querySelectorAll('.d1-calendarMultiple__month').length).toBe(1)
  }
}
// :story-items [!] System label / Системная метка
