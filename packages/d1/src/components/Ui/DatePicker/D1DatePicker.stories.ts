import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1DatePicker from './D1DatePicker.vue'
import { DatePickerWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { CalendarValue } from '@dxtmisha/constructor/Calendar'
import type { DatePickerExpose, DatePickerMode } from '@dxtmisha/constructor/DatePicker'
import { expect, within, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/DatePicker',
  component: D1DatePicker,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: DatePickerWikiStorybook.getDescription()
      }
    }
  },
  argTypes: DatePickerWikiStorybook.getWiki(),
  args: DatePickerWikiStorybook.getValues()
} satisfies Meta<typeof D1DatePicker>

export default meta

type Story = StoryObj<typeof meta>

export const DatePicker: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1DatePicker },
    setup: () => ({ args }),
    template: `
      <div style="max-width: 360px;">
      <D1DatePicker
        v-bind="args"
        :actions-list="undefined"
        :actions-secondary="undefined"
        :today="args.today || '2026-05-14'"
        locale="en-GB"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-datePicker')
    await expect(root).toBeInTheDocument()
    await expect(canvasElement.querySelector('.d1-datePicker__header')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const DatePickerRange: Story = {
  name: 'Выбор диапазона',
  render: () => ({
    components: { D1DatePicker },
    setup() {
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-16'])
      return { rangeValue }
    },
    template: `
        
        <div style="max-width: 680px;">
          <D1DatePicker
            v-model="rangeValue"
            range
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-datePicker')
    await expect(root).toHaveClass('d1-datePicker--range')
  }
}
export const DatePickerInputMode: Story = {
  name: 'Режим ручного ввода',
  render: () => ({
    components: { D1DatePicker },
    setup() {
      const selected: Ref<CalendarValue> = ref('2026-05-14')
      const lastMode: Ref<string> = ref('input')

      const onModeChange = (mode: DatePickerMode): void => {
        lastMode.value = mode
      }

      return { selected, lastMode, onModeChange }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 360px;">
          <D1DatePicker
            v-model="selected"
            input-mode
            today="2026-05-14"
            locale="en-GB"
            @mode-change="onModeChange"
          />
          <div class="wiki-storybook-card">Mode: {{ lastMode }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.d1-datePicker')
    await expect(root).toHaveClass('d1-datePicker--inputMode')
    await expect(canvasElement.querySelector('.d1-datePicker__inputs')).toBeInTheDocument()
  }
}
export const DatePickerEventConfirm: Story = {
  name: 'События confirm, cancel и modeChange',
  render: () => ({
    components: { D1DatePicker },
    setup() {
      const committed: Ref<CalendarValue> = ref('2026-05-14')
      const eventStatus: Ref<string> = ref('idle')

      const onConfirm = (value: CalendarValue): void => {
        eventStatus.value = 'confirm:' + JSON.stringify(value)
      }

      const onCancel = (): void => {
        eventStatus.value = 'cancel'
      }

      return { committed, eventStatus, onConfirm, onCancel }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 360px;">
          <D1DatePicker
            v-model="committed"
            today="2026-05-14"
            locale="en-GB"
            @confirm="onConfirm"
            @cancel="onCancel"
          />
          <div class="wiki-storybook-card">{{ eventStatus }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const confirmButton = canvasElement.querySelectorAll<HTMLButtonElement>('.d1-datePicker__actions button')[1]
    const card = canvasElement.querySelector('.wiki-storybook-card')
    if (confirmButton) {
      await userEvent.click(confirmButton)
    }
    await waitFor(() => {
      expect(card).toHaveTextContent('confirm:"2026-05-14"')
    })
  }
}
export const DatePickerExposedMethods: Story = {
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1DatePicker },
    setup() {
      const pickerReference: Ref<DatePickerExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const switchMode = (): void => {
        pickerReference.value?.toggleMode()
        readout.value = 'toggled'
      }

      const clearDraft = (): void => {
        pickerReference.value?.clear()
        readout.value = 'draft=' + String(pickerReference.value?.getDraftValue())
      }

      return { pickerReference, readout, switchMode, clearDraft }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 360px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="switchMode">toggleMode</button>
            <button class="wiki-storybook-button" @click="clearDraft">clear</button>
          </div>
          <D1DatePicker ref="pickerReference" model-value="2026-05-14" today="2026-05-14" locale="en-GB"/>
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'clear' }))
    await expect(card).toHaveTextContent('draft=undefined')
    await userEvent.click(canvas.getByRole('button', { name: 'toggleMode' }))
    await expect(canvasElement.querySelector('.d1-datePicker')).toHaveClass('d1-datePicker--inputMode')
  }
}
export const DatePickerTestStatesAndFlags: Story = {
  name: 'Тест: autoConfirm, скрытые header/actions и disabled/readonly',
  render: () => ({
    components: { D1DatePicker },
    template: `
        
        <div style="max-width: 360px;">
          <D1DatePicker
            auto-confirm
            :show-header="false"
            :show-actions="false"
            disabled
            readonly
            min="2026-05-01"
            max="2026-05-31"
            today="2026-05-14"
            locale="en-GB"
            class="test-picker-minimal"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector('.test-picker-minimal')
    await expect(root).toHaveClass('d1-datePicker--disabled')
    await expect(root).toHaveClass('d1-datePicker--readonly')
    await expect(root?.querySelector('.d1-datePicker__header')).toBeNull()
    await expect(root?.querySelector('.d1-datePicker__actions')).toBeNull()
  }
}
// :story-items [!] System label / Системная метка
