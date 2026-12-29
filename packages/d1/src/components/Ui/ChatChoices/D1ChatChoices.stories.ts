import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ChatChoices from './D1ChatChoices.vue'
import { ChatChoicesWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { ChatChoiceOption, ChatChoicesValue } from '@dxtmisha/constructor/ChatChoices'
import { expect, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ChatChoices',
  component: D1ChatChoices,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ChatChoicesWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ChatChoicesWikiStorybook.getWiki(),
  args: ChatChoicesWikiStorybook.getValues()
} satisfies Meta<typeof D1ChatChoices>

export default meta

type Story = StoryObj<typeof meta>

export const ChatChoices: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ChatChoices },
    setup: () => ({ args }),
    template: `
      <D1ChatChoices v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-chatChoices')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ChatChoicesModes: Story = {
  name: 'Режимы single, multiple и resolved',
  render: () => ({
    components: { D1ChatChoices },
    setup() {
      const options: ChatChoiceOption[] = [
        { value: 'status', label: 'Order status', description: 'Track delivery progress' },
        { value: 'refund', label: 'Request refund' },
        { value: 'operator', label: 'Talk to operator' }
      ]

      return { options }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatChoices question="How can I help?" mode="single" :options="options"/>
          <D1ChatChoices question="Choose topics" mode="multiple" :options="options"/>
          <D1ChatChoices question="Answered prompt" mode="single" value="status" resolved :options="options"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const groups = canvasElement.querySelectorAll('.d1-chatChoices')
    await expect(groups.length).toBe(3)
    await expect(groups[2]).toHaveClass('d1-chatChoices--resolved')
  }
}
export const ChatChoicesEventSubmit: Story = {
  name: 'Событие: submit',
  render: () => ({
    components: { D1ChatChoices },
    setup() {
      const submitted = ref('')
      const options: ChatChoiceOption[] = [
        { value: 'yes', label: 'Confirm' },
        { value: 'no', label: 'Cancel' }
      ]
      const onSubmit = (value: ChatChoicesValue) => {
        submitted.value = String(value ?? '')
      }

      return { options, submitted, onSubmit }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatChoices question="Proceed?" :options="options" @submit="onSubmit"/>
          <div class="wiki-storybook-card">Submitted: <span data-testid="submitted">{{ submitted }}</span></div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const optionButton = canvasElement.querySelector('[data-chat-choice-option="yes"]') as HTMLElement
    await userEvent.click(optionButton)
    await expect(canvasElement.querySelector('[data-testid="submitted"]')).toHaveTextContent('yes')
  }
}
export const ChatChoicesTestStates: Story = {
  name: 'Тест: Режим confirm, свой ответ и отключённое состояние',
  render: () => ({
    components: { D1ChatChoices },
    setup() {
      const options: ChatChoiceOption[] = [
        { value: 'a', label: 'Option A', recommended: true },
        { value: 'b', label: 'Option B', disabled: true }
      ]

      return { options }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1ChatChoices question="Apply fix?" mode="confirm" allow-custom custom-label="Other..." :options="options"/>
          <D1ChatChoices question="Disabled group" disabled :options="options"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const groups = canvasElement.querySelectorAll('.d1-chatChoices')
    await expect(groups.length).toBe(2)
    await expect(groups[1]).toHaveClass('d1-chatChoices--disabled')
  }
}
// :story-items [!] System label / Системная метка
