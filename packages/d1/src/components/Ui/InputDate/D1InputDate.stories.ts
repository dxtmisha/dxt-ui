import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1InputDate from './D1InputDate.vue'
import { InputDateWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { CalendarValue } from '@dxtmisha/constructor/Calendar'
import type { InputDateExpose } from '@dxtmisha/constructor/InputDate'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/InputDate',
  component: D1InputDate,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: InputDateWikiStorybook.getDescription()
      }
    }
  },
  argTypes: InputDateWikiStorybook.getWiki(),
  args: InputDateWikiStorybook.getValues()
} satisfies Meta<typeof D1InputDate>

export default meta

type Story = StoryObj<typeof meta>

export const InputDate: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1InputDate },
    setup: () => ({ args }),
    template: `
      <div style="max-width: 320px;">
      <D1InputDate
        v-bind="args"
        :label="args.label || 'Date'"
        :today="args.today || '2026-05-14'"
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
export const InputDateRange: Story = {
  name: 'Режим диапазона',
  render: () => ({
    components: { D1InputDate },
    setup() {
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-16'])
      return { rangeValue }
    },
    template: `
        
        <div style="max-width: 360px;">
          <D1InputDate
            v-model="rangeValue"
            name="stayRange"
            label="Stay period"
            range
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const hidden = canvasElement.querySelector('input[type="hidden"]')
    await expect(hidden).toHaveAttribute('name', 'stayRange')
    await expect(hidden).toHaveValue('2026-05-10,2026-05-16')
  }
}
export const InputDateEventConfirm: Story = {
  name: 'События confirm и cancel',
  render: () => ({
    components: { D1InputDate },
    setup() {
      const selected: Ref<CalendarValue> = ref('2026-05-14')
      const status: Ref<string> = ref('ready')

      const onConfirm = (value: CalendarValue): void => {
        status.value = 'confirm:' + JSON.stringify(value)
      }

      return { selected, status, onConfirm }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1InputDate
            v-model="selected"
            label="Departure"
            today="2026-05-14"
            locale="en-GB"
            @confirm="onConfirm"
          />
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const input = canvasElement.querySelector('input[type="text"]')
    await expect(input).toBeInTheDocument()
  }
}
export const InputDateExposedMethods: Story = {
  name: 'Экспортируемые методы',
  render: () => ({
    components: { D1InputDate },
    setup() {
      const inputDateReference: Ref<InputDateExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const readValue = (): void => {
        readout.value = String(inputDateReference.value?.getValue())
      }

      const openPopup = (): void => {
        inputDateReference.value?.toOpen()
        readout.value = 'open=' + String(inputDateReference.value?.getOpen())
      }

      return { inputDateReference, readout, readValue, openPopup }
    },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="readValue">getValue</button>
            <button class="wiki-storybook-button" @click="openPopup">toOpen</button>
          </div>
          <D1InputDate
            ref="inputDateReference"
            model-value="2026-05-14"
            label="Event date"
            today="2026-05-14"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(canvas.getByRole('button', { name: 'getValue' }))
    await expect(card).toHaveTextContent('2026-05-14')
  }
}
export const InputDateTestStatesAndForm: Story = {
  name: 'Тест: Disabled, readonly, скрытое поле формы и closeOnConfirm false',
  render: () => ({
    components: { D1InputDate },
    template: `
        
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <D1InputDate
            name="eventDate"
            model-value="2026-05-20"
            label="Readonly date"
            readonly
            :close-on-confirm="false"
            today="2026-05-14"
            locale="en-GB"
            class="test-readonly-input-date"
          />
          <D1InputDate
            name="disabledDate"
            label="Disabled date"
            disabled
            today="2026-05-14"
            locale="en-GB"
            class="test-disabled-input-date"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const hidden = canvasElement.querySelector('input[type="hidden"][name="eventDate"]')
    await expect(hidden).toHaveValue('2026-05-20')
  }
}
// :story-items [!] System label / Системная метка
