import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CalendarSelect properties
 *
 * Описания свойств компонента CalendarSelect
 */
export const wikiDescriptionsCalendarSelect: StorybookComponentsDescriptionItem = {
  name: 'CalendarSelect',
  description: {
    en: 'Single-month calendar with header navigation controls and animated drill-down selection grids for years and months',
    ru: 'Одномесячный календарь с навигационной шапкой и анимированным выбором года и месяца'
  },
  possibilities: {
    en: [
      'header month/year switcher with directional MotionAxis transitions (days, years, months)',
      'min/max and minYear/maxYear constraints across days, months, and years',
      'controlled and uncontrolled viewDate and viewMode bindings',
      'programmatic expose API for month stepping, mode switching, and goToToday()'
    ],
    ru: [
      'переключатель месяца и года с анимацией MotionAxis (дни, годы, месяцы)',
      'ограничения min/max и minYear/maxYear на всех уровнях выбора',
      'управляемые и неуправляемые привязки viewDate и viewMode',
      'программное API для навигации по месяцам, переключения режима и goToToday()'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { CalendarValue } from \'@dxtmisha/constructor/Calendar\'',
    'import type { CalendarSelectExpose, CalendarSelectViewEvent, CalendarSelectViewMode } from \'@dxtmisha/constructor/CalendarSelect\''
  ],
  render: `
    <div style="max-width: 320px;">
      <DesignComponent
        v-bind="args"
        :view-date="args.viewDate || '2026-05-01'"
        :today="args.today || '2026-05-14'"
        locale="en-GB"
      />
    </div>
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
const header = canvasElement.querySelector('.design-component__header')
await expect(root).toBeInTheDocument()
await expect(header).toBeInTheDocument()
  `,
  stories: [
    {
      id: 'CalendarSelectViewModes',
      name: {
        en: 'View modes (days, months, years)',
        ru: 'Режимы отображения (days, months, years)'
      },
      propsName: ['viewMode', 'defaultViewMode', 'minYear', 'maxYear'],
      setup: `
      const viewMode: Ref<CalendarSelectViewMode> = ref('days')
      return { viewMode }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="viewMode = 'days'">days</button>
            <button class="wiki-storybook-button" @click="viewMode = 'months'">months</button>
            <button class="wiki-storybook-button" @click="viewMode = 'years'">years</button>
          </div>
          <DesignComponent
            v-model:view-mode="viewMode"
            view-date="2026-05-01"
            today="2026-05-14"
            :min-year="2020"
            :max-year="2030"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">Mode: {{ viewMode }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const card = canvasElement.querySelector('.wiki-storybook-card')
await userEvent.click(canvas.getByRole('button', { name: 'years' }))
await expect(card).toHaveTextContent('Mode: years')
await userEvent.click(canvas.getByRole('button', { name: 'months' }))
await expect(card).toHaveTextContent('Mode: months')
await userEvent.click(canvas.getByRole('button', { name: 'days' }))
await expect(card).toHaveTextContent('Mode: days')
      `
    },
    {
      id: 'CalendarSelectEventViewChange',
      name: {
        en: 'viewChange event',
        ru: 'Событие viewChange'
      },
      setup: `
      const lastView: Ref<string> = ref('none')

      const onViewChange = (event: CalendarSelectViewEvent): void => {
        lastView.value = event.viewMode + ' ' + event.year + '-' + event.month
      }

      return { lastView, onViewChange }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <DesignComponent
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @view-change="onViewChange"
          />
          <div class="wiki-storybook-card">Last view: {{ lastView }}</div>
        </div>
      `,
      play: `
const buttons = canvasElement.querySelectorAll<HTMLButtonElement>('.design-component__controls button')
const card = canvasElement.querySelector('.wiki-storybook-card')
if (buttons[1]) {
  await userEvent.click(buttons[1])
}
await waitFor(() => {
  expect(card).toHaveTextContent('2026-6')
})
      `
    },
    {
      id: 'CalendarSelectExposedMethods',
      name: {
        en: 'Exposed methods',
        ru: 'Экспортируемые методы'
      },
      setup: `
      const selectReference: Ref<CalendarSelectExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const nextMonth = (): void => {
        selectReference.value?.nextMonth()
        readout.value = String(selectReference.value?.getViewDate())
      }

      const prevMonth = (): void => {
        selectReference.value?.previousMonth()
        readout.value = String(selectReference.value?.getViewDate())
      }

      const goToday = (): void => {
        selectReference.value?.goToToday()
        readout.value = String(selectReference.value?.getViewDate())
      }

      return { selectReference, readout, nextMonth, prevMonth, goToday }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="prevMonth">prev</button>
            <button class="wiki-storybook-button" @click="nextMonth">next</button>
            <button class="wiki-storybook-button" @click="goToday">today</button>
          </div>
          <DesignComponent ref="selectReference" view-date="2026-05-01" today="2026-05-14" locale="en-GB"/>
          <div class="wiki-storybook-card">ViewDate: {{ readout }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const card = canvasElement.querySelector('.wiki-storybook-card')
await userEvent.click(canvas.getByRole('button', { name: 'next' }))
await expect(card).toHaveTextContent('2026-06-01')
await userEvent.click(canvas.getByRole('button', { name: 'prev' }))
await expect(card).toHaveTextContent('2026-05-01')
      `
    },
    {
      id: 'CalendarSelectTestStatesAndBounds',
      name: {
        en: 'Test: Range mode, min/max bounds, and disabled/readonly',
        ru: 'Тест: Режим диапазона, границы min/max и disabled/readonly'
      },
      propsName: ['range', 'disabled', 'readonly', 'min', 'max', 'showToday', 'showWeekdays', 'showOutsideDays', 'fixedWeeks', 'allowOutsideSelection'],
      setup: `
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-16'])
      return { rangeValue }
      `,
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent
            v-model="rangeValue"
            range
            view-date="2026-05-01"
            today="2026-05-14"
            min="2026-05-01"
            max="2026-05-31"
            fixed-weeks
            locale="en-GB"
            class="test-bounded-select"
            style="width: 280px;"
          />
          <DesignComponent
            view-date="2026-05-01"
            today="2026-05-14"
            disabled
            readonly
            :show-today="false"
            :show-weekdays="false"
            :show-outside-days="false"
            allow-outside-selection
            locale="en-GB"
            class="test-disabled-select"
            style="width: 280px;"
          />
        </div>
      `,
      play: `
const bounded = canvasElement.querySelector('.test-bounded-select')
const disabled = canvasElement.querySelector('.test-disabled-select')
const navButtons = bounded?.querySelectorAll<HTMLButtonElement>('.design-component__controls button')
await expect(navButtons?.[0]).toBeDisabled()
await expect(navButtons?.[1]).toBeDisabled()
await expect(disabled).toHaveClass('design-component--disabled')
await expect(disabled).toHaveClass('design-component--readonly')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CalendarSelect'} type={'calendarSelect'}/>

<StorybookDescriptions componentName={'CalendarSelect'} type={'viewModes'}/>
<Canvas of={Component.CalendarSelectViewModes}/>
    `,
    events: `
<StorybookDescriptions componentName={'CalendarSelect'} type={'event.viewChange'}/>
<Canvas of={Component.CalendarSelectEventViewChange}/>
    `,
    expose: `
<StorybookDescriptions componentName={'CalendarSelect'} type={'expose'}/>
<Canvas of={Component.CalendarSelectExposedMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <CalendarSelect view-date="2026-05-01" today="2026-05-14" locale="en-GB" />
      </div>
    `,
    description: 'Single-month calendar with header navigation and animated days/months/years drill-down selection.',
    hide: true
  }
}
