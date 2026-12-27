import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Calendar properties
 *
 * Описания свойств компонента Calendar
 */
export const wikiDescriptionsCalendar: StorybookComponentsDescriptionItem = {
  name: 'Calendar',
  description: {
    en: 'Accessible WAI-ARIA month grid supporting single/range selection, hover previews, date constraints, and roving keyboard navigation',
    ru: 'Доступная сетка месяца WAI-ARIA с одиночным/диапазонным выбором, предпросмотром наведения, ограничениями дат и клавиатурной навигацией'
  },
  possibilities: {
    en: [
      'single ISO date and sorted inclusive range selection with hover preview',
      'min, max, and disabledDates (array or predicate) enforcement',
      'deterministic SSR today override and fixed 6-week grid layout',
      'full WAI-ARIA grid keyboard navigation (Arrows, Home/End, PageUp/PageDown, Escape)'
    ],
    ru: [
      'одиночный выбор даты ISO и отсортированный диапазон с предпросмотром наведения',
      'ограничения min, max и disabledDates (массив или предикат)',
      'детерминированный today для SSR и фиксированная сетка на 6 недель',
      'полная клавиатурная навигация WAI-ARIA grid (стрелки, Home/End, PageUp/PageDown, Escape)'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { CalendarDateString, CalendarExpose, CalendarNavigateEvent, CalendarValue } from \'@dxtmisha/constructor/Calendar\''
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
const grid = canvasElement.querySelector('.design-component')
await expect(grid).toHaveAttribute('role', 'grid')
await expect(grid?.querySelectorAll('[role="gridcell"]').length).toBeGreaterThanOrEqual(28)
  `,
  stories: [
    {
      id: 'CalendarRange',
      name: {
        en: 'Range selection',
        ru: 'Выбор диапазона'
      },
      propsName: ['range', 'value'],
      setup: `
      const selectedRange: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-16'])
      return { selectedRange }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <DesignComponent
            v-model="selectedRange"
            range
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">Range: {{ JSON.stringify(selectedRange) }}</div>
        </div>
      `,
      play: `
const grid = canvasElement.querySelector('.design-component')
await expect(grid).toHaveAttribute('aria-multiselectable', 'true')
const startCell = canvasElement.querySelector('[data-value="2026-05-10"]')
const middleCell = canvasElement.querySelector('[data-value="2026-05-13"]')
const endCell = canvasElement.querySelector('[data-value="2026-05-16"]')
await expect(startCell).toHaveAttribute('aria-selected', 'true')
await expect(middleCell).toBeInTheDocument()
await expect(endCell).toHaveAttribute('aria-selected', 'true')
      `
    },
    {
      id: 'CalendarConstraints',
      name: {
        en: 'Constraints and layout options',
        ru: 'Ограничения и параметры сетки'
      },
      propsName: ['min', 'max', 'disabledDates', 'fixedWeeks', 'showOutsideDays', 'allowOutsideSelection'],
      setup: `
      const blockedDates: readonly CalendarDateString[] = ['2026-05-12', '2026-05-13']
      return { blockedDates }
      `,
      template: `
        <div style="max-width: 320px;">
          <DesignComponent
            view-date="2026-05-01"
            today="2026-05-14"
            min="2026-05-05"
            max="2026-05-25"
            :disabled-dates="blockedDates"
            fixed-weeks
            :show-outside-days="false"
            locale="en-GB"
          />
        </div>
      `,
      play: `
const rows = canvasElement.querySelectorAll('.design-component__week')
await expect(rows.length).toBe(6)
const beforeMin = canvasElement.querySelector('button[data-value="2026-05-04"]')
const blocked = canvasElement.querySelector('button[data-value="2026-05-12"]')
const afterMax = canvasElement.querySelector('button[data-value="2026-05-26"]')
await expect(beforeMin).toBeDisabled()
await expect(blocked).toBeDisabled()
await expect(afterMax).toBeDisabled()
      `
    },
    {
      id: 'CalendarEventSelect',
      name: {
        en: 'select event',
        ru: 'Событие select'
      },
      setup: `
      const picked: Ref<CalendarValue> = ref('2026-05-10')
      const lastEvent: Ref<string> = ref('none')

      const onSelect = (_event: unknown, value: CalendarValue): void => {
        lastEvent.value = JSON.stringify(value)
      }

      return { picked, lastEvent, onSelect }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <DesignComponent
            v-model="picked"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @select="onSelect"
          />
          <div class="wiki-storybook-card">Selected: {{ lastEvent }}</div>
        </div>
      `,
      play: `
const button = canvasElement.querySelector<HTMLButtonElement>('button[data-value="2026-05-18"]')
const card = canvasElement.querySelector('.wiki-storybook-card')
if (button) {
  await userEvent.click(button)
}
await expect(card).toHaveTextContent('Selected: "2026-05-18"')
      `
    },
    {
      id: 'CalendarEventHover',
      name: {
        en: 'hover event',
        ru: 'Событие hover'
      },
      setup: `
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10'])
      const hovered: Ref<string> = ref('none')

      const onHover = (_event: unknown, date: CalendarDateString | undefined): void => {
        hovered.value = date ?? 'cleared'
      }

      return { rangeValue, hovered, onHover }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <DesignComponent
            v-model="rangeValue"
            range
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @hover="onHover"
          />
          <div class="wiki-storybook-card">Hover: {{ hovered }}</div>
        </div>
      `,
      play: `
const target = canvasElement.querySelector('[role="gridcell"][data-value="2026-05-15"]')
const card = canvasElement.querySelector('.wiki-storybook-card')
if (target) {
  await userEvent.hover(target)
}
await waitFor(() => {
  expect(card).toHaveTextContent('Hover: 2026-05-15')
})
      `
    },
    {
      id: 'CalendarEventNavigate',
      name: {
        en: 'navigate event',
        ru: 'Событие navigate'
      },
      setup: `
      const navTarget: Ref<string> = ref('none')

      const onNavigate = (event: CalendarNavigateEvent): void => {
        navTarget.value = event.month + ' (' + event.date + ')'
      }

      return { navTarget, onNavigate }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <DesignComponent
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @navigate="onNavigate"
          />
          <div class="wiki-storybook-card">Navigate: {{ navTarget }}</div>
        </div>
      `,
      play: `
const button = canvasElement.querySelector<HTMLButtonElement>('button[data-value="2026-05-14"]')
const card = canvasElement.querySelector('.wiki-storybook-card')
if (button) {
  button.focus()
  await userEvent.keyboard('{PageDown}')
}
await waitFor(() => {
  expect(card).toHaveTextContent('2026-06')
})
      `
    },
    {
      id: 'CalendarExposedMethods',
      name: {
        en: 'Exposed methods',
        ru: 'Экспортируемые методы'
      },
      setup: `
      const calendarReference: Ref<CalendarExpose | undefined> = ref()
      const readout: Ref<string> = ref('empty')

      const pickMay20 = (): void => {
        calendarReference.value?.selectDate('2026-05-20')
        readout.value = JSON.stringify(calendarReference.value?.getValue())
      }

      const clearAll = (): void => {
        calendarReference.value?.clear()
        readout.value = String(calendarReference.value?.getValue())
      }

      return { calendarReference, readout, pickMay20, clearAll }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 320px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="pickMay20">selectDate</button>
            <button class="wiki-storybook-button" @click="clearAll">clear</button>
          </div>
          <DesignComponent ref="calendarReference" view-date="2026-05-01" today="2026-05-14" locale="en-GB"/>
          <div class="wiki-storybook-card">Value: {{ readout }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const card = canvasElement.querySelector('.wiki-storybook-card')
await userEvent.click(canvas.getByRole('button', { name: 'selectDate' }))
await expect(card).toHaveTextContent('2026-05-20')
await userEvent.click(canvas.getByRole('button', { name: 'clear' }))
await expect(card).toHaveTextContent('undefined')
      `
    },
    {
      id: 'CalendarTestOptionsAndSlots',
      name: {
        en: 'Test: showWeekdays false, allowOutsideSelection, hoveredDate, and disabled/readonly',
        ru: 'Тест: showWeekdays false, allowOutsideSelection, hoveredDate и disabled/readonly'
      },
      propsName: ['showWeekdays', 'showDays', 'showToday', 'allowOutsideSelection', 'hoveredDate', 'disabled', 'readonly', 'isSkeleton'],
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent
            view-date="2026-05-01"
            today="2026-05-14"
            :show-weekdays="false"
            :show-today="false"
            allow-outside-selection
            range
            :value="['2026-05-10']"
            hovered-date="2026-05-18"
            locale="en-GB"
            class="test-outside-hover"
          />
          <DesignComponent
            view-date="2026-05-01"
            today="2026-05-14"
            disabled
            readonly
            :show-days="false"
            locale="en-GB"
            class="test-disabled-nodays"
          />
        </div>
      `,
      play: `
const first = canvasElement.querySelector('.test-outside-hover')
const second = canvasElement.querySelector('.test-disabled-nodays')
await expect(first?.querySelector('.design-component__weekdays')).toBeNull()
await expect(first?.querySelector('button[data-value="2026-04-30"]')).not.toBeDisabled()
await expect(second?.querySelector('.design-component__body')).toBeNull()
await expect(second).toHaveAttribute('aria-disabled', 'true')
await expect(second).toHaveAttribute('aria-readonly', 'true')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Calendar'} type={'calendar'}/>

<StorybookDescriptions componentName={'Calendar'} type={'range'}/>
<Canvas of={Component.CalendarRange}/>

<StorybookDescriptions componentName={'Calendar'} type={'constraints'}/>
<Canvas of={Component.CalendarConstraints}/>
    `,
    events: `
<StorybookDescriptions componentName={'Calendar'} type={'event.select'}/>
<Canvas of={Component.CalendarEventSelect}/>

<StorybookDescriptions componentName={'Calendar'} type={'event.hover'}/>
<Canvas of={Component.CalendarEventHover}/>

<StorybookDescriptions componentName={'Calendar'} type={'event.navigate'}/>
<Canvas of={Component.CalendarEventNavigate}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Calendar'} type={'expose'}/>
<Canvas of={Component.CalendarExposedMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <Calendar view-date="2026-05-01" today="2026-05-14" locale="en-GB" />
      </div>
    `,
    description: 'Accessible WAI-ARIA month grid supporting single/range selection, hover preview, min/max/disabledDates constraints, and keyboard navigation.',
    hide: true
  }
}
