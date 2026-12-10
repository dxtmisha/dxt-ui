import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1FieldMessage from './D1FieldMessage.vue'
import { FieldMessageWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/FieldMessage',
  component: D1FieldMessage,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: FieldMessageWikiStorybook.getDescription()
      }
    }
  },
  argTypes: FieldMessageWikiStorybook.getWiki(),
  args: FieldMessageWikiStorybook.getValues()
} satisfies Meta<typeof D1FieldMessage>

export default meta

type Story = StoryObj<typeof meta>

export const FieldMessage: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1FieldMessage },
    setup: () => ({ args }),
    template: `
      <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
        <D1FieldMessage v-bind="args"/>
      </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector<HTMLElement>('.d1-fieldMessage')
    if (component) {
      await expect(component.tagName).toBe('DIV')
    }
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const FieldMessageBasic: Story = {
  name: 'Подсказка, валидация и ARIA-идентификаторы',
  render: () => ({
    components: { D1FieldMessage },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Helper Message</div>
            <D1FieldMessage helper-message="Enter your email address" helper-id="wiki-field-message-helper"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Warning Message</div>
            <D1FieldMessage warning-message="Phone from legacy profile needs confirmation" warning-id="wiki-field-message-warning"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Validation Message</div>
            <D1FieldMessage validation-message="Invalid email format" validation-id="wiki-field-message-validation"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Validation Overrides Helper & Warning</div>
            <D1FieldMessage
              helper-message="Helper text hidden by CSS when invalid"
              warning-message="Warning text hidden when invalid"
              validation-message="Validation takes visual priority"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const messages = canvasElement.querySelectorAll<HTMLElement>('.d1-fieldMessage')
    await expect(messages.length).toBe(4)

    await expect(messages[0].classList.contains('d1-fieldMessage--validation')).toBe(false)
    await expect(messages[0].querySelector('#wiki-field-message-helper')?.textContent?.trim()).toBe('Enter your email address')

    await expect(messages[1].classList.contains('d1-fieldMessage--warning')).toBe(true)
    await expect(messages[1].classList.contains('d1-fieldMessage--validation')).toBe(false)
    await expect(messages[1].querySelector('#wiki-field-message-warning')?.textContent?.trim()).toBe('Phone from legacy profile needs confirmation')

    await expect(messages[2].classList.contains('d1-fieldMessage--validation')).toBe(true)
    const errorElement = messages[2].querySelector<HTMLElement>('#wiki-field-message-validation')
    await expect(errorElement).toBeInTheDocument()
    await expect(errorElement).toHaveAttribute('role', 'alert')

    await expect(messages[3].classList.contains('d1-fieldMessage--validation')).toBe(true)
    await expect(messages[3].classList.contains('d1-fieldMessage--warning')).toBe(true)
    const fourthInfo = messages[3].querySelector<HTMLElement>('.d1-fieldMessage__info')
    const fourthWarning = messages[3].querySelector<HTMLElement>('.d1-fieldMessage__warning')
    const fourthError = messages[3].querySelector<HTMLElement>('.d1-fieldMessage__error')
    await expect(fourthInfo).toBeInTheDocument()
    await expect(fourthWarning).toBeInTheDocument()
    await expect(fourthError).toBeInTheDocument()
    await expect(fourthError).toHaveAttribute('role', 'alert')
  }
}
export const FieldMessageStates: Story = {
  name: 'Состояния disabled, forceShow, HTML и скелетон',
  render: () => ({
    components: { D1FieldMessage },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding disabled-host">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Disabled (hidden)</div>
            <D1FieldMessage helper-message="Hidden while disabled" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Disabled + forceShow</div>
            <D1FieldMessage helper-message="Forced visible message" disabled force-show/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">hasHtmlCode</div>
            <D1FieldMessage helper-message="Formatted <strong>HTML</strong> helper" has-html-code/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">isSkeleton</div>
            <D1FieldMessage helper-message="Skeleton message" is-skeleton/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const disabledHost = canvasElement.querySelector<HTMLElement>('.disabled-host')
    await expect(disabledHost?.querySelector('.d1-fieldMessage')).toBeNull()

    const messages = canvasElement.querySelectorAll<HTMLElement>('.d1-fieldMessage')
    await expect(messages.length).toBe(3)
    await expect(messages[0].textContent?.trim()).toBe('Forced visible message')
    await expect(messages[1].querySelector('strong')).toBeInTheDocument()
    await expect(messages[2].querySelector('.d1-fieldMessage__info')?.className).toContain('skeleton')
  }
}
export const FieldMessageCounter: Story = {
  name: 'Интеграция счётчика символов',
  render: () => ({
    components: { D1FieldMessage },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Helper + Counter</div>
            <D1FieldMessage helper-message="Short note" counter-show :counter="14" :maxlength="100"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Zero Counter</div>
            <D1FieldMessage helper-message="Zero value" counter-show counter="0" maxlength="50"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--md wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Template, ID & Attrs</div>
            <D1FieldMessage
              validation-message="Too long"
              counter-show
              :counter="95"
              :maxlength="100"
              counter-template="[c] of [m]"
              counter-id="wiki-field-message-counter"
              :field-counter-attrs="{
                class: 'wiki-custom-message-counter',
                maxlengthOnce: 6,
                textCharacterRemaining: '[left] characters left'
              }"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const messages = canvasElement.querySelectorAll<HTMLElement>('.d1-fieldMessage')
    await expect(messages.length).toBe(3)

    await expect(messages[0].textContent).toContain('14 / 100')
    await expect(messages[1].textContent).toContain('0 / 50')

    const customCounter = messages[2].querySelector<HTMLElement>('#wiki-field-message-counter')
    await expect(customCounter).toBeInTheDocument()
    await expect(customCounter?.classList.contains('wiki-custom-message-counter')).toBe(true)
    await expect(customCounter?.textContent?.trim()).toBe('95 of 100')
    await expect(messages[2].querySelector('[aria-live="polite"] [role="img"]')).toHaveAttribute('aria-label', '5 characters left')
  }
}
export const FieldMessageSlots: Story = {
  name: 'Слоты (#helper, #warning и #validation)',
  render: () => ({
    components: { D1FieldMessage },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1FieldMessage>
            <template #helper>
              <span><b>Helper:</b> You can use Latin letters</span>
            </template>
          </D1FieldMessage>
          <D1FieldMessage>
            <template #warning>
              <span><b>Warning:</b> Value needs confirmation</span>
            </template>
          </D1FieldMessage>
          <D1FieldMessage>
            <template #validation>
              <span><b>Validation:</b> Please fill out this field</span>
            </template>
          </D1FieldMessage>
          <D1FieldMessage helper-message="Details" warning-message="Check" validation-message="Required">
            <template #helper="{ helperMessage }">
              <span>Scoped ({{ helperMessage }}): </span>
            </template>
            <template #warning="{ warningMessage }">
              <span>Warn ({{ warningMessage }}): </span>
            </template>
            <template #validation="{ validationMessage }">
              <span>Error ({{ validationMessage }}): </span>
            </template>
          </D1FieldMessage>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const messages = canvasElement.querySelectorAll<HTMLElement>('.d1-fieldMessage')
    await expect(messages.length).toBe(4)
    await expect(messages[0].textContent?.trim()).toBe('Helper: You can use Latin letters')
    await expect(messages[1].classList.contains('d1-fieldMessage--warning')).toBe(true)
    await expect(messages[1].textContent?.trim()).toBe('Warning: Value needs confirmation')
    await expect(messages[2].classList.contains('d1-fieldMessage--validation')).toBe(true)
    await expect(messages[2].textContent?.trim()).toBe('Validation: Please fill out this field')
    await expect(messages[3].querySelector('.d1-fieldMessage__info')?.textContent?.trim()).toBe('Scoped (Details): Details')
    await expect(messages[3].querySelector('.d1-fieldMessage__warning')?.textContent?.trim()).toBe('Warn (Check): Check')
    await expect(messages[3].querySelector('.d1-fieldMessage__error')?.textContent?.trim()).toBe('Error (Required): Required')
  }
}
export const FieldMessageTestReactivity: Story = {
  name: 'Тест: Реактивность и условное размонтирование',
  render: () => ({
    components: { D1FieldMessage },
    setup() {
      const helperMessage = ref('Initial helper')
      const warningMessage = ref('')
      const validationMessage = ref('')
      const disabled = ref(false)
      const forceShow = ref(false)
      const hasHtmlCode = ref(false)
      const isSkeleton = ref(false)
      const counterShow = ref(true)
      const counter = ref(5)

      return {
        helperMessage,
        warningMessage,
        validationMessage,
        disabled,
        forceShow,
        hasHtmlCode,
        isSkeleton,
        counterShow,
        counter
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="helperMessage = helperMessage ? '' : 'Initial helper'">Toggle Helper</button>
            <button type="button" class="wiki-storybook-button" @click="warningMessage = warningMessage ? '' : 'Warning text'">Toggle Warning</button>
            <button type="button" class="wiki-storybook-button" @click="validationMessage = validationMessage ? '' : 'Error text'">Toggle Validation</button>
            <button type="button" class="wiki-storybook-button" @click="disabled = !disabled">Toggle Disabled</button>
            <button type="button" class="wiki-storybook-button" @click="forceShow = !forceShow">Toggle Force Show</button>
            <button type="button" class="wiki-storybook-button" @click="hasHtmlCode = !hasHtmlCode">Toggle HTML</button>
            <button type="button" class="wiki-storybook-button" @click="isSkeleton = !isSkeleton">Toggle Skeleton</button>
            <button type="button" class="wiki-storybook-button" @click="counterShow = !counterShow">Toggle Counter</button>
            <button type="button" class="wiki-storybook-button" @click="counter = counter + 5">Increment Counter</button>
          </div>
          <div class="reactive-host">
            <D1FieldMessage
              :helper-message="helperMessage"
              :warning-message="warningMessage"
              :validation-message="validationMessage"
              :disabled="disabled"
              :force-show="forceShow"
              :has-html-code="hasHtmlCode"
              :is-skeleton="isSkeleton"
              :counter-show="counterShow"
              :counter="counter"
              :maxlength="40"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const host = canvasElement.querySelector<HTMLElement>('.reactive-host')!

    await step('Initial state renders helper message and counter', async () => {
      const root = host.querySelector<HTMLElement>('.d1-fieldMessage')
      await expect(root).toBeInTheDocument()
      await expect(root?.querySelector('.d1-fieldMessage__info')?.textContent?.trim()).toBe('Initial helper')
      await expect(root?.textContent).toContain('5 / 40')
    })

    await step('Toggling warning and validation switches modifiers and alert element', async () => {
      const toggleWarningButton = canvas.getByRole('button', { name: 'Toggle Warning' })
      const toggleValidationButton = canvas.getByRole('button', { name: 'Toggle Validation' })
      await userEvent.click(toggleWarningButton)
      await expect(host.querySelector('.d1-fieldMessage')?.classList.contains('d1-fieldMessage--warning')).toBe(true)
      await expect(host.querySelector('.d1-fieldMessage__warning')?.textContent?.trim()).toBe('Warning text')
      await userEvent.click(toggleValidationButton)
      await expect(host.querySelector('.d1-fieldMessage')?.classList.contains('d1-fieldMessage--validation')).toBe(true)
      await expect(host.querySelector('.d1-fieldMessage')?.classList.contains('d1-fieldMessage--warning')).toBe(true)
      await expect(host.querySelector('.d1-fieldMessage__error')).toHaveAttribute('role', 'alert')
      await userEvent.click(toggleValidationButton)
      await expect(host.querySelector('.d1-fieldMessage')?.classList.contains('d1-fieldMessage--validation')).toBe(false)
      await userEvent.click(toggleWarningButton)
      await expect(host.querySelector('.d1-fieldMessage')?.classList.contains('d1-fieldMessage--warning')).toBe(false)
    })

    await step('Toggling disabled hides root until forceShow is enabled', async () => {
      const toggleDisabledButton = canvas.getByRole('button', { name: 'Toggle Disabled' })
      const toggleForceShowButton = canvas.getByRole('button', { name: 'Toggle Force Show' })
      await userEvent.click(toggleDisabledButton)
      await expect(host.querySelector('.d1-fieldMessage')).toBeNull()
      await userEvent.click(toggleForceShowButton)
      await expect(host.querySelector('.d1-fieldMessage')).toBeInTheDocument()
      await userEvent.click(toggleForceShowButton)
      await userEvent.click(toggleDisabledButton)
    })

    await step('Incrementing counter, toggling skeleton, and clearing all content updates DOM', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Increment Counter' }))
      await expect(host.textContent).toContain('10 / 40')

      const toggleSkeletonButton = canvas.getByRole('button', { name: 'Toggle Skeleton' })
      await userEvent.click(toggleSkeletonButton)
      await expect(host.querySelector('.d1-fieldMessage__info')?.className).toContain('skeleton')
      await userEvent.click(toggleSkeletonButton)

      await userEvent.click(canvas.getByRole('button', { name: 'Toggle Helper' }))
      await userEvent.click(canvas.getByRole('button', { name: 'Toggle Counter' }))
      await expect(host.querySelector('.d1-fieldMessage')).toBeNull()
    })
  }
}
export const FieldMessageTestBoundaries: Story = {
  name: 'Тест: Ноль, экранирование текста, многоязычный текст и RTL',
  render: () => ({
    components: { D1FieldMessage },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="empty-host">
            <D1FieldMessage helper-message="" warning-message="   " validation-message="   "/>
          </div>
          <div class="multilingual-host">
            <D1FieldMessage
              helper-message="Học tiếng Việt — Подсказка поля 🚀"
              validation-message="Lỗi xác thực — Ошибка ввода 🔒"
              counter-show
              :counter="24"
              :maxlength="100"
            />
          </div>
          <div class="rtl-host" dir="rtl">
            <D1FieldMessage
              helper-message="أدخل رقم الهاتف مع رمز الدولة"
              counter-show
              :counter="12"
              :maxlength="40"
            />
          </div>
          <div class="zero-host">
            <D1FieldMessage validation-message="0"/>
          </div>
          <div class="escaped-text-host">
            <D1FieldMessage helper-message="<b>Literal text</b>"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    await step('Empty and whitespace-only messages render nothing in DOM', async () => {
      await expect(canvasElement.querySelector('.empty-host .d1-fieldMessage')).toBeNull()
    })

    await step('Multilingual diacritics, Cyrillic, Emoji, and RTL render cleanly', async () => {
      const multi = canvasElement.querySelector<HTMLElement>('.multilingual-host .d1-fieldMessage')
      await expect(multi).toBeInTheDocument()
      await expect(multi?.querySelector('.d1-fieldMessage__info')?.textContent?.trim()).toBe('Học tiếng Việt — Подсказка поля 🚀')
      await expect(multi?.querySelector('.d1-fieldMessage__error')?.textContent?.trim()).toBe('Lỗi xác thực — Ошибка ввода 🔒')

      const rtl = canvasElement.querySelector<HTMLElement>('.rtl-host .d1-fieldMessage')
      await expect(rtl).toBeInTheDocument()
      await expect(window.getComputedStyle(rtl!).direction).toBe('rtl')
    })

    await step('The text zero remains a validation message', async () => {
      await expect(canvasElement.querySelector('.zero-host [role="alert"]')).toHaveTextContent('0')
    })

    await step('Markup renders as plain text when hasHtmlCode is false', async () => {
      const escapedText = canvasElement.querySelector<HTMLElement>('.escaped-text-host .d1-fieldMessage')
      await expect(escapedText).toBeInTheDocument()
      await expect(escapedText?.textContent?.trim()).toBe('<b>Literal text</b>')
      await expect(escapedText?.querySelector('b')).toBeNull()
    })
  }
}
// :story-items [!] System label / Системная метка
