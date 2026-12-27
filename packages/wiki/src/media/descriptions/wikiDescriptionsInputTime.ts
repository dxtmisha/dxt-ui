import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for InputTime properties
 *
 * Описания свойств компонента InputTime
 */
export const wikiDescriptionsInputTime: StorybookComponentsDescriptionItem = {
  name: 'InputTime',
  description: {
    en: 'Form-ready time input combining Field validation, popup Window, and TimePicker',
    ru: 'Поле выбора времени для форм, объединяющее Field с валидацией, окно Window и TimePicker'
  },
  possibilities: {
    en: [
      'form registration, validation and hidden canonical value',
      'localized display of the time',
      'popup Window lifecycle with closeOnConfirm and autoConfirm',
      'combined Field, Window and focus expose API'
    ],
    ru: [
      'регистрация в Form, валидация и скрытое каноническое значение',
      'локализованное отображение времени',
      'жизненный цикл всплывающего окна с closeOnConfirm и autoConfirm',
      'объединённое expose API Field, Window и toFocus()'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { InputTimeExpose } from \'@dxtmisha/constructor/InputTime\''
  ],
  render: `
    <div style="max-width: 320px;">
      <DesignComponent
        v-bind="args"
        :label="args.label || 'Time'"
        locale="en-GB"
      />
    </div>
    
  `,
  play: `
const input = canvasElement.querySelector('input[type="text"]')
await expect(input).toBeInTheDocument()
await expect(input).toHaveAttribute('aria-haspopup', 'dialog')
    
  `,
  stories: [
    {
      id: 'InputTimeLimits',
      name: {
        en: 'Validation',
        ru: 'Валидация'
      },
      propsName: ['min', 'max', 'required', 'name'],
      template: `
<div style="max-width: 320px;">
          <DesignComponent name="office" model-value="10:30" label="Office hours" min="09:00" max="18:00" required locale="en-GB"/>
        </div>
      
      `,
      play: `
const hidden = canvasElement.querySelector('input[type="hidden"][name="office"]')
await expect(hidden).toHaveValue('10:30')
await expect(canvasElement.querySelector('input[type="text"]')).toHaveValue('10:30')
      
      `
    },
    {
      id: 'InputTimeShowSeconds',
      name: {
        en: 'Seconds',
        ru: 'Секунды'
      },
      propsName: ['showSeconds'],
      template: `
<div style="max-width: 320px;">
          <DesignComponent name="precise" model-value="08:15:30" label="Start" show-seconds locale="en-GB"/>
        </div>
      
      `,
      play: `
await expect(canvasElement.querySelector('input[type="text"]')).toHaveValue('08:15:30')
await expect(canvasElement.querySelector('input[type="hidden"]')).toHaveValue('08:15:30')
      
      `
    },
    {
      id: 'InputTimeEventConfirm',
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

      return { selected, status, onConfirm }
      
      `,
      template: `
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <DesignComponent v-model="selected" label="Departure" locale="en-GB" @confirm="onConfirm"/>
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      
      `,
      play: `
const input = canvasElement.querySelector('input[type="text"]')
await expect(input).toHaveValue('10:15')
      
      `
    },
    {
      id: 'InputTimeExposedMethods',
      name: {
        en: 'Exposed methods',
        ru: 'Экспортируемые методы'
      },
      setup: `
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
      
      `,
      template: `
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="readValue">getValue</button>
            <button class="wiki-storybook-button" @click="openPopup">toOpen</button>
          </div>
          <DesignComponent ref="inputTimeReference" model-value="14:00" label="Event time" locale="en-GB"/>
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      
      `,
      play: `
const canvas = within(canvasElement)
const card = canvasElement.querySelector('.wiki-storybook-card')
await userEvent.click(canvas.getByRole('button', { name: 'getValue' }))
await expect(card).toHaveTextContent('14:00')
      
      `
    },
    {
      id: 'InputTimeTestStatesAndForm',
      name: {
        en: 'Test: Disabled, readonly, hidden form input and closeOnConfirm false',
        ru: 'Тест: Disabled, readonly, скрытое поле формы и closeOnConfirm false'
      },
      propsName: ['disabled', 'readonly', 'name', 'closeOnConfirm'],
      template: `
<div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <DesignComponent name="readonlyTime" model-value="20:00" label="Readonly time" readonly :close-on-confirm="false" locale="en-GB"/>
          <DesignComponent label="Disabled time" disabled locale="en-GB"/>
        </div>
      
      `,
      play: `
const hidden = canvasElement.querySelector('input[type="hidden"][name="readonlyTime"]')
await expect(hidden).toHaveValue('20:00')
      
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'InputTime'} type={'inputTime'}/>

<StorybookDescriptions componentName={'InputTime'} type={'limits'}/>
<Canvas of={Component.InputTimeLimits}/>

<StorybookDescriptions componentName={'InputTime'} type={'showSeconds'}/>
<Canvas of={Component.InputTimeShowSeconds}/>
    `,
    events: `
<StorybookDescriptions componentName={'InputTime'} type={'event.confirm'}/>
<Canvas of={Component.InputTimeEventConfirm}/>
    `,
    expose: `
<StorybookDescriptions componentName={'InputTime'} type={'expose'}/>
<Canvas of={Component.InputTimeExposedMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'label'}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <InputTime label="Time" />
      </div>
    
    `,
    description: 'Form-ready time input combining Field, popup Window and TimePicker with a hidden HH:mm value.',
    hide: true
  }
}
