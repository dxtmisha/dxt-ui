import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1TimePicker from './D1TimePicker.vue'
import { TimePickerWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { TimePickerExpose } from '@dxtmisha/constructor/TimePicker'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/TimePicker',
  component: D1TimePicker,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: TimePickerWikiStorybook.getDescription()
      }
    }
  },
  argTypes: TimePickerWikiStorybook.getWiki(),
  args: TimePickerWikiStorybook.getValues()
} satisfies Meta<typeof D1TimePicker>

export default meta

type Story = StoryObj<typeof meta>

export const TimePicker: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1TimePicker },
    setup: () => ({ args }),
    template: `
      <div style="max-width: 320px;">
      <D1TimePicker v-bind="args" locale="en-US"/>
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-timePicker')
    await expect(component).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('[data-view]').length).toBeGreaterThan(1)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const TimePickerHourFormat: Story = {
  name: 'Формат часов',
  render: () => ({
    components: { D1TimePicker },
    template: `
        
        <div class="wiki-storybook-group">
          <D1TimePicker model-value="15:30" hour-format="12" locale="en-US" class="test-twelve"/>
          <D1TimePicker model-value="15:30" hour-format="24" locale="en-US" class="test-twenty-four"/>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement.querySelector('.test-twelve') as HTMLElement)
    await expect(canvas.getByRole('button', { name: 'Hour: 03' })).toBeInTheDocument()
    await expect(canvas.getByText('PM')).toBeInTheDocument()
    const other = within(canvasElement.querySelector('.test-twenty-four') as HTMLElement)
    await expect(other.getByRole('button', { name: 'Hour: 15' })).toBeInTheDocument()
    await expect(other.queryByText('PM')).not.toBeInTheDocument()
  }
}
export const TimePickerShowSeconds: Story = {
  name: 'Секунды',
  render: () => ({
    components: { D1TimePicker },
    template: `
        
<div style="max-width: 320px;">
          <D1TimePicker model-value="08:15:30" hour-format="24" show-seconds/>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Second: 30' })).toBeInTheDocument()
  }
}
export const TimePickerLimits: Story = {
  name: 'Ограничения',
  render: () => ({
    components: { D1TimePicker },
    template: `
        
<div style="max-width: 320px;">
          <D1TimePicker model-value="10:00" hour-format="24" min="09:00" max="11:00" minute-step="15"/>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    const disabled = canvasElement.querySelectorAll('[role="slider"] [aria-disabled="true"], [role="slider"] [class*="--disabled"]')
    await expect(disabled.length).toBeGreaterThan(0)
  }
}
export const TimePickerInputMode: Story = {
  name: 'Ввод с клавиатуры',
  render: () => ({
    components: { D1TimePicker },
    template: `
        
<div style="max-width: 320px;">
          <D1TimePicker model-value="10:15" hour-format="24" input-mode/>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const hour = canvas.getByRole('spinbutton', { name: 'Hour' })
    await userEvent.clear(hour)
    await userEvent.type(hour, '18')
    await expect(hour).toHaveValue('18')
    await expect(canvas.getByRole('spinbutton', { name: 'Minute' })).toHaveFocus()
  }
}
export const TimePickerEventConfirm: Story = {
  name: 'События confirm и cancel',
  render: () => ({
    components: { D1TimePicker },
    setup() {
      const selected: Ref<string | undefined> = ref('10:15')
      const status: Ref<string> = ref('ready')

      const onConfirm = (value: string | undefined): void => {
        status.value = 'confirm:' + value
      }

      const onCancel = (): void => {
        status.value = 'cancel'
      }

      return { selected, status, onConfirm, onCancel }
    },
    template: `
        
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1TimePicker
            v-model="selected"
            hour-format="24"
            @confirm="onConfirm"
            @cancel="onCancel"
          />
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'OK' }))
    await expect(card).toHaveTextContent('confirm:10:15')
    await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
    await expect(card).toHaveTextContent('cancel')
  }
}
export const TimePickerExposedMethods: Story = {
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1TimePicker },
    setup() {
      const timePickerReference: Ref<TimePickerExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const setTime = (): void => {
        timePickerReference.value?.setValue('21:45')
      }

      const readTime = (): void => {
        readout.value = String(timePickerReference.value?.getValue())
      }

      return { timePickerReference, readout, setTime, readTime }
    },
    template: `
        
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="setTime">setValue</button>
            <button class="wiki-storybook-button" @click="readTime">getValue</button>
          </div>
          <D1TimePicker ref="timePickerReference" hour-format="24"/>
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'setValue' }))
    await userEvent.click(canvas.getByRole('button', { name: 'getValue' }))
    await expect(card).toHaveTextContent('21:45')
  }
}
export const TimePickerTestStates: Story = {
  name: 'Тест: Отключённое, только чтение и скрытые части',
  render: () => ({
    components: { D1TimePicker },
    template: `
        
        <div class="wiki-storybook-group">
          <D1TimePicker model-value="10:00" hour-format="24" disabled class="test-disabled"/>
          <D1TimePicker model-value="10:00" hour-format="24" readonly class="test-readonly"/>
          <D1TimePicker
            label="Departure"
            hour-format="24"
            orientation="horizontal"
            :show-actions="false"
            :allow-input="false"
            class="test-bare"
          />
          <D1TimePicker :show-header="false" hour-format="24" class="test-headless"/>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    const disabled = within(canvasElement.querySelector('.test-disabled') as HTMLElement)
    await expect(disabled.getByRole('button', { name: 'OK' })).toBeDisabled()
    await expect(disabled.getByRole('button', { name: 'Hour: 10' })).toBeDisabled()
    const readonly = within(canvasElement.querySelector('.test-readonly') as HTMLElement)
    await expect(readonly.getByRole('button', { name: 'OK' })).toBeDisabled()
    const bare = within(canvasElement.querySelector('.test-bare') as HTMLElement)
    await expect(bare.getByText('Departure')).toBeInTheDocument()
    await expect(bare.queryByRole('button', { name: 'OK' })).not.toBeInTheDocument()
    await expect(bare.queryByRole('button', { name: 'Enter time' })).not.toBeInTheDocument()
    await expect(canvasElement.querySelector('.test-headless')).not.toHaveTextContent('Select time')
  }
}
export const TimePickerTestAutoConfirm: Story = {
  name: 'Тест: autoConfirm после последнего выбора на циферблате',
  render: () => ({
    components: { D1TimePicker },
    setup() {
      const status: Ref<string> = ref('ready')

      const onConfirm = (value: string | undefined): void => {
        status.value = String(value)
      }

      return { status, onConfirm }
    },
    template: `
        
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1TimePicker model-value="10:15" hour-format="24" auto-confirm @confirm="onConfirm"/>
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Minute: 15' }))
    canvas.getByRole('slider').focus()
    await userEvent.keyboard('{ArrowRight}{Enter}')
    await expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('10:16')
  }
}
// :story-items [!] System label / Системная метка
