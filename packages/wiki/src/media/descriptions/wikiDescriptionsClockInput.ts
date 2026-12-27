import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ClockInput component
 *
 * Описания свойств компонента ClockInput
 */
export const wikiDescriptionsClockInput: StorybookComponentsDescriptionItem = {
  name: 'ClockInput',
  description: {
    en: 'Time row with hours, minutes and seconds as fields or buttons',
    ru: 'Строка времени с часами, минутами и секундами в виде полей или кнопок'
  },
  possibilities: {
    en: [
      'numeric fields with captions or unit buttons',
      '12 and 24 hour formats, optional seconds',
      'keyboard entry with arrows and Enter',
      'min, max and minuteStep restrictions'
    ],
    ru: [
      'числовые поля с подписями или кнопки единиц',
      '12- и 24-часовой форматы, опциональные секунды',
      'ввод с клавиатуры со стрелками и Enter',
      'ограничения min, max и minuteStep'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { ClockInputExpose } from \'@dxtmisha/constructor/ClockInput\''
  ],
  render: `
    <DesignComponent v-bind="args"/>
  `,
  play: `
await expect(canvasElement.querySelector('.design-component')).toBeInTheDocument()
await expect(canvasElement.querySelectorAll('[data-view]').length).toBeGreaterThan(1)
  `,
  stories: [
    {
      id: 'ClockInputVModel',
      name: {
        en: 'Two-way binding (v-model)',
        ru: 'Двусторонняя привязка (v-model)'
      },
      propsName: ['modelValue'],
      setup: `
      const time: Ref<string | undefined> = ref('10:15')

      return { time }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ time }}</div>
          <DesignComponent v-model="time" hour-format="24"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const hour = canvas.getByRole('spinbutton', { name: 'Hour' })
await userEvent.clear(hour)
await userEvent.type(hour, '18')
await expect(canvas.getByRole('spinbutton', { name: 'Minute' })).toHaveFocus()
await expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('18:15')
      `
    },
    {
      id: 'ClockInputHourFormat',
      name: {
        en: 'Hour format',
        ru: 'Формат часов'
      },
      propsName: ['hourFormat', 'locale', 'period'],
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent model-value="15:30" hour-format="12" class="test-twelve"/>
          <DesignComponent model-value="15:30" hour-format="24" class="test-twenty-four"/>
        </div>
      `,
      play: `
const twelve = within(canvasElement.querySelector('.test-twelve') as HTMLElement)
await expect(twelve.getByRole('spinbutton', { name: 'Hour' })).toHaveValue('03')
const full = within(canvasElement.querySelector('.test-twenty-four') as HTMLElement)
await expect(full.getByRole('spinbutton', { name: 'Hour' })).toHaveValue('15')
      `
    },
    {
      id: 'ClockInputShowSeconds',
      name: {
        en: 'Seconds',
        ru: 'Секунды'
      },
      propsName: ['showSeconds'],
      template: `
        <DesignComponent model-value="08:15:30" hour-format="24" show-seconds/>
      `,
      play: `
const canvas = within(canvasElement)
await expect(canvas.getByRole('spinbutton', { name: 'Second' })).toHaveValue('30')
      `
    },
    {
      id: 'ClockInputMode',
      name: {
        en: 'Button mode',
        ru: 'Режим кнопок'
      },
      propsName: ['mode', 'view'],
      template: `
        <DesignComponent model-value="10:15" hour-format="24" mode="button"/>
      `,
      play: `
const canvas = within(canvasElement)
const minute = canvas.getByRole('button', { name: 'Minute: 15' })
await userEvent.click(minute)
await expect(minute).toHaveAttribute('aria-pressed', 'true')
      `
    },
    {
      id: 'ClockInputLimits',
      name: {
        en: 'Restrictions',
        ru: 'Ограничения'
      },
      propsName: ['min', 'max', 'minuteStep'],
      template: `
        <DesignComponent model-value="08:00" hour-format="24" min="09:00" max="18:00" minute-step="15"/>
      `,
      play: `
const canvas = within(canvasElement)
const hour = canvas.getByRole('spinbutton', { name: 'Hour' })
await expect(hour).toHaveAttribute('aria-invalid', 'true')
await userEvent.clear(hour)
await userEvent.type(hour, '10')
await expect(hour).toHaveAttribute('aria-invalid', 'false')
      `
    },
    {
      id: 'ClockInputEvents',
      name: {
        en: 'Events',
        ru: 'События'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ status }}</div>
          <DesignComponent
            model-value="10:15"
            hour-format="24"
            @validity="onValidity"
            @enter="onEnter"
            @update:view="onView"
          />
        </div>
      `,
      play: `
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
      `
    },
    {
      id: 'ClockInputExposedMethods',
      name: {
        en: 'Exposed methods',
        ru: 'Экспортируемые методы'
      },
      setup: `
      const clockInputReference: Ref<ClockInputExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const focusMinute = (): void => {
        clockInputReference.value?.focus('minute')
      }

      const readValue = (): void => {
        readout.value = String(clockInputReference.value?.getValue())
      }

      return { clockInputReference, readout, focusMinute, readValue }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="focusMinute">focus</button>
            <button class="wiki-storybook-button" @click="readValue">getValue</button>
          </div>
          <DesignComponent ref="clockInputReference" model-value="21:45" hour-format="24"/>
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByRole('button', { name: 'getValue' }))
await expect(canvasElement.querySelector('.wiki-storybook-card')).toHaveTextContent('21:45')
await userEvent.click(canvas.getByRole('button', { name: 'focus' }))
await expect(canvas.getByRole('spinbutton', { name: 'Minute' })).toHaveFocus()
      `
    },
    {
      id: 'ClockInputTestStates',
      name: {
        en: 'Test: Disabled, readonly, label and captions',
        ru: 'Тест: Отключённое, только чтение, название и подписи'
      },
      propsName: ['disabled', 'readonly', 'label', 'textHour', 'mode'],
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent model-value="10:00" hour-format="24" disabled class="test-disabled"/>
          <DesignComponent model-value="10:00" hour-format="24" readonly class="test-readonly"/>
          <DesignComponent hour-format="24" label="Departure" text-hour="Hours" class="test-label"/>
          <DesignComponent hour-format="24" mode="button" class="test-empty"/>
        </div>
      `,
      play: `
const disabled = within(canvasElement.querySelector('.test-disabled') as HTMLElement)
await expect(disabled.getByRole('spinbutton', { name: 'Hour' })).toBeDisabled()
const readonly = within(canvasElement.querySelector('.test-readonly') as HTMLElement)
await expect(readonly.getByRole('spinbutton', { name: 'Hour' })).toHaveAttribute('readonly')
const label = canvasElement.querySelector('.test-label') as HTMLElement
await expect(label).toHaveAttribute('aria-label', 'Departure')
await expect(within(label).getByRole('spinbutton', { name: 'Hours' })).toHaveValue('')
const empty = within(canvasElement.querySelector('.test-empty') as HTMLElement)
await expect(empty.getByRole('button', { name: 'Hour: --' })).toBeInTheDocument()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'ClockInput'} type={'clockInput'}/>

<StorybookDescriptions componentName={'Value'} type={'v-model'}/>
<Canvas of={Component.ClockInputVModel}/>

<StorybookDescriptions componentName={'ClockInput'} type={'hourFormat'}/>
<Canvas of={Component.ClockInputHourFormat}/>

<StorybookDescriptions componentName={'ClockInput'} type={'showSeconds'}/>
<Canvas of={Component.ClockInputShowSeconds}/>

<StorybookDescriptions componentName={'ClockInput'} type={'mode'}/>
<Canvas of={Component.ClockInputMode}/>

<StorybookDescriptions componentName={'ClockInput'} type={'limits'}/>
<Canvas of={Component.ClockInputLimits}/>
    `,
    events: `
<StorybookDescriptions componentName={'Event'} type={'input'}/>

<StorybookDescriptions componentName={'ClockInput'} type={'event.updateView'}/>

<StorybookDescriptions componentName={'ClockInput'} type={'event.validity'}/>

<StorybookDescriptions componentName={'ClockInput'} type={'event.enter'}/>
<Canvas of={Component.ClockInputEvents}/>
    `,
    expose: `
<StorybookDescriptions componentName={'ClockInput'} type={'expose'}/>
<Canvas of={Component.ClockInputExposedMethods}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <DesignComponent model-value="10:15" hour-format="24"/>
      </div>
    `,
    description: 'Time row with hours, minutes and optional seconds as numeric fields or unit buttons. The value is a HH:mm or HH:mm:ss string.',
    hide: true
  }
}
