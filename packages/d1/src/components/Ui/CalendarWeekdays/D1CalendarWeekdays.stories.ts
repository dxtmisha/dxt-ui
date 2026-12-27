import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarWeekdays from './D1CalendarWeekdays.vue'
import { CalendarWeekdaysWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { CalendarWeekdayItem, CalendarWeekdaysExpose } from '@dxtmisha/constructor/CalendarWeekdays'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarWeekdays',
  component: D1CalendarWeekdays,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarWeekdaysWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarWeekdaysWikiStorybook.getWiki(),
  args: CalendarWeekdaysWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarWeekdays>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarWeekdays: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarWeekdays },
    setup: () => ({ args }),
    template: `
      <div style="max-width: 360px;">
      <D1CalendarWeekdays v-bind="args" />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const row = canvasElement.querySelector('.d1-calendarWeekdays')
    const headers = canvasElement.querySelectorAll('.d1-calendarWeekdays__item')
    await expect(row).toHaveAttribute('role', 'row')
    await expect(headers.length).toBe(7)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CalendarWeekdaysFormats: Story = {
  name: 'Форматы отображения',
  render: () => ({
    components: { D1CalendarWeekdays },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 480px;">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">narrow</div>
            <D1CalendarWeekdays locale="en-GB" weekday-format="narrow"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">short</div>
            <D1CalendarWeekdays locale="en-GB" weekday-format="short"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">long</div>
            <D1CalendarWeekdays locale="en-GB" weekday-format="long"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const rows = canvasElement.querySelectorAll('.d1-calendarWeekdays')
    await expect(rows.length).toBe(3)
    for (const row of rows) {
      const cells = row.querySelectorAll('[role="columnheader"]')
      await expect(cells.length).toBe(7)
      await expect(cells[0].getAttribute('aria-label')?.length).toBeGreaterThan(2)
    }
  }
}
export const CalendarWeekdaysFirstDay: Story = {
  name: 'Первый день недели и локаль',
  render: () => ({
    components: { D1CalendarWeekdays },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 420px;">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">en-US (Sunday = 0)</div>
            <D1CalendarWeekdays locale="en-US" weekday-format="short" :first-day-of-week="0"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">ru-RU (Monday = 1)</div>
            <D1CalendarWeekdays locale="ru-RU" weekday-format="short" :first-day-of-week="1"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Saturday = 6</div>
            <D1CalendarWeekdays locale="en-GB" weekday-format="short" :first-day-of-week="6"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const rows = canvasElement.querySelectorAll('.d1-calendarWeekdays')
    await expect(rows[0].querySelector('.d1-calendarWeekdays__item')).toHaveAttribute('data-value', '0')
    await expect(rows[1].querySelector('.d1-calendarWeekdays__item')).toHaveAttribute('data-value', '1')
    await expect(rows[2].querySelector('.d1-calendarWeekdays__item')).toHaveAttribute('data-value', '6')
  }
}
export const CalendarWeekdaysExposedMethods: Story = {
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1CalendarWeekdays },
    setup() {
      const weekdaysReference: Ref<CalendarWeekdaysExpose | undefined> = ref()
      const readout: Ref<string> = ref('pending')

      const loadList = (): void => {
        const list = weekdaysReference.value?.getList() ?? []
        readout.value = list.map(item => item.weekday + ':' + item.label).join(', ')
      }

      return { weekdaysReference, readout, loadList }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 420px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="loadList">getList()</button>
            <div class="wiki-storybook-card">{{ readout }}</div>
          </div>
          <D1CalendarWeekdays ref="weekdaysReference" locale="en-GB" weekday-format="short" :first-day-of-week="1"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'getList()' }))
    await expect(card?.textContent).toContain('1:')
    await expect(card?.textContent).toContain('0:')
  }
}
export const CalendarWeekdaysTestCustomAndSlot: Story = {
  name: 'Тест: Пользовательский список weekdays, слот default и скелетон',
  render: () => ({
    components: { D1CalendarWeekdays },
    setup() {
      const customWeekdays: readonly CalendarWeekdayItem[] = [
        { label: 'M', fullLabel: 'Monday Custom', weekday: 1 },
        { label: 'T', fullLabel: 'Tuesday Custom', weekday: 2 },
        { label: 'W', fullLabel: 'Wednesday Custom', weekday: 3 },
        { label: 'T', fullLabel: 'Thursday Custom', weekday: 4 },
        { label: 'F', fullLabel: 'Friday Custom', weekday: 5 },
        { label: 'S', fullLabel: 'Saturday Custom', weekday: 6 },
        { label: 'S', fullLabel: 'Sunday Custom', weekday: 0 }
      ]

      return { customWeekdays }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 360px;">
          <D1CalendarWeekdays :weekdays="customWeekdays" class="test-custom-weekdays">
            <template #default="{ item }"><span>[{{ item.label }}]</span></template>
          </D1CalendarWeekdays>
          <D1CalendarWeekdays locale="en-GB" is-skeleton class="test-skeleton-weekdays"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const customRow = canvasElement.querySelector('.test-custom-weekdays')
    const firstCell = customRow?.querySelector('.d1-calendarWeekdays__item')
    await expect(firstCell).toHaveAttribute('aria-label', 'Monday Custom')
    await expect(firstCell?.textContent).toBe('[M]')
  }
}
// :story-items [!] System label / Системная метка
