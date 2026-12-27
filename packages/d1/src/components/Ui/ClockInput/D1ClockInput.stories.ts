import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ClockInput from './D1ClockInput.vue'
import { ClockInputWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { ClockInputExpose } from '@dxtmisha/constructor/ClockInput'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ClockInput',
  component: D1ClockInput,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ClockInputWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ClockInputWikiStorybook.getWiki(),
  args: ClockInputWikiStorybook.getValues()
} satisfies Meta<typeof D1ClockInput>

export default meta

type Story = StoryObj<typeof meta>

export const ClockInput: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ClockInput },
    setup: () => ({ args }),
    template: `
      <D1ClockInput v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-clockInput')).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('[data-view]').length).toBeGreaterThan(1)
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ClockInputVModel: Story = {
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1ClockInput },
    setup() {
      const time: Ref<string | undefined> = ref('10:15')

      return { time }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ time }}</div>
          <D1ClockInput v-model="time" hour-format="24"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const hour = canvas.getByRole('spinbutton', { name: 'Hour' })
    await userEvent.clear(hour)
    await userEvent.type(hour, '18')
    await expect(canvas.getByRole('spinbutton', { name: 'Minute' })).toHaveFocus()
    await expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('18:15')
  }
}
export const ClockInputHourFormat: Story = {
  name: 'Формат часов',
  render: () => ({
    components: { D1ClockInput },
    template: `
        
        <div class="wiki-storybook-group">
          <D1ClockInput model-value="15:30" hour-format="12" class="test-twelve"/>
          <D1ClockInput model-value="15:30" hour-format="24" class="test-twenty-four"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const twelve = within(canvasElement.querySelector('.test-twelve') as HTMLElement)
    await expect(twelve.getByRole('spinbutton', { name: 'Hour' })).toHaveValue('03')
    const full = within(canvasElement.querySelector('.test-twenty-four') as HTMLElement)
    await expect(full.getByRole('spinbutton', { name: 'Hour' })).toHaveValue('15')
  }
}
export const ClockInputShowSeconds: Story = {
  name: 'Секунды',
  render: () => ({
    components: { D1ClockInput },
    template: `
        
        <D1ClockInput model-value="08:15:30" hour-format="24" show-seconds/>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('spinbutton', { name: 'Second' })).toHaveValue('30')
  }
}
export const ClockInputMode: Story = {
  name: 'Режим кнопок',
  render: () => ({
    components: { D1ClockInput },
    template: `
        
        <D1ClockInput model-value="10:15" hour-format="24" mode="button"/>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const minute = canvas.getByRole('button', { name: 'Minute: 15' })
    await userEvent.click(minute)
    await expect(minute).toHaveAttribute('aria-pressed', 'true')
  }
}
export const ClockInputLimits: Story = {
  name: 'Ограничения',
  render: () => ({
    components: { D1ClockInput },
    template: `
        
        <D1ClockInput model-value="08:00" hour-format="24" min="09:00" max="18:00" minute-step="15"/>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const hour = canvas.getByRole('spinbutton', { name: 'Hour' })
    await expect(hour).toHaveAttribute('aria-invalid', 'true')
    await userEvent.clear(hour)
    await userEvent.type(hour, '10')
    await expect(hour).toHaveAttribute('aria-invalid', 'false')
  }
}
export const ClockInputEvents: Story = {
  name: 'События',
  render: () => ({
    components: { D1ClockInput },
    setup() {
      const status: Ref<string> = ref('ready')

      const onValidity = (isValid: boolean): void => {
        status.value = 'validity:' + isValid
      }

      const onEnter = (): void => {
        status.value = 'enter'
      }

      const onView = (view: string): void => {
        status.value = 'view:' + view
      }

      return { status, onValidity, onEnter, onView }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ status }}</div>
          <D1ClockInput
            model-value="10:15"
            hour-format="24"
            @validity="onValidity"
            @enter="onEnter"
            @update:view="onView"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    const minute = canvas.getByRole('spinbutton', { name: 'Minute' })
    await userEvent.click(minute)
    await expect(card).toHaveTextContent('view:minute')
    await userEvent.clear(minute)
    await expect(card).toHaveTextContent('validity:false')
    await userEvent.type(minute, '30')
    await userEvent.keyboard('{Enter}')
    await expect(card).toHaveTextContent('enter')
  }
}
export const ClockInputExposedMethods: Story = {
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1ClockInput },
    setup() {
      const clockInputReference: Ref<ClockInputExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const focusMinute = (): void => {
        clockInputReference.value?.focus('minute')
      }

      const readValue = (): void => {
        readout.value = String(clockInputReference.value?.getValue())
      }

      return { clockInputReference, readout, focusMinute, readValue }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="focusMinute">focus</button>
            <button class="wiki-storybook-button" @click="readValue">getValue</button>
          </div>
          <D1ClockInput ref="clockInputReference" model-value="21:45" hour-format="24"/>
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'getValue' }))
    await expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('21:45')
    await userEvent.click(canvas.getByRole('button', { name: 'focus' }))
    await expect(canvas.getByRole('spinbutton', { name: 'Minute' })).toHaveFocus()
  }
}
export const ClockInputTestStates: Story = {
  name: 'Тест: Отключённое, только чтение, название и подписи',
  render: () => ({
    components: { D1ClockInput },
    template: `
        
        <div class="wiki-storybook-group">
          <D1ClockInput model-value="10:00" hour-format="24" disabled class="test-disabled"/>
          <D1ClockInput model-value="10:00" hour-format="24" readonly class="test-readonly"/>
          <D1ClockInput hour-format="24" label="Departure" text-hour="Hours" class="test-label"/>
          <D1ClockInput hour-format="24" mode="button" class="test-empty"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const disabled = within(canvasElement.querySelector('.test-disabled') as HTMLElement)
    await expect(disabled.getByRole('spinbutton', { name: 'Hour' })).toBeDisabled()
    const readonly = within(canvasElement.querySelector('.test-readonly') as HTMLElement)
    await expect(readonly.getByRole('spinbutton', { name: 'Hour' })).toHaveAttribute('readonly')
    const label = canvasElement.querySelector('.test-label') as HTMLElement
    await expect(label).toHaveAttribute('aria-label', 'Departure')
    await expect(within(label).getByRole('spinbutton', { name: 'Hours' })).toHaveValue('')
    const empty = within(canvasElement.querySelector('.test-empty') as HTMLElement)
    await expect(empty.getByRole('button', { name: 'Hour: --' })).toBeInTheDocument()
  }
}
// :story-items [!] System label / Системная метка
