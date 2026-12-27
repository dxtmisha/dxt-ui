import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for InputDate properties
 *
 * Описания свойств компонента InputDate
 */
export const wikiDescriptionsInputDate: StorybookComponentsDescriptionItem = {
  name: 'InputDate',
  description: {
    en: 'Form-ready date and date-range input combining Field validation, popup Window, and DatePicker',
    ru: 'Поле выбора даты и диапазона для форм, объединяющее Field с валидацией, окно Window и DatePicker'
  },
  possibilities: {
    en: [
      'Form registration, validation, and hidden canonical ISO input serialization',
      'single and range modes with localized display formatting',
      'popup Window lifecycle with closeOnConfirm and autoConfirm',
      'combined Field, Window, and focus expose API'
    ],
    ru: [
      'регистрация в Form, валидация и скрытое ISO-поле для сериализации',
      'одиночный и диапазонный режимы с локализованным отображением',
      'жизненный цикл всплывающего окна с closeOnConfirm и autoConfirm',
      'объединённое expose API Field, Window и toFocus()'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { CalendarValue } from \'@dxtmisha/constructor/Calendar\'',
    'import type { InputDateExpose } from \'@dxtmisha/constructor/InputDate\''
  ],
  render: `
    <div style="max-width: 320px;">
      <DesignComponent
        v-bind="args"
        :label="args.label || 'Date'"
        :today="args.today || '2026-05-14'"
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
      id: 'InputDateRange',
      name: {
        en: 'Range mode',
        ru: 'Режим диапазона'
      },
      propsName: ['range', 'rangeSeparator'],
      setup: `
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-16'])
      return { rangeValue }
      `,
      template: `
        <div style="max-width: 360px;">
          <DesignComponent
            v-model="rangeValue"
            name="stayRange"
            label="Stay period"
            range
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      `,
      play: `
const hidden = canvasElement.querySelector('input[type="hidden"]')
await expect(hidden).toHaveAttribute('name', 'stayRange')
await expect(hidden).toHaveValue('2026-05-10,2026-05-16')
      `
    },
    {
      id: 'InputDateEventConfirm',
      name: {
        en: 'confirm and cancel events',
        ru: 'События confirm и cancel'
      },
      setup: `
      const selected: Ref<CalendarValue> = ref('2026-05-14')
      const status: Ref<string> = ref('ready')

      const onConfirm = (value: CalendarValue): void => {
        status.value = 'confirm:' + JSON.stringify(value)
      }

      return { selected, status, onConfirm }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <DesignComponent
            v-model="selected"
            label="Departure"
            today="2026-05-14"
            locale="en-GB"
            @confirm="onConfirm"
          />
          <div class="wiki-storybook-card">{{ status }}</div>
        </div>
      `,
      play: `
const input = canvasElement.querySelector('input[type="text"]')
await expect(input).toBeInTheDocument()
      `
    },
    {
      id: 'InputDateExposedMethods',
      name: {
        en: 'Exposed methods',
        ru: 'Экспортируемые методы'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="readValue">getValue</button>
            <button class="wiki-storybook-button" @click="openPopup">toOpen</button>
          </div>
          <DesignComponent
            ref="inputDateReference"
            model-value="2026-05-14"
            label="Event date"
            today="2026-05-14"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const card = canvasElement.querySelector('.wiki-storybook-card')
await userEvent.click(canvas.getByRole('button', { name: 'getValue' }))
await expect(card).toHaveTextContent('2026-05-14')
      `
    },
    {
      id: 'InputDateTestStatesAndForm',
      name: {
        en: 'Test: Disabled, readonly, hidden form input, and closeOnConfirm false',
        ru: 'Тест: Disabled, readonly, скрытое поле формы и closeOnConfirm false'
      },
      propsName: ['disabled', 'readonly', 'name', 'closeOnConfirm'],
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <DesignComponent
            name="eventDate"
            model-value="2026-05-20"
            label="Readonly date"
            readonly
            :close-on-confirm="false"
            today="2026-05-14"
            locale="en-GB"
            class="test-readonly-input-date"
          />
          <DesignComponent
            name="disabledDate"
            label="Disabled date"
            disabled
            today="2026-05-14"
            locale="en-GB"
            class="test-disabled-input-date"
          />
        </div>
      `,
      play: `
const hidden = canvasElement.querySelector('input[type="hidden"][name="eventDate"]')
await expect(hidden).toHaveValue('2026-05-20')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'InputDate'} type={'inputDate'}/>

<StorybookDescriptions componentName={'InputDate'} type={'range'}/>
<Canvas of={Component.InputDateRange}/>
    `,
    events: `
<StorybookDescriptions componentName={'InputDate'} type={'event.confirm'}/>
<Canvas of={Component.InputDateEventConfirm}/>
    `,
    expose: `
<StorybookDescriptions componentName={'InputDate'} type={'expose'}/>
<Canvas of={Component.InputDateExposedMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <InputDate label="Date" today="2026-05-14" locale="en-GB" />
      </div>
    `,
    description: 'Form-ready date and date-range input combining Field, popup Window, and DatePicker with hidden ISO serialization.',
    hide: true
  }
}
