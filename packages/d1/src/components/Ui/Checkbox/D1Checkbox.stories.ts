import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Checkbox from './D1Checkbox.vue'
import { CheckboxWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import D1Skeleton from '../Skeleton/D1Skeleton.vue'
import { ref } from 'vue'
import { expect, userEvent, waitFor } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Checkbox',
  component: D1Checkbox,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CheckboxWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CheckboxWikiStorybook.getWiki(),
  args: CheckboxWikiStorybook.getValues()
} satisfies Meta<typeof D1Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Checkbox: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Checkbox },
    setup: () => ({ args }),
    template: `
      <D1Checkbox v-bind="args"/>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-checkbox')
    await expect(component).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CheckboxVModel: Story = {
  name: 'Двусторонняя привязка (v-model)',
  render: () => ({
    components: { D1Checkbox },
    setup() {
      return {
        checkboxValue: ref(false)
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button class="wiki-storybook-button" @click="checkboxValue = !checkboxValue">Check {{ checkboxValue }}</button>
          </div>
          <D1Checkbox
            v-model="checkboxValue"
            label="Checkbox with v-model"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const button = canvasElement.querySelector('button.wiki-storybook-button')
    const input = canvasElement.querySelector<HTMLInputElement>('input[type="checkbox"]')

    await expect(button).toBeInTheDocument()
    await expect(input).toBeInTheDocument()
    await expect(input?.checked).toBe(false)

    if (button) {
      await userEvent.click(button)
    }
    await waitFor(async () => {
      await expect(input?.checked).toBe(true)
      await expect(button).toHaveTextContent('Check true')
    })

    if (input) {
      await userEvent.click(input)
    }
    await waitFor(async () => {
      await expect(input?.checked).toBe(false)
      await expect(button).toHaveTextContent('Check false')
    })
  }
}
export const CheckboxSkeleton: Story = {
  name: 'Скелетон',
  render: () => ({
    components: { D1Checkbox, D1Skeleton },
    template: `
        
        <D1Skeleton :active="true">
          <div class="wiki-storybook-flex-column">
            <D1Checkbox isSkeleton label="Loading checkbox" />
            <D1Checkbox isSkeleton label="Another loading checkbox" />
          </div>
        </D1Skeleton>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-checkbox')
    await expect(items.length).toBe(2)
    await expect(items[0].querySelector('.d1-checkbox__label')).toHaveTextContent('Loading checkbox')
    await expect(items[1].querySelector('.d1-checkbox__label')).toHaveTextContent('Another loading checkbox')
  }
}
export const CheckboxSlots: Story = {
  name: 'Использование слотов',
  render: () => ({
    components: { D1Checkbox },
    template: `
        
        <D1Checkbox>
          <template #default>
            <strong>Custom label slot</strong>
          </template>
          <template #description>
            <em>Custom description slot</em>
          </template>
        </D1Checkbox>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const labelStrong = canvasElement.querySelector('.d1-checkbox__label strong')
    const descriptionEm = canvasElement.querySelector('.d1-checkbox__description em')

    await expect(labelStrong).toHaveTextContent('Custom label slot')
    await expect(descriptionEm).toHaveTextContent('Custom description slot')
  }
}
export const CheckboxTestStates: Story = {
  name: 'Тест: Состояния disabled, readonly, focus, loading и indeterminate',
  render: () => ({
    components: { D1Checkbox },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Checkbox label="Disabled" disabled />
          <D1Checkbox label="Readonly" readonly />
          <D1Checkbox label="Focus" focus />
          <D1Checkbox label="Loading boolean" loading :modelValue="true" />
          <D1Checkbox label="Loading object" :loading="{ visible: true, circular: true }" :modelValue="true" />
          <D1Checkbox label="Indeterminate" indeterminate :modelValue="true" />
          <D1Checkbox label="Disabled with forceShowMessage" disabled forceShowMessage helperMessage="Forced message" />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-checkbox')
    await expect(items.length).toBe(7)

    const readonlyInput = items[1].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(readonlyInput).toHaveAttribute('aria-readonly', 'true')
    await expect(readonlyInput?.checked).toBe(false)

    if (readonlyInput) {
      await userEvent.click(readonlyInput)
    }
    await expect(readonlyInput?.checked).toBe(false)

    await expect(items[3].querySelector('.d1-checkbox__loading')).toBeInTheDocument()
    const loadingInput = items[3].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(loadingInput).toHaveAttribute('aria-disabled', 'true')
    await expect(loadingInput?.checked).toBe(true)
    if (loadingInput) {
      await userEvent.click(loadingInput)
    }
    await expect(loadingInput?.checked).toBe(true)

    await expect(items[4].querySelector('.d1-checkbox__loading')).toBeInTheDocument()
    await expect(items[6]).toHaveTextContent('Forced message')
  }
}
export const CheckboxTestSelected: Story = {
  name: 'Тест: Синхронизация selected, modelSelected и valueVariant',
  render: () => ({
    components: { D1Checkbox },
    setup() {
      return {
        selectedValue: ref('alpha'),
        modelSelectedValue: ref('first')
      }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">Selected: {{ selectedValue }} | ModelSelected: {{ modelSelectedValue }}</div>
          <D1Checkbox
            v-model:selected="selectedValue"
            name="group-test"
            valueVariant="alpha"
            valueVariantHide="none"
            label="Alpha"
          />
          <D1Checkbox
            v-model:selected="selectedValue"
            name="group-test"
            valueVariant="beta"
            valueVariantHide="none"
            label="Beta"
          />
          <D1Checkbox
            v-model:modelSelected="modelSelectedValue"
            name="group-model-test"
            valueVariant="first"
            valueVariantHide="0"
            label="First"
          />
          <D1Checkbox
            v-model:modelSelected="modelSelectedValue"
            name="group-model-test"
            valueVariant="second"
            valueVariantHide="0"
            label="Second"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const card = canvasElement.querySelector('.wiki-storybook-card')
    const inputs = canvasElement.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')
    const hiddenInputs = canvasElement.querySelectorAll<HTMLInputElement>('input[type="hidden"]')

    await expect(inputs[0].checked).toBe(true)
    await expect(inputs[1].checked).toBe(false)
    await expect(inputs[2].checked).toBe(true)
    await expect(inputs[3].checked).toBe(false)
    await expect(hiddenInputs[0].value).toBe('none')
    await expect(card).toHaveTextContent('Selected: alpha | ModelSelected: first')

    await userEvent.click(inputs[1])
    await waitFor(async () => {
      await expect(inputs[0].checked).toBe(false)
      await expect(inputs[1].checked).toBe(true)
      await expect(card).toHaveTextContent('Selected: beta | ModelSelected: first')
    })

    await userEvent.click(inputs[3])
    await waitFor(async () => {
      await expect(inputs[2].checked).toBe(false)
      await expect(inputs[3].checked).toBe(true)
      await expect(card).toHaveTextContent('Selected: beta | ModelSelected: second')
    })

    await userEvent.click(inputs[1])
    await waitFor(async () => {
      await expect(inputs[1].checked).toBe(false)
      await expect(card).toHaveTextContent('Selected: none | ModelSelected: second')
    })
  }
}
export const CheckboxTestLayoutAndBoundaries: Story = {
  name: 'Тест: Компоновка, числовой ноль, иконки и HTML-сообщения',
  render: () => ({
    components: { D1Checkbox },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Checkbox :label="0" :description="0" :modelValue="false" />
          <D1Checkbox label="Inline" :block="false" :itemCenter="false" description="Top aligned" />
          <D1Checkbox label="Required" required validationMessage="Validation failed" />
          <D1Checkbox label="Warning" warningMessage="Check this setting" />
          <D1Checkbox label="HTML helper" hasHtmlCode helperMessage="Helper <strong>bold</strong> text" />
          <D1Checkbox label="Object icon" :iconCheckbox="{ value: 'verified' }" :modelValue="true" />
          <D1Checkbox helperMessage="Standalone message without label" />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-checkbox')
    await expect(items.length).toBe(7)

    await expect(items[0].querySelector('.d1-checkbox__label')).toHaveTextContent('0')
    await expect(items[0].querySelector('.d1-checkbox__description')).toHaveTextContent('0')
    await expect(items[0].querySelector<HTMLInputElement>('input[type="checkbox"]')?.checked).toBe(false)

    await expect(items[1]).not.toHaveClass('d1-checkbox--block')
    await expect(items[1]).not.toHaveClass('d1-checkbox--itemCenter')

    const requiredInput = items[2].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[2]).toHaveClass('d1-checkbox--required')
    await expect(requiredInput).toHaveAttribute('aria-invalid', 'true')
    await expect(items[2]).toHaveTextContent('Validation failed')

    await expect(items[3]).toHaveTextContent('Check this setting')

    await expect(items[4].querySelector('strong')).toHaveTextContent('bold')
    await expect(items[6].querySelector('.d1-checkbox__label')).toBeNull()
    await expect(items[6].querySelector('.d1-checkbox__info')).toHaveTextContent('Standalone message without label')
  }
}
export const CheckboxTestCombinationsAndAttributes: Story = {
  name: 'Тест: Комбинированные состояния, ARIA-атрибуты, adaptive и числовой valueVariant',
  render: () => ({
    components: { D1Checkbox },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Checkbox
            label="Disabled + Selected"
            disabled
            selected="yes"
            valueVariant="yes"
          />
          <D1Checkbox
            label="Readonly + Focus"
            readonly
            focus
            :modelValue="true"
          />
          <D1Checkbox
            label="Adaptive Right Always"
            adaptive="rightAlways"
            labelId="story-cb-label"
            description="Accessible description"
            descriptionId="story-cb-desc"
            :tabindex="1"
            :inputAttrs="{ 'data-custom': 'checkbox-input' }"
          />
          <D1Checkbox
            label="Zero Variant"
            :valueVariant="0"
            :modelValue="true"
            :iconCheckbox="null"
          />
          <D1Checkbox
            label="Custom Indeterminate"
            indeterminate
            iconIndeterminate="close"
            :modelValue="true"
          />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-checkbox')
    await expect(items.length).toBe(5)

    const disabledInput = items[0].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[0]).toHaveClass('d1-checkbox--disabled')
    await expect(disabledInput?.checked).toBe(true)
    await expect(disabledInput?.disabled).toBe(true)

    const readonlyInput = items[1].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[1]).toHaveClass('d1-checkbox--focus')
    await expect(readonlyInput).toHaveAttribute('aria-readonly', 'true')
    await expect(readonlyInput?.checked).toBe(true)

    const adaptiveInput = items[2].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(items[2]).toHaveClass('d1-checkbox--adaptive--rightAlways')
    await expect(adaptiveInput).toHaveAttribute('aria-labelledby', 'story-cb-label')
    await expect(adaptiveInput).toHaveAttribute('aria-describedby', 'story-cb-desc')
    await expect(adaptiveInput).toHaveAttribute('tabindex', '1')
    await expect(adaptiveInput).toHaveAttribute('data-custom', 'checkbox-input')

    const zeroInput = items[3].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(zeroInput?.checked).toBe(true)
    await expect(zeroInput?.value).toBe('0')

    const indeterminateInput = items[4].querySelector<HTMLInputElement>('input[type="checkbox"]')
    await expect(indeterminateInput?.checked).toBe(true)
    await expect(indeterminateInput?.indeterminate).toBe(true)
    await expect(indeterminateInput).toHaveAttribute('aria-checked', 'mixed')
  }
}
// :story-items [!] System label / Системная метка
