import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CalendarMultiple properties
 *
 * Описания свойств компонента CalendarMultiple
 */
export const wikiDescriptionsCalendarMultiple: StorybookComponentsDescriptionItem = {
  name: 'CalendarMultiple',
  description: {
    en: 'Multi-month range calendar with desktop side-by-side columns and mobile infinite vertical scrolling',
    ru: 'Многомесячный календарь диапазона с колонками на десктопе и бесконечной вертикальной лентой на мобильных'
  },
  possibilities: {
    en: [
      'automatic adaptive (@media) and container (@container) switching between desktop columns and mobile MotionScroll stream',
      'synchronized hover preview across all visible month panels',
      'deterministic ssrLayout override and min/max page bounds',
      'custom monthTitle, weekday, day, and dayExtra slots'
    ],
    ru: [
      'автоматическое переключение desktop-колонок и мобильной ленты MotionScroll через adaptive (@media) и container (@container)',
      'синхронный предпросмотр диапазона между всеми видимыми месяцами',
      'детерминированный ssrLayout и ограничения min/max',
      'пользовательские слоты monthTitle, weekday, day и dayExtra'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { CalendarValue } from \'@dxtmisha/constructor/Calendar\'',
    'import type { CalendarMultipleExpose, CalendarMultipleResolvedLayout } from \'@dxtmisha/constructor/CalendarMultiple\''
  ],
  render: `
    <div style="max-width: 660px;">
      <DesignComponent
        v-bind="args"
        :view-date="args.viewDate || '2026-05-01'"
        :today="args.today || '2026-05-14'"
        adaptive="desktop"
        locale="en-GB"
      />
    </div>
  `,
  play: `
const root = canvasElement.querySelector('.design-component')
const panels = canvasElement.querySelectorAll('.design-component__month')
await expect(root).toBeInTheDocument()
await expect(panels.length).toBeGreaterThanOrEqual(2)
  `,
  stories: [
    {
      id: 'CalendarMultipleColumns',
      name: {
        en: 'Desktop columns',
        ru: 'Колонки на десктопе'
      },
      propsName: ['columns', 'adaptive', 'range'],
      setup: `
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-25', '2026-06-05'])
      return { rangeValue }
      `,
      template: `
        <div style="max-width: 660px;">
          <DesignComponent
            v-model="rangeValue"
            adaptive="desktop"
            :columns="2"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      `,
      play: `
const root = canvasElement.querySelector('.design-component')
const monthPanels = canvasElement.querySelectorAll('.design-component__month')
await expect(root).toHaveClass('design-component--adaptive--desktop')
await expect(monthPanels.length).toBe(2)
      `
    },
    {
      id: 'CalendarMultipleMobileLayout',
      name: {
        en: 'Mobile infinite scroll layout',
        ru: 'Мобильная раскладка с бесконечным скроллом'
      },
      propsName: ['adaptive', 'mobileWindowSize'],
      setup: `
      const rangeValue: Ref<CalendarValue> = ref(['2026-05-10', '2026-05-20'])
      return { rangeValue }
      `,
      template: `
        <div style="max-width: 340px;">
          <DesignComponent
            v-model="rangeValue"
            adaptive="mobileAlways"
            :mobile-window-size="5"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      `,
      play: `
const root = canvasElement.querySelector('.design-component')
const scroll = canvasElement.querySelector('.design-component__scroll')
const weekdays = canvasElement.querySelector('.design-component__weekdays')
await expect(root).toHaveClass('design-component--adaptive--mobileAlways')
await expect(scroll).toBeInTheDocument()
await expect(weekdays).toBeInTheDocument()
      `
    },
    {
      id: 'CalendarMultipleEventLayoutChange',
      name: {
        en: 'layoutChange event',
        ru: 'Событие layoutChange'
      },
      setup: `
      const resolved: Ref<string> = ref('initial')

      const onLayoutChange = (layout: CalendarMultipleResolvedLayout): void => {
        resolved.value = layout
      }

      return { resolved, onLayoutChange }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 660px;">
          <DesignComponent
            adaptive="mobileSm"
            ssr-layout="desktop"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
            @layout-change="onLayoutChange"
          />
          <div class="wiki-storybook-card">Layout event: {{ resolved }}</div>
        </div>
      `,
      play: `
const root = canvasElement.querySelector('.design-component')
await expect(root).toBeInTheDocument()
      `
    },
    {
      id: 'CalendarMultipleExposedMethods',
      name: {
        en: 'Exposed methods',
        ru: 'Экспортируемые методы'
      },
      setup: `
      const multipleReference: Ref<CalendarMultipleExpose | undefined> = ref()
      const readout: Ref<string> = ref('ready')

      const nextMonth = (): void => {
        multipleReference.value?.nextMonth()
        readout.value = String(multipleReference.value?.getViewDate()) + ' (' + multipleReference.value?.getResolvedLayout() + ')'
      }

      const prevMonth = (): void => {
        multipleReference.value?.previousMonth()
        readout.value = String(multipleReference.value?.getViewDate()) + ' (' + multipleReference.value?.getResolvedLayout() + ')'
      }

      return { multipleReference, readout, nextMonth, prevMonth }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 660px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="prevMonth">prev</button>
            <button class="wiki-storybook-button" @click="nextMonth">next</button>
          </div>
          <DesignComponent
            ref="multipleReference"
            adaptive="desktop"
            view-date="2026-05-01"
            today="2026-05-14"
            locale="en-GB"
          />
          <div class="wiki-storybook-card">State: {{ readout }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const card = canvasElement.querySelector('.wiki-storybook-card')
await userEvent.click(canvas.getByRole('button', { name: 'next' }))
await expect(card).toHaveTextContent('2026-06-01 (desktop)')
await userEvent.click(canvas.getByRole('button', { name: 'prev' }))
await expect(card).toHaveTextContent('2026-05-01 (desktop)')
      `
    },
    {
      id: 'CalendarMultipleTestStatesAndBounds',
      name: {
        en: 'Test: Disabled, readonly, min/max bounds, and single-column mode',
        ru: 'Тест: Disabled, readonly, границы min/max и одна колонка'
      },
      propsName: ['disabled', 'readonly', 'min', 'max', 'columns', 'ssrLayout', 'adaptive', 'container', 'showToday', 'showWeekdays', 'showOutsideDays', 'fixedWeeks', 'allowOutsideSelection'],
      template: `
        <div style="max-width: 340px;">
          <DesignComponent
            adaptive="desktop"
            :columns="1"
            disabled
            readonly
            min="2026-05-01"
            max="2026-05-31"
            view-date="2026-05-01"
            today="2026-05-14"
            fixed-weeks
            locale="en-GB"
            class="test-multiple-bounded"
          />
        </div>
      `,
      play: `
const root = canvasElement.querySelector('.test-multiple-bounded')
await expect(root).toHaveClass('design-component--disabled')
await expect(root).toHaveClass('design-component--readonly')
await expect(root?.querySelectorAll('.design-component__month').length).toBe(1)
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CalendarMultiple'} type={'calendarMultiple'}/>

<StorybookDescriptions componentName={'CalendarMultiple'} type={'columns'}/>
<Canvas of={Component.CalendarMultipleColumns}/>

<StorybookDescriptions componentName={'CalendarMultiple'} type={'mobileLayout'}/>
<Canvas of={Component.CalendarMultipleMobileLayout}/>
    `,
    events: `
<StorybookDescriptions componentName={'CalendarMultiple'} type={'event.layoutChange'}/>
<Canvas of={Component.CalendarMultipleEventLayoutChange}/>
    `,
    expose: `
<StorybookDescriptions componentName={'CalendarMultiple'} type={'expose'}/>
<Canvas of={Component.CalendarMultipleExposedMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <CalendarMultiple adaptive="desktop" view-date="2026-05-01" today="2026-05-14" locale="en-GB" />
      </div>
    `,
    description: 'Responsive multi-month range calendar with desktop side-by-side columns and mobile infinite vertical MotionScroll.',
    hide: true
  }
}
