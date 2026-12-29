import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ChatChoices component properties
 *
 * Описания свойств компонента ChatChoices
 */
export const wikiDescriptionsChatChoices: StorybookComponentsDescriptionItem = {
  name: 'ChatChoices',
  description: {
    en: 'Interactive question block with predefined single, multiple, or confirm answers.',
    ru: 'Интерактивный блок вопросов с готовыми вариантами ответа в режимах single, multiple и confirm.'
  },
  possibilities: {
    en: [
      'single-choice instant answers, multi-select checklists, and confirm/cancel prompts (`mode`)',
      'historical `resolved` state preserving selected choices in read-only mode',
      'optional custom answer trigger (`allowCustom`)',
      'keyboard arrow, Home, and End navigation with `aria-pressed` states'
    ],
    ru: [
      'одиночный выбор, множественный выбор и подтверждение/отмена (`mode`)',
      'историческое состояние `resolved` с подсветкой выбранных ответов',
      'опциональная кнопка собственного ответа (`allowCustom`)',
      'навигация с клавиатуры стрелками, Home и End с поддержкой `aria-pressed`'
    ]
  },
  render: `
    <DesignComponent v-bind="args"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { ChatChoiceOption, ChatChoicesValue } from \'@dxtmisha/constructor/ChatChoices\''
  ],
  stories: [
    {
      id: 'ChatChoicesModes',
      name: {
        en: 'Single, multiple and resolved modes',
        ru: 'Режимы single, multiple и resolved'
      },
      setup: `
      const options: ChatChoiceOption[] = [
        { value: 'status', label: 'Order status', description: 'Track delivery progress' },
        { value: 'refund', label: 'Request refund' },
        { value: 'operator', label: 'Talk to operator' }
      ]

      return { options }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent question="How can I help?" mode="single" :options="options"/>
          <DesignComponent question="Choose topics" mode="multiple" :options="options"/>
          <DesignComponent question="Answered prompt" mode="single" value="status" resolved :options="options"/>
        </div>
      `,
      play: `
const groups = canvasElement.querySelectorAll('.design-component')
await expect(groups.length).toBe(3)
await expect(groups[2]).toHaveClass('design-component--resolved')
      `
    },
    {
      id: 'ChatChoicesEventSubmit',
      name: {
        en: 'Event: submit',
        ru: 'Событие: submit'
      },
      setup: `
      const submitted = ref('')
      const options: ChatChoiceOption[] = [
        { value: 'yes', label: 'Confirm' },
        { value: 'no', label: 'Cancel' }
      ]
      const onSubmit = (value: ChatChoicesValue) => {
        submitted.value = String(value ?? '')
      }

      return { options, submitted, onSubmit }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent question="Proceed?" :options="options" @submit="onSubmit"/>
          <div class="wiki-storybook-card">Submitted: <span data-testid="submitted">{{ submitted }}</span></div>
        </div>
      `,
      play: `
const optionButton = canvasElement.querySelector('[data-chat-choice-option="yes"]') as HTMLElement
await userEvent.click(optionButton)
await expect(canvasElement.querySelector('[data-testid="submitted"]')).toHaveTextContent('yes')
      `
    },
    {
      id: 'ChatChoicesTestStates',
      name: {
        en: 'Test: Confirm, allowCustom and disabled states',
        ru: 'Тест: Режим confirm, свой ответ и отключённое состояние'
      },
      setup: `
      const options: ChatChoiceOption[] = [
        { value: 'a', label: 'Option A', recommended: true },
        { value: 'b', label: 'Option B', disabled: true }
      ]

      return { options }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent question="Apply fix?" mode="confirm" allow-custom custom-label="Other..." :options="options"/>
          <DesignComponent question="Disabled group" disabled :options="options"/>
        </div>
      `,
      play: `
const groups = canvasElement.querySelectorAll('.design-component')
await expect(groups.length).toBe(2)
await expect(groups[1]).toHaveClass('design-component--disabled')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ChatChoices'} type={'chatChoices'}/>

<StorybookDescriptions componentName={'ChatChoices'} type={'modes'}/>
<Canvas of={Component.ChatChoicesModes}/>
    `,
    events: `
<StorybookDescriptions componentName={'ChatChoices'} type={'event.submit'}/>
<Canvas of={Component.ChatChoicesEventSubmit}/>
    `
  },
  ai: {
    description: 'Renders an AI or operator question with clickable answer options supporting single, multiple, confirm, custom reply, and resolved history states.',
    render: `
<div :class="classDemo.item">
  <DesignComponent
    question="Choose next step"
    :options="[{ value: 'docs', label: 'Read docs' }, { value: 'support', label: 'Contact operator' }]"
  />
</div>
    `
  }
}
