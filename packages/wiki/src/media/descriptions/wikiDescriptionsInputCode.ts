import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for InputCode component
 *
 * Описания свойств компонента InputCode
 */
export const wikiDescriptionsInputCode: StorybookComponentsDescriptionItem = {
  name: 'InputCode',
  description: {
    en: 'A validation code input component designed for OTP (One-Time Passwords) or SMS verification codes',
    ru: 'Компонент ввода проверочного кода, предназначенный для OTP (одноразовых паролей) или SMS-кодов подтверждения'
  },
  possibilities: {
    en: [
      'cell-by-cell coordinated code entry with paste distribution',
      'customizable and reactive code length (length property)',
      'support for success, warning, validation, loading, hide, disabled, and skeleton states',
      'custom #label slot and accessible ARIA group bindings',
      'programmatic expose API (getValue, set, reset, focus)'
    ],
    ru: [
      'скоординированный посимвольный ввод кода с распределением при вставке',
      'настраиваемая и реактивная длина кода (свойство length)',
      'поддержка состояний success, warning, validation, loading, hide, disabled и skeleton',
      'пользовательский слот #label и корректные ARIA-привязки группы',
      'программный expose API (getValue, set, reset, focus)'
    ]
  },
  render: `
    <DesignComponent v-bind="args"/>
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(component).toHaveAttribute('role', 'group')
const inputs = canvasElement.querySelectorAll('input:not([type="hidden"])')
await expect(inputs.length).toBe(4)
await expect(component?.contains(document.activeElement)).toBe(false)
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { InputCodeExpose } from \'@dxtmisha/constructor/InputCode\''
  ],
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'InputCodeVModel',
      name: {
        en: 'Two-way binding (v-model)',
        ru: 'Двусторонняя привязка (v-model)'
      },
      setup: `
      const codeValue = ref('1234')
      return { codeValue }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <span data-testid="input-code-vmodel-value">Current value: {{ codeValue }}</span>
            <button type="button" class="wiki-storybook-button" @click="codeValue = '4321'">Set 4321</button>
            <button type="button" class="wiki-storybook-button wiki-storybook-button-warning" @click="codeValue = ''">Clear</button>
          </div>
          <DesignComponent
            v-model="codeValue"
            label="Code input"
          />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await step('Reflects initial v-model value in inputs without stealing focus', async () => {
  const component = canvasElement.querySelector('.design-component')
  const inputs = canvasElement.querySelectorAll('input')
  await expect(inputs.length).toBe(4)
  await expect((inputs[0] as HTMLInputElement).value).toBe('1')
  await expect((inputs[3] as HTMLInputElement).value).toBe('4')
  await expect(component?.contains(document.activeElement)).toBe(false)
})
await step('Updates inputs when v-model changes externally', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Set 4321' }))
  await waitFor(async () => {
    const inputs = canvasElement.querySelectorAll('input')
    await expect(canvas.getByTestId('input-code-vmodel-value')).toHaveTextContent('Current value: 4321')
    await expect((inputs[0] as HTMLInputElement).value).toBe('4')
    await expect((inputs[3] as HTMLInputElement).value).toBe('1')
  })
  await userEvent.click(canvas.getByRole('button', { name: 'Clear' }))
  await waitFor(async () => {
    const inputs = canvasElement.querySelectorAll('input')
    await expect(canvas.getByTestId('input-code-vmodel-value')).toHaveTextContent('Current value:')
    await expect((inputs[0] as HTMLInputElement).value).toBe('')
  })
})
      `
    },
    {
      id: 'InputCodeLabelSlot',
      name: {
        en: 'Custom label slot (#label)',
        ru: 'Пользовательский слот метки (#label)'
      },
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            data-testid="input-code-slot-only"
            label-id="input-code-slot-only-label"
            helper-id="input-code-slot-only-helper"
            helper-message="Linked via aria-labelledby and aria-describedby"
          >
            <template #label>
              <span>Custom <strong>Slotted</strong> Verification Code</span>
            </template>
          </DesignComponent>
          <DesignComponent
            data-testid="input-code-slot-combined"
            label="Prefix: "
            label-id="input-code-slot-combined-label"
          >
            <template #label>
              <span>Combined Label Slot</span>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const slotOnlyGroup = canvasElement.querySelector('[data-testid="input-code-slot-only"]')
await expect(slotOnlyGroup).toHaveAttribute('role', 'group')
await expect(slotOnlyGroup).toHaveAttribute('aria-labelledby', 'input-code-slot-only-label')
await expect(slotOnlyGroup).toHaveAttribute('aria-describedby', 'input-code-slot-only-helper')
await expect(slotOnlyGroup?.querySelector('#input-code-slot-only-label strong')).toHaveTextContent('Slotted')

const slotCombinedGroup = canvasElement.querySelector('[data-testid="input-code-slot-combined"]')
await expect(slotCombinedGroup).toHaveAttribute('aria-labelledby', 'input-code-slot-combined-label')
await expect(slotCombinedGroup?.querySelector('#input-code-slot-combined-label')).toHaveTextContent('Prefix: Combined Label Slot')
      `
    },
    {
      id: 'InputCodeSkeleton',
      name: {
        en: 'Skeleton',
        ru: 'Скелетон'
      },
      components: ['Skeleton'],
      template: `
        <DesignSkeleton :active="true" style="max-width:320px">
          <DesignComponent
            isSkeleton
            label="Loading field"
            helperMessage="This field is loading..."
          />
        </DesignSkeleton>
      `,
      play: `
const inputs = canvasElement.querySelectorAll('input')
await expect(inputs.length).toBe(4)
const group = canvasElement.querySelector('[role="group"]')
await expect(group).toBeInTheDocument()
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor-level QA only, NEVER in documentation)
    // =========================================================================
    {
      id: 'InputCodeTestStatesAndValidation',
      name: {
        en: 'Test: States, validation, warning, loading, hide, disabled, attrs and match',
        ru: 'Тест: Состояния, валидация, предупреждение, загрузка, скрытие, отключение, атрибуты и фильтр'
      },
      propsName: [
        'validation',
        'validationMessage',
        'validationId',
        'warning',
        'warningMessage',
        'warningId',
        'helperMessage',
        'helperId',
        'hasHtmlCode',
        'success',
        'loading',
        'disabled',
        'forceShowMessage',
        'hide',
        'match',
        'inputMode',
        'autocomplete',
        'placeholder',
        'name',
        'labelId',
        'itemAttrs',
        'fieldLabelAttrs',
        'fieldMessageAttrs'
      ],
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            data-testid="input-code-test-validation"
            label="Verification"
            label-id="input-code-test-label-id"
            :validation="true"
            validation-message="<strong>Incorrect</strong> code"
            validation-id="input-code-test-validation-id"
            :has-html-code="true"
            helper-message="Enter 4 digits"
            helper-id="input-code-test-helper-id"
            :field-label-attrs="{ 'data-label-custom': 'yes' }"
            :field-message-attrs="{ 'data-message-custom': 'yes' }"
          />
          <DesignComponent
            data-testid="input-code-test-warning"
            label="Warning state"
            :warning="true"
            warning-message="2 attempts remaining"
            warning-id="input-code-test-warning-id"
          />
          <DesignComponent
            data-testid="input-code-test-success"
            label="Confirmed"
            value="1234"
            :success="true"
            :loading="true"
          />
          <DesignComponent
            data-testid="input-code-test-loading-only"
            :loading="true"
            helper-message="Verifying without label"
          />
          <DesignComponent
            data-testid="input-code-test-disabled"
            label="Locked"
            :disabled="true"
            :force-show-message="true"
            helper-message="Temporarily locked"
          />
          <DesignComponent
            data-testid="input-code-test-alpha"
            :hide="true"
            :match="/[a-zA-Z0-9]/"
            input-mode="text"
            autocomplete="off"
            placeholder="A"
            name="pin"
            :item-attrs="{ 'data-item-custom': 'yes' }"
          />
        </div>
      `,
      play: `
const validationGroup = canvasElement.querySelector('[data-testid="input-code-test-validation"]')
await expect(validationGroup).toHaveAttribute('role', 'group')
await expect(validationGroup).toHaveAttribute('aria-labelledby', 'input-code-test-label-id')
await expect(validationGroup).toHaveAttribute('aria-describedby', 'input-code-test-helper-id input-code-test-validation-id')
await expect(validationGroup).toHaveClass('design-component--validation')
await expect(validationGroup?.querySelector('input')).toHaveAttribute('aria-invalid', 'true')
await expect(validationGroup?.querySelector('[data-label-custom="yes"]')).toBeInTheDocument()
await expect(validationGroup?.querySelector('[data-message-custom="yes"] strong')).toHaveTextContent('Incorrect')

const warningGroup = canvasElement.querySelector('[data-testid="input-code-test-warning"]')
await expect(warningGroup).toHaveAttribute('aria-describedby', 'input-code-test-warning-id')
await expect(warningGroup).toHaveTextContent('2 attempts remaining')

const loadingOnlyGroup = canvasElement.querySelector('[data-testid="input-code-test-loading-only"]')
await expect(loadingOnlyGroup).not.toHaveAttribute('aria-labelledby')
await expect(loadingOnlyGroup).toHaveTextContent('Verifying without label')

const disabledGroup = canvasElement.querySelector('[data-testid="input-code-test-disabled"]')
await expect(disabledGroup?.querySelector('input')).toHaveAttribute('aria-disabled', 'true')
await expect(disabledGroup).toHaveTextContent('Temporarily locked')

const alphaGroup = canvasElement.querySelector('[data-testid="input-code-test-alpha"]')
const alphaInputs = alphaGroup?.querySelectorAll('input')
const firstAlphaInput = alphaInputs?.[0] as HTMLInputElement
await expect(firstAlphaInput).toHaveAttribute('inputmode', 'text')
await expect(firstAlphaInput).toHaveAttribute('autocomplete', 'off')
await expect(alphaGroup?.querySelector('[data-item-custom="yes"]')).toBeInTheDocument()

await step('Filters disallowed symbols via match regex and updates hidden form input', async () => {
  await userEvent.click(firstAlphaInput)
  await userEvent.keyboard('!A9')
  await waitFor(async () => {
    await expect((alphaInputs?.[0] as HTMLInputElement).value).toBe('A')
    await expect((alphaInputs?.[1] as HTMLInputElement).value).toBe('9')
    const hiddenInput = alphaGroup?.querySelector('input[type="hidden"][name="pin"]') as HTMLInputElement | null
    await expect(hiddenInput).toBeInTheDocument()
    await expect(hiddenInput?.value).toBe('A9')
    await expect(firstAlphaInput).not.toHaveAttribute('name')
  })
})
      `
    },
    {
      id: 'InputCodeTestLengthAndExpose',
      name: {
        en: 'Test: Dynamic length, single model emit, input event and expose API',
        ru: 'Тест: Динамическая длина, одиночный эмит модели, событие input и expose API'
      },
      propsName: ['length', 'modelValue', 'value'],
      setup: `
      const codeReference = ref<InputCodeExpose | null>(null)
      const currentLength = ref<number>(6)
      const modelCode = ref<string>('')
      const modelEmitCount = ref<number>(0)
      const latestInput = ref<string>('')
      const readValue = ref<string>('')
      const onUpdateModelValue = (value: string) => {
        modelCode.value = value
        modelEmitCount.value += 1
      }
      const onInput = (value: string) => {
        latestInput.value = value
      }
      const callSet = () => {
        codeReference.value?.set('654321')
        readValue.value = codeReference.value?.getValue() ?? ''
      }
      const callExternalUpdate = () => {
        modelCode.value = '112233'
      }
      const callReset = () => {
        codeReference.value?.reset()
        readValue.value = codeReference.value?.getValue() ?? ''
      }
      const callFocus = () => {
        codeReference.value?.toFocus()
      }
      return {
        codeReference,
        currentLength,
        modelCode,
        modelEmitCount,
        latestInput,
        readValue,
        onUpdateModelValue,
        onInput,
        callSet,
        callExternalUpdate,
        callReset,
        callFocus
      }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="callSet">Set 654321</button>
            <button type="button" class="wiki-storybook-button" @click="currentLength = 4">Length 4</button>
            <button type="button" class="wiki-storybook-button" @click="currentLength = 6">Length 6</button>
            <button type="button" class="wiki-storybook-button" @click="callExternalUpdate">External 112233</button>
            <button type="button" class="wiki-storybook-button" @click="callReset">Reset</button>
            <button type="button" class="wiki-storybook-button" @click="callFocus">Focus</button>
          </div>
          <span data-testid="input-code-test-expose-read">{{ readValue }}</span>
          <span data-testid="input-code-test-input-log">{{ latestInput }}</span>
          <span data-testid="input-code-test-emit-count">{{ modelEmitCount }}</span>
          <DesignComponent
            ref="codeReference"
            :model-value="modelCode"
            :length="currentLength"
            label="Security PIN"
            @update:model-value="onUpdateModelValue"
            @input="onInput"
          />
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvasElement.querySelectorAll('input').length).toBe(6)

await step('Calls expose set and verifies getValue, DOM, input event and single model emit', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Set 654321' }))
  await waitFor(async () => {
    const inputs = canvasElement.querySelectorAll('input')
    await expect((inputs[0] as HTMLInputElement).value).toBe('6')
    await expect((inputs[5] as HTMLInputElement).value).toBe('1')
    await expect(canvas.getByTestId('input-code-test-expose-read')).toHaveTextContent('654321')
    await expect(canvas.getByTestId('input-code-test-input-log')).toHaveTextContent('654321')
    await expect(canvas.getByTestId('input-code-test-emit-count')).toHaveTextContent('1')
  })
})

await step('Switches length dynamically between 4 and 6 preserving values without stealing focus', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Length 4' }))
  await waitFor(async () => {
    const inputs = canvasElement.querySelectorAll('input')
    await expect(inputs.length).toBe(4)
    await expect((inputs[0] as HTMLInputElement).value).toBe('6')
    await expect((inputs[3] as HTMLInputElement).value).toBe('3')
  })
  await userEvent.click(canvas.getByRole('button', { name: 'Length 6' }))
  await waitFor(async () => {
    const inputs = canvasElement.querySelectorAll('input')
    await expect(inputs.length).toBe(6)
    await expect((inputs[4] as HTMLInputElement).value).toBe('2')
    await expect((inputs[5] as HTMLInputElement).value).toBe('1')
  })
})

await step('Applies external model update without reverse model emit', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'External 112233' }))
  await waitFor(async () => {
    const inputs = canvasElement.querySelectorAll('input')
    await expect((inputs[0] as HTMLInputElement).value).toBe('1')
    await expect((inputs[5] as HTMLInputElement).value).toBe('3')
    await expect(canvas.getByTestId('input-code-test-emit-count')).toHaveTextContent('1')
  })
})

await step('Resets, focuses and emits once per typed digit', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Reset' }))
  await waitFor(async () => {
    const inputs = canvasElement.querySelectorAll('input')
    await expect((inputs[0] as HTMLInputElement).value).toBe('')
    await expect(canvas.getByTestId('input-code-test-expose-read')).toHaveTextContent('')
  })
  await userEvent.click(canvas.getByRole('button', { name: 'Focus' }))
  const inputs = canvasElement.querySelectorAll('input')
  await expect(document.activeElement).toBe(inputs[0])
  await userEvent.keyboard('73')
  await waitFor(async () => {
    await expect((inputs[0] as HTMLInputElement).value).toBe('7')
    await expect((inputs[1] as HTMLInputElement).value).toBe('3')
    await expect(canvas.getByTestId('input-code-test-emit-count')).toHaveTextContent('4')
  })
})
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'InputCode'} type={'inputCode'}/>

<StorybookDescriptions componentName={'Value'} type={'v-model'}/>
<Canvas of={Component.InputCodeVModel}/>

<StorybookDescriptions componentName={'Style'} type={'isSkeleton'}/>
<Canvas of={Component.InputCodeSkeleton}/>
    `,
    events: `
<StorybookDescriptions componentName={'InputCode'} type={'events'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Expose'} type={'getValue'}/>
<StorybookDescriptions componentName={'Expose'} type={'set'}/>
<StorybookDescriptions componentName={'Expose'} type={'reset'}/>
<StorybookDescriptions componentName={'Expose'} type={'focus'}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'label'} />
<Canvas of={Component.InputCodeLabelSlot}/>
    `
  },
  ai: {
    description: `
A verification code input component designed for OTP (One-Time Password) entry.
Coordinates multiple sub-input cells (InputCodeItem), managing active focus transitions without stealing focus on mount.
Supports reactive length, success, warning, validation, loading, #label slot, match regex, expose methods, and standard model bindings.
    `
  }
}
