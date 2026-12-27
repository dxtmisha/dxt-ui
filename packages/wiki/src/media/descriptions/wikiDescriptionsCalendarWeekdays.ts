import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CalendarWeekdays properties
 *
 * Описания свойств компонента CalendarWeekdays
 */
export const wikiDescriptionsCalendarWeekdays: StorybookComponentsDescriptionItem = {
  name: 'CalendarWeekdays',
  description: {
    en: 'Standalone localized 7-column weekday header row with WAI-ARIA row/columnheader semantics and flexible week start',
    ru: 'Самостоятельная локализованная 7-колоночная строка заголовков дней недели с семантикой WAI-ARIA row/columnheader'
  },
  possibilities: {
    en: [
      'locale-aware narrow, short, and long weekday formats via GeoIntl',
      'explicit firstDayOfWeek rotation (Sunday, Monday, Friday, Saturday)',
      'custom weekdays array override and default slot rendering',
      'accessible columnheader roles with full localized aria-label'
    ],
    ru: [
      'локализация форматов narrow, short и long через GeoIntl',
      'явный выбор первого дня недели firstDayOfWeek (воскресенье, понедельник, пятница, суббота)',
      'переопределение списка через weekdays и слот default',
      'доступные роли columnheader с полными локализованными aria-label'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { CalendarWeekdayItem, CalendarWeekdaysExpose } from \'@dxtmisha/constructor/CalendarWeekdays\''
  ],
  render: `
    <div style="max-width: 360px;">
      <DesignComponent v-bind="args" />
    </div>
  `,
  play: `
const row = canvasElement.querySelector('.design-component')
const headers = canvasElement.querySelectorAll('.design-component__item')
await expect(row).toHaveAttribute('role', 'row')
await expect(headers.length).toBe(7)
  `,
  stories: [
    {
      id: 'CalendarWeekdaysFormats',
      name: {
        en: 'Display formats',
        ru: 'Форматы отображения'
      },
      propsName: ['weekdayFormat'],
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 480px;">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">narrow</div>
            <DesignComponent locale="en-GB" weekday-format="narrow"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">short</div>
            <DesignComponent locale="en-GB" weekday-format="short"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">long</div>
            <DesignComponent locale="en-GB" weekday-format="long"/>
          </div>
        </div>
      `,
      play: `
const rows = canvasElement.querySelectorAll('.design-component')
await expect(rows.length).toBe(3)
for (const row of rows) {
  const cells = row.querySelectorAll('[role="columnheader"]')
  await expect(cells.length).toBe(7)
  await expect(cells[0].getAttribute('aria-label')?.length).toBeGreaterThan(2)
}
      `
    },
    {
      id: 'CalendarWeekdaysFirstDay',
      name: {
        en: 'First day of week and locale',
        ru: 'Первый день недели и локаль'
      },
      propsName: ['locale', 'firstDayOfWeek'],
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 420px;">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">en-US (Sunday = 0)</div>
            <DesignComponent locale="en-US" weekday-format="short" :first-day-of-week="0"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">ru-RU (Monday = 1)</div>
            <DesignComponent locale="ru-RU" weekday-format="short" :first-day-of-week="1"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">Saturday = 6</div>
            <DesignComponent locale="en-GB" weekday-format="short" :first-day-of-week="6"/>
          </div>
        </div>
      `,
      play: `
const rows = canvasElement.querySelectorAll('.design-component')
await expect(rows[0].querySelector('.design-component__item')).toHaveAttribute('data-value', '0')
await expect(rows[1].querySelector('.design-component__item')).toHaveAttribute('data-value', '1')
await expect(rows[2].querySelector('.design-component__item')).toHaveAttribute('data-value', '6')
      `
    },
    {
      id: 'CalendarWeekdaysExposedMethods',
      name: {
        en: 'Exposed methods',
        ru: 'Экспортируемые методы'
      },
      setup: `
      const weekdaysReference: Ref<CalendarWeekdaysExpose | undefined> = ref()
      const readout: Ref<string> = ref('pending')

      const loadList = (): void => {
        const list = weekdaysReference.value?.getList() ?? []
        readout.value = list.map(item => item.weekday + ':' + item.label).join(', ')
      }

      return { weekdaysReference, readout, loadList }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 420px;">
          <div class="wiki-storybook-flex-align-center">
            <button class="wiki-storybook-button" @click="loadList">getList()</button>
            <div class="wiki-storybook-card">{{ readout }}</div>
          </div>
          <DesignComponent ref="weekdaysReference" locale="en-GB" weekday-format="short" :first-day-of-week="1"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const card = canvasElement.querySelector('.wiki-storybook-card')
await userEvent.click(canvas.getByRole('button', { name: 'getList()' }))
await expect(card?.textContent).toContain('1:')
await expect(card?.textContent).toContain('0:')
      `
    },
    {
      id: 'CalendarWeekdaysTestCustomAndSlot',
      name: {
        en: 'Test: Custom weekdays override, default slot, and skeleton',
        ru: 'Тест: Пользовательский список weekdays, слот default и скелетон'
      },
      propsName: ['weekdays', 'isSkeleton'],
      setup: `
      const customWeekdays: readonly CalendarWeekdayItem[] = [
        { label: 'M', fullLabel: 'Monday Custom', weekday: 1 },
        { label: 'T', fullLabel: 'Tuesday Custom', weekday: 2 },
        { label: 'W', fullLabel: 'Wednesday Custom', weekday: 3 },
        { label: 'T', fullLabel: 'Thursday Custom', weekday: 4 },
        { label: 'F', fullLabel: 'Friday Custom', weekday: 5 },
        { label: 'S', fullLabel: 'Saturday Custom', weekday: 6 },
        { label: 'S', fullLabel: 'Sunday Custom', weekday: 0 }
      ]

      return { customWeekdays }
      `,
      template: `
        <div class="wiki-storybook-flex-column" style="max-width: 360px;">
          <DesignComponent :weekdays="customWeekdays" class="test-custom-weekdays">
            <template #default="{ item }"><span>[{{ item.label }}]</span></template>
          </DesignComponent>
          <DesignComponent locale="en-GB" is-skeleton class="test-skeleton-weekdays"/>
        </div>
      `,
      play: `
const customRow = canvasElement.querySelector('.test-custom-weekdays')
const firstCell = customRow?.querySelector('.design-component__item')
await expect(firstCell).toHaveAttribute('aria-label', 'Monday Custom')
await expect(firstCell?.textContent).toBe('[M]')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CalendarWeekdays'} type={'calendarWeekdays'}/>

<StorybookDescriptions componentName={'CalendarWeekdays'} type={'formats'}/>
<Canvas of={Component.CalendarWeekdaysFormats}/>

<StorybookDescriptions componentName={'CalendarWeekdays'} type={'firstDayOfWeek'}/>
<Canvas of={Component.CalendarWeekdaysFirstDay}/>
    `,
    expose: `
<StorybookDescriptions componentName={'CalendarWeekdays'} type={'expose'}/>
<Canvas of={Component.CalendarWeekdaysExposedMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <CalendarWeekdays locale="en-GB" weekday-format="short" />
      </div>
    `,
    description: 'Localized 7-column weekday header row with row/columnheader ARIA semantics and firstDayOfWeek rotation.',
    hide: true
  }
}
