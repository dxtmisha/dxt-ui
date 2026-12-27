import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1InputTime from './D1InputTime.vue'
import { InputTimeWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { InputTimeExpose } from '@dxtmisha/constructor/InputTime'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/InputTime',
  component: D1InputTime,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: InputTimeWikiStorybook.getDescription()
      }
    }
  },
  argTypes: InputTimeWikiStorybook.getWiki(),
  args: InputTimeWikiStorybook.getValues()
} satisfies Meta<typeof D1InputTime>

export default meta

type Story = StoryObj<typeof meta>

export const InputTime: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputTime },
    setup: () => ({ args }),
    template: `
      <div style="max-width: 320px;">
      <D1InputTime
        v-bind="args"
        :label="args.label || 'Time'"
        locale="en-GB"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector('input[type="text"]')
    await expect(input).toBeInTheDocument()
    await expect(input).toHaveAttribute('aria-haspopup', 'dialog')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const InputTimeLimits: Story = {
  name: 'Валидация',
  render: () => ({
    components: { D1InputTime },
    template: `
        
<div style="max-width: 320px;">
          <D1InputTime name="office" model-value="10:30" label="Office hours" min="09:00" max="18:00" required locale="en-GB"/>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    const hidden = canvasElement.querySelector('input[type="hidden"][name="office"]')
    await expect(hidden).toHaveValue('10:30')
    await expect(canvasElement.querySelector('input[type="text"]')).toHaveValue('10:30')
  }
}
export const InputTimeShowSeconds: Story = {
  name: 'Секунды',
  render: () => ({
    components: { D1InputTime },
    template: `
        
<div style="max-width: 320px;">
          <D1InputTime name="precise" model-value="08:15:30" label="Start" show-seconds locale="en-GB"/>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('input[type="text"]')).toHaveValue('08:15:30')
    await expect(canvasElement.querySelector('input[type="hidden"]')).toHaveValue('08:15:30')
  }
}
export const InputTimeEventConfirm: Story = {
  name: 'События confirm и cancel',
  render: () => ({
    components: { D1InputTime },
    setup() {
      const selected: Ref<string | undefined> = ref('10:15')
      const status: Ref<string> = ref('ready')

      const onConfirm = (value: string | undefined): void => {
        status.value = 'confirm:' + value
      }

      return { selected, status, onConfirm }
    },
    template: `
        
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1InputTime v-model="selected" label="Departure" locale="en-GB" @confirm="onConfirm"/>
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector('input[type="text"]')
    await expect(input).toHaveValue('10:15')
  }
}
export const InputTimeExposedMethods: Story = {
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1InputTime },
    setup() {
      const inputTimeReference: Ref<InputTimeExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const readValue = (): void => {
        readout.value = String(inputTimeReference.value?.getValue())
      }

      const openPopup = (): void => {
        inputTimeReference.value?.toOpen()
        readout.value = 'open'
      }

      return { inputTimeReference, readout, readValue, openPopup }
    },
    template: `
        
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="readValue">getValue</button>
            <button class="wiki-storybook-button" @click="openPopup">toOpen</button>
          </div>
          <D1InputTime ref="inputTimeReference" model-value="14:00" label="Event time" locale="en-GB"/>
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'getValue' }))
    await expect(card).toHaveTextContent('14:00')
  }
}
export const InputTimeTestStatesAndForm: Story = {
  name: 'Тест: Disabled, readonly, скрытое поле формы и closeOnConfirm false',
  render: () => ({
    components: { D1InputTime },
    template: `
        
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1InputTime name="readonlyTime" model-value="20:00" label="Readonly time" readonly :close-on-confirm="false" locale="en-GB"/>
          <D1InputTime label="Disabled time" disabled locale="en-GB"/>
        </div>
      
      
    `
  }),
  play: async ({ canvasElement }) => {
    const hidden = canvasElement.querySelector('input[type="hidden"][name="readonlyTime"]')
    await expect(hidden).toHaveValue('20:00')
  }
}
// :story-items [!] System label / Системная метка
