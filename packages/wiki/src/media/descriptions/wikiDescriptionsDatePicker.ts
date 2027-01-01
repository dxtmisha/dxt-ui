import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for DatePicker properties
 *
 * Описания свойств компонента DatePicker
 */
export const wikiDescriptionsDatePicker: StorybookComponentsDescriptionItem = {
  name: 'DatePicker',
  description: {
    en: 'Complete date and date-range picker panel with summary header, calendar/manual input mode toggle, validation, and actions',
    ru: 'Законченная панель выбора даты и диапазона с заголовком, переключением режимов календарь/ввод, валидацией и действиями'
  },
  possibilities: {
    en: [
      'isolated draftValue editing with confirm/cancel and autoConfirm support',
      'switchable calendar and manual ISO date input modes',
      'single (CalendarSelect) and range (CalendarMultiple) selection',
      'safe VNode summary header with localized placeholders'
    ],
    ru: [
      'черновое редактирование draftValue с подтверждением, отменой и autoConfirm',
      'переключение между календарём и ручным вводом даты ISO',
      'одиночный (CalendarSelect) и диапазонный (CalendarMultiple) выбор',
      'безопасный VNode-заголовок с локализованными заглушками'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { CalendarValue } from \'@dxtmisha/constructor/Calendar\'',
    'import type { DatePickerExpose, DatePickerMode } from \'@dxtmisha/constructor/DatePicker\''
  ],
  render: `
    <div style="max-width: 360px;">
      <DesignComponent
        v-bind="args"
        :actions-list="undefined"
        :actions-secondary="undefined"
        :today="args.today || '2026-05-14'"
        locale="en-GB"
      />
    </div>
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
await expect(root).toBeInTheDocument()
await expect(canvasElement.querySelector('.design-component__header')).toBeInTheDocument()
  `,
  stories: [
    {
      id: 'DatePickerRange',
      name: {
        en: 'Range selection',
        ru: 'Выбор диапазона'
      },
      propsName: ['range', 'rangeSeparator'],
      setup: `
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-16'])
      return { rangeValue }
      `,
      template: `
        <div style="max-width: 680px;">
          <DesignComponent
            v-model="rangeValue"
            range
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      `,
      play: `
const root = canvasElement.querySelector('.design-component')
await expect(root).toHaveClass('design-component--range')
      `
    },
    {
      id: 'DatePickerInputMode',
      name: {
        en: 'Manual input mode',
        ru: 'Режим ручного ввода'
      },
      propsName: ['inputMode', 'allowInput'],
      setup: `
      const selected: Ref<CalendarValue> = ref('2026-05-14')
      const lastMode: Ref<string> = ref('input')

      const onModeChange = (mode: DatePickerMode): void => {
        lastMode.value = mode
      }

      return { selected, lastMode, onModeChange }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 360px;">
          <DesignComponent
            v-model="selected"
            input-mode
            today="2026-05-14"
            locale="en-GB"
            @mode-change="onModeChange"
          />
          <div class="wiki-storybook-card">Mode: {{ lastMode }}</div>
        </div>
      `,
      play: `
const root = canvasElement.querySelector('.design-component')
await expect(root).toHaveClass('design-component--inputMode')
await expect(canvasElement.querySelector('.design-component__inputs')).toBeInTheDocument()
      `
    },
    {
      id: 'DatePickerEventConfirm',
      name: {
        en: 'confirm, cancel, and modeChange events',
        ru: 'События confirm, cancel и modeChange'
      },
      setup: `
      const committed: Ref<CalendarValue> = ref('2026-05-14')
      const eventStatus: Ref<string> = ref('idle')

      const onConfirm = (value: CalendarValue): void => {
        eventStatus.value = 'confirm:' + JSON.stringify(value)
      }

      const onCancel = (): void => {
        eventStatus.value = 'cancel'
      }

      return { committed, eventStatus, onConfirm, onCancel }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 360px;">
          <DesignComponent
            v-model="committed"
            today="2026-05-14"
            locale="en-GB"
            @confirm="onConfirm"
            @cancel="onCancel"
          />
          <div class="wiki-storybook-card">{{ eventStatus }}</div>
        </div>
      `,
      play: `
const confirmButton = canvasElement.querySelectorAll<HTMLButtonElement>('.design-component__actions button')[1]
const card = canvasElement.querySelector('.wiki-storybook-card')
if (confirmButton) {
  await userEvent.click(confirmButton)
}
await waitFor(() => {
  expect(card).toHaveTextContent('confirm:"2026-05-14"')
})
      `
    },
    {
      id: 'DatePickerExposedMethods',
      name: {
        en: 'Exposed methods',
        ru: 'Экспортируемые методы'
      },
      setup: `
      const pickerReference: Ref<DatePickerExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const switchMode = (): void => {
        pickerReference.value?.toggleMode()
        readout.value = 'toggled'
      }

      const clearDraft = (): void => {
        pickerReference.value?.clear()
        readout.value = 'draft=' + String(pickerReference.value?.getDraftValue())
      }

      return { pickerReference, readout, switchMode, clearDraft }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 360px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="switchMode">toggleMode</button>
            <button class="wiki-storybook-button" @click="clearDraft">clear</button>
          </div>
          <DesignComponent ref="pickerReference" model-value="2026-05-14" today="2026-05-14" locale="en-GB"/>
          <div class="wiki-storybook-card">{{ readout }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const card = canvasElement.querySelector('.wiki-storybook-card')
await userEvent.click(canvas.getByRole('button', { name: 'clear' }))
await expect(card).toHaveTextContent('draft=undefined')
await userEvent.click(canvas.getByRole('button', { name: 'toggleMode' }))
await expect(canvasElement.querySelector('.design-component')).toHaveClass('design-component--inputMode')
      `
    },
    {
      id: 'DatePickerTestStatesAndFlags',
      name: {
        en: 'Test: autoConfirm, hidden header/actions, and disabled/readonly',
        ru: 'Тест: autoConfirm, скрытые header/actions и disabled/readonly'
      },
      propsName: ['autoConfirm', 'showHeader', 'showActions', 'disabled', 'readonly', 'min', 'max'],
      template: `
        <div style="max-width: 360px;">
          <DesignComponent
            auto-confirm
            :show-header="false"
            :show-actions="false"
            disabled
            readonly
            min="2026-05-01"
            max="2026-05-31"
            today="2026-05-14"
            locale="en-GB"
            class="test-picker-minimal"
          />
        </div>
      `,
      play: `
const root = canvasElement.querySelector('.test-picker-minimal')
await expect(root).toHaveClass('design-component--disabled')
await expect(root).toHaveClass('design-component--readonly')
await expect(root?.querySelector('.design-component__header')).toBeNull()
await expect(root?.querySelector('.design-component__actions')).toBeNull()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'DatePicker'} type={'datePicker'}/>

<StorybookDescriptions componentName={'DatePicker'} type={'range'}/>
<Canvas of={Component.DatePickerRange}/>

<StorybookDescriptions componentName={'DatePicker'} type={'inputMode'}/>
<Canvas of={Component.DatePickerInputMode}/>
    `,
    events: `
<StorybookDescriptions componentName={'DatePicker'} type={'event.confirm'}/>
<Canvas of={Component.DatePickerEventConfirm}/>
    `,
    expose: `
<StorybookDescriptions componentName={'DatePicker'} type={'expose'}/>
<Canvas of={Component.DatePickerExposedMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <DatePicker today="2026-05-14" locale="en-GB" />
      </div>
    `,
    description: 'Complete date and date-range picker panel with summary header, manual input mode, validation, and confirmation actions.',
    hide: true
  }
}
