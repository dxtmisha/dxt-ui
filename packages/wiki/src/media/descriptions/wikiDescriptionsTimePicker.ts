import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for TimePicker properties
 *
 * Описания свойств компонента TimePicker
 */
export const wikiDescriptionsTimePicker: StorybookComponentsDescriptionItem = {
  name: 'TimePicker',
  description: {
    en: 'Time selection panel with a clock dial, keyboard input and confirmation',
    ru: 'Панель выбора времени с циферблатом, вводом с клавиатуры и подтверждением'
  },
  possibilities: {
    en: [
      'draft, confirm and cancel flow with a string value',
      'clock dial and keyboard input modes',
      '12 and 24 hour formats, optional seconds',
      'min, max and minuteStep restrictions'
    ],
    ru: [
      'черновик, подтверждение и отмена со строковым значением',
      'режимы циферблата и ввода с клавиатуры',
      '12- и 24-часовой форматы, опциональные секунды',
      'ограничения min, max и minuteStep'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { TimePickerExpose } from \'@dxtmisha/constructor/TimePicker\''
  ],
  render: `
    <div style="max-width: 320px;">
      <DesignComponent v-bind="args" locale="en-US"/>
    </div>
    
  `,
  play: `
const component = canvasElement.querySelector('.design-component')
await expect(component).toBeInTheDocument()
await expect(canvasElement.querySelectorAll('[data-view]').length).toBeGreaterThan(1)
    
  `,
  stories: [
    {
      id: 'TimePickerHourFormat',
      name: {
        en: 'Hour format',
        ru: 'Формат часов'
      },
      propsName: ['hourFormat', 'locale'],
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent model-value="15:30" hour-format="12" locale="en-US" class="test-twelve"/>
          <DesignComponent model-value="15:30" hour-format="24" locale="en-US" class="test-twenty-four"/>
        </div>
      
      `,
      play: `
const canvas = within(canvasElement.querySelector('.test-twelve') as HTMLElement)
await expect(canvas.getByRole('button', { name: 'Hour: 03' })).toBeInTheDocument()
await expect(canvas.getByText('PM')).toBeInTheDocument()
const other = within(canvasElement.querySelector('.test-twenty-four') as HTMLElement)
await expect(other.getByRole('button', { name: 'Hour: 15' })).toBeInTheDocument()
await expect(other.queryByText('PM')).not.toBeInTheDocument()
      
      `
    },
    {
      id: 'TimePickerShowSeconds',
      name: {
        en: 'Seconds',
        ru: 'Секунды'
      },
      propsName: ['showSeconds'],
      template: `
<div style="max-width: 320px;">
          <DesignComponent model-value="08:15:30" hour-format="24" show-seconds/>
        </div>
      
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByRole('button', { name: 'Second: 30' })).toBeInTheDocument()
      
      `
    },
    {
      id: 'TimePickerLimits',
      name: {
        en: 'Restrictions',
        ru: 'Ограничения'
      },
      propsName: ['min', 'max', 'minuteStep'],
      template: `
<div style="max-width: 320px;">
          <DesignComponent model-value="10:00" hour-format="24" min="09:00" max="11:00" minute-step="15"/>
        </div>
      
      `,
      play: `
const disabled = canvasElement.querySelectorAll('[role="slider"] [aria-disabled="true"], [role="slider"] [class*="--disabled"]')
await expect(disabled.length).toBeGreaterThan(0)
      
      `
    },
    {
      id: 'TimePickerInputMode',
      name: {
        en: 'Keyboard input',
        ru: 'Ввод с клавиатуры'
      },
      propsName: ['inputMode', 'allowInput'],
      template: `
<div style="max-width: 320px;">
          <DesignComponent model-value="10:15" hour-format="24" input-mode/>
        </div>
      
      `,
      play: `
const canvas = within(canvasElement)
const hour = canvas.getByRole('spinbutton', { name: 'Hour' })
await userEvent.clear(hour)
await userEvent.type(hour, '18')
await expect(hour).toHaveValue('18')
await expect(canvas.getByRole('spinbutton', { name: 'Minute' })).toHaveFocus()
      
      `
    },
    {
      id: 'TimePickerEventConfirm',
      name: {
        en: 'confirm and cancel events',
        ru: 'События confirm и cancel'
      },
      setup: `
      const selected: Ref<string | undefined> = ref('10:15')
      const status: Ref<string> = ref('ready')

      const onConfirm = (value: string | undefined): void => {
        status.value = 'confirm:' + value
      }

      const onCancel = (): void => {
        status.value = 'cancel'
      }

      return { selected, status, onConfirm, onCancel }
      
      `,
      template: `
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <DesignComponent
            v-model="selected"
            hour-format="24"
            @confirm="onConfirm"
            @cancel="onCancel"
          />
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
      `,
      play: `
const canvas = within(canvasElement)
const card = canvasElement.querySelector('.wiki-storybook-card')
await userEvent.click(canvas.getByRole('button', { name: 'OK' }))
await expect(card).toHaveTextContent('confirm:10:15')
await userEvent.click(canvas.getByRole('button', { name: 'Cancel' }))
await expect(card).toHaveTextContent('cancel')
      
      `
    },
    {
      id: 'TimePickerExposedMethods',
      name: {
        en: 'Exposed methods',
        ru: 'Экспортируемые методы'
      },
      setup: `
      const timePickerReference: Ref<TimePickerExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const setTime = (): void => {
        timePickerReference.value?.setValue('21:45')
      }

      const readTime = (): void => {
        readout.value = String(timePickerReference.value?.getValue())
      }

      return { timePickerReference, readout, setTime, readTime }
      
      `,
      template: `
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="setTime">setValue</button>
            <button class="wiki-storybook-button" @click="readTime">getValue</button>
          </div>
          <DesignComponent ref="timePickerReference" hour-format="24"/>
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
      `,
      play: `
const canvas = within(canvasElement)
const card = canvasElement.querySelector('.wiki-storybook-card')
await userEvent.click(canvas.getByRole('button', { name: 'setValue' }))
await userEvent.click(canvas.getByRole('button', { name: 'getValue' }))
await expect(card).toHaveTextContent('21:45')
      
      `
    },
    {
      id: 'TimePickerTestStates',
      name: {
        en: 'Test: Disabled, readonly and hidden parts',
        ru: 'Тест: Отключённое, только чтение и скрытые части'
      },
      propsName: ['disabled', 'readonly', 'label', 'showActions', 'showHeader', 'allowInput'],
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent model-value="10:00" hour-format="24" disabled class="test-disabled"/>
          <DesignComponent model-value="10:00" hour-format="24" readonly class="test-readonly"/>
          <DesignComponent
            label="Departure"
            hour-format="24"
            orientation="horizontal"
            :show-actions="false"
            :allow-input="false"
            class="test-bare"
          />
          <DesignComponent :show-header="false" hour-format="24" class="test-headless"/>
        </div>
      
      `,
      play: `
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
      
      `
    },
    {
      id: 'TimePickerTestAutoConfirm',
      name: {
        en: 'Test: autoConfirm after the last dial pick',
        ru: 'Тест: autoConfirm после последнего выбора на циферблате'
      },
      propsName: ['autoConfirm'],
      setup: `
      const status: Ref<string> = ref('ready')

      const onConfirm = (value: string | undefined): void => {
        status.value = String(value)
      }

      return { status, onConfirm }
      
      `,
      template: `
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <DesignComponent model-value="10:15" hour-format="24" auto-confirm @confirm="onConfirm"/>
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByRole('button', { name: 'Minute: 15' }))
canvas.getByRole('slider').focus()
await userEvent.keyboard('{ArrowRight}{Enter}')
await expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('10:16')
      
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'TimePicker'} type={'timePicker'}/>

<StorybookDescriptions componentName={'TimePicker'} type={'hourFormat'}/>
<Canvas of={Component.TimePickerHourFormat}/>

<StorybookDescriptions componentName={'TimePicker'} type={'showSeconds'}/>
<Canvas of={Component.TimePickerShowSeconds}/>

<StorybookDescriptions componentName={'TimePicker'} type={'limits'}/>
<Canvas of={Component.TimePickerLimits}/>

<StorybookDescriptions componentName={'TimePicker'} type={'inputMode'}/>
<Canvas of={Component.TimePickerInputMode}/>
    `,
    events: `
<StorybookDescriptions componentName={'TimePicker'} type={'event.confirm'}/>
<Canvas of={Component.TimePickerEventConfirm}/>
    `,
    expose: `
<StorybookDescriptions componentName={'TimePicker'} type={'expose'}/>
<Canvas of={Component.TimePickerExposedMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'header'}/>

<StorybookDescriptions componentName={'Slot'} type={'footer'}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <TimePicker model-value="10:15" />
      </div>
    
    `,
    description: 'Time selection panel with a clock dial, keyboard input and confirmation. The value is a HH:mm or HH:mm:ss string.',
    hide: true
  }
}
