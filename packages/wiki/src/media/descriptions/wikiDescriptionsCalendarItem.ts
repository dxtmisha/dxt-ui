import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CalendarItem properties
 *
 * Описания свойств компонента CalendarItem
 */
export const wikiDescriptionsCalendarItem: StorybookComponentsDescriptionItem = {
  name: 'CalendarItem',
  description: {
    en: 'Standalone interactive calendar day cell with WAI-ARIA gridcell semantics, range connectors, Ripple feedback, and Skeleton support',
    ru: 'Самостоятельная интерактивная ячейка дня календаря с семантикой WAI-ARIA gridcell, соединителями диапазона, Ripple и поддержкой Skeleton'
  },
  possibilities: {
    en: [
      'accessible gridcell role with aria-selected, aria-disabled, aria-hidden, and aria-current="date"',
      'full day and range preview state matrix (today, selected, outside, rangeStart, inRange, rangeEnd, hover)',
      'custom default and extra slots receiving CalendarItemSlotProps',
      'programmatic focus() exposed method and roving tabindex support'
    ],
    ru: [
      'доступная роль gridcell с aria-selected, aria-disabled, aria-hidden и aria-current="date"',
      'полная матрица состояний дня и диапазона (today, selected, outside, rangeStart, inRange, rangeEnd, hover)',
      'пользовательские слоты default и extra с данными CalendarItemSlotProps',
      'экспортируемый метод focus() и поддержка roving tabindex'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\'',
    'import type { CalendarDateString, CalendarItemExpose } from \'@dxtmisha/constructor/CalendarItem\''
  ],
  render: `
    <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding" style="width: 64px; height: 64px;">
      <DesignComponent
        v-bind="args"
        :value="args.value || '2026-05-14'"
        :label="args.label ?? '14'"
        :aria-label="args.ariaLabel || 'May 14, 2026'"
      />
    </div>
  `,
  play: `
const cell = canvasElement.querySelector('.design-component')
const button = canvasElement.querySelector('.design-component__day')
await expect(cell).toHaveAttribute('role', 'gridcell')
await expect(button).toBeInTheDocument()
  `,
  stories: [
    {
      id: 'CalendarItemStates',
      name: {
        en: 'Day states',
        ru: 'Состояния дня'
      },
      propsName: ['today', 'selected', 'outside', 'focused', 'disabled', 'readonly', 'hidden'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">default</div>
            <DesignComponent value="2026-05-10" label="10" aria-label="May 10, 2026"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">today</div>
            <DesignComponent value="2026-05-14" label="14" aria-label="May 14, 2026" today/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">selected</div>
            <DesignComponent value="2026-05-15" label="15" aria-label="May 15, 2026" selected/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">focused</div>
            <DesignComponent value="2026-05-16" label="16" aria-label="May 16, 2026" focused/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">outside</div>
            <DesignComponent value="2026-04-30" label="30" aria-label="April 30, 2026" outside/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">disabled</div>
            <DesignComponent value="2026-05-18" label="18" aria-label="May 18, 2026" disabled/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">readonly</div>
            <DesignComponent value="2026-05-19" label="19" aria-label="May 19, 2026" readonly/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">hidden</div>
            <DesignComponent value="2026-05-20" label="20" aria-label="May 20, 2026" hidden/>
          </div>
        </div>
      `,
      play: `
const cells = canvasElement.querySelectorAll('.design-component')
await expect(cells.length).toBe(8)
await expect(cells[1]).toHaveClass('design-component--today')
await expect(cells[1].querySelector('button')).toHaveAttribute('aria-current', 'date')
await expect(cells[2]).toHaveClass('design-component--selected')
await expect(cells[2]).toHaveAttribute('aria-selected', 'true')
await expect(cells[5]).toHaveAttribute('aria-disabled', 'true')
await expect(cells[5].querySelector('button')).toBeDisabled()
await expect(cells[7]).toHaveAttribute('aria-hidden', 'true')
await expect(cells[7].querySelector('button')).toBeNull()
      `
    },
    {
      id: 'CalendarItemRange',
      name: {
        en: 'Range and hover connectors',
        ru: 'Соединители диапазона и предпросмотра'
      },
      propsName: ['rangeStart', 'rangeEnd', 'inRange', 'inHoverRange', 'hoverStart', 'hoverEnd', 'edgeStart', 'edgeEnd'],
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group" style="gap: 0;">
            <DesignComponent value="2026-05-10" label="10" aria-label="May 10, 2026" selected range-start in-range style="width: 48px;"/>
            <DesignComponent value="2026-05-11" label="11" aria-label="May 11, 2026" in-range style="width: 48px;"/>
            <DesignComponent value="2026-05-12" label="12" aria-label="May 12, 2026" in-range edge-end style="width: 48px;"/>
            <DesignComponent value="2026-05-13" label="13" aria-label="May 13, 2026" selected range-end in-range style="width: 48px;"/>
          </div>
          <div class="wiki-storybook-group" style="gap: 0;">
            <DesignComponent value="2026-05-14" label="14" aria-label="May 14, 2026" hover-start in-hover-range edge-start style="width: 48px;"/>
            <DesignComponent value="2026-05-15" label="15" aria-label="May 15, 2026" in-hover-range style="width: 48px;"/>
            <DesignComponent value="2026-05-16" label="16" aria-label="May 16, 2026" hover-end in-hover-range style="width: 48px;"/>
          </div>
        </div>
      `,
      play: `
const cells = canvasElement.querySelectorAll('.design-component')
await expect(cells.length).toBe(7)
await expect(cells[0]).toHaveClass('design-component--rangeStart')
await expect(cells[1]).toHaveClass('design-component--inRange')
await expect(cells[2]).toHaveClass('design-component--edgeEnd')
await expect(cells[3]).toHaveClass('design-component--rangeEnd')
await expect(cells[4]).toHaveClass('design-component--hoverStart')
await expect(cells[4]).toHaveClass('design-component--edgeStart')
await expect(cells[5]).toHaveClass('design-component--inHoverRange')
await expect(cells[6]).toHaveClass('design-component--hoverEnd')
      `
    },
    {
      id: 'CalendarItemEventSelect',
      name: {
        en: 'select event',
        ru: 'Событие select'
      },
      setup: `
      const selectedDate: Ref<string> = ref('none')

      const onSelect = (_event: MouseEvent, value?: CalendarDateString): void => {
        selectedDate.value = value ?? 'undefined'
      }

      return { selectedDate, onSelect }
      `,
      template: `
        <div class="wiki-storybook-flex-align-center">
          <DesignComponent value="2026-05-14" label="14" aria-label="May 14, 2026" @select="onSelect"/>
          <div class="wiki-storybook-card">Selected: {{ selectedDate }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const dayButton = canvas.getByRole('button', { name: 'May 14, 2026' })
const card = canvasElement.querySelector('.wiki-storybook-card')
await userEvent.click(dayButton)
await expect(card).toHaveTextContent('Selected: 2026-05-14')
      `
    },
    {
      id: 'CalendarItemEventHover',
      name: {
        en: 'hover event',
        ru: 'Событие hover'
      },
      setup: `
      const hoveredDate: Ref<string> = ref('none')

      const onHover = (_event: MouseEvent, value?: CalendarDateString): void => {
        hoveredDate.value = value ?? 'undefined'
      }

      return { hoveredDate, onHover }
      `,
      template: `
        <div class="wiki-storybook-flex-align-center">
          <DesignComponent value="2026-05-21" label="21" aria-label="May 21, 2026" @hover="onHover"/>
          <div class="wiki-storybook-card">Hovered: {{ hoveredDate }}</div>
        </div>
      `,
      play: `
const cell = canvasElement.querySelector('.design-component')
const card = canvasElement.querySelector('.wiki-storybook-card')
if (cell) {
  await userEvent.hover(cell)
}
await waitFor(() => {
  expect(card).toHaveTextContent('Hovered: 2026-05-21')
})
      `
    },
    {
      id: 'CalendarItemEventFocus',
      name: {
        en: 'focus event',
        ru: 'Событие focus'
      },
      setup: `
      const focusedDate: Ref<string> = ref('none')

      const onFocus = (_event: FocusEvent, value?: CalendarDateString): void => {
        focusedDate.value = value ?? 'undefined'
      }

      return { focusedDate, onFocus }
      `,
      template: `
        <div class="wiki-storybook-flex-align-center">
          <DesignComponent value="2026-05-22" label="22" aria-label="May 22, 2026" @focus="onFocus"/>
          <div class="wiki-storybook-card">Focused: {{ focusedDate }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const dayButton = canvas.getByRole('button', { name: 'May 22, 2026' })
const card = canvasElement.querySelector('.wiki-storybook-card')
dayButton.focus()
await waitFor(() => {
  expect(card).toHaveTextContent('Focused: 2026-05-22')
})
      `
    },
    {
      id: 'CalendarItemExposedMethods',
      name: {
        en: 'Exposed methods',
        ru: 'Экспортируемые методы'
      },
      setup: `
      const calendarItemReference: Ref<CalendarItemExpose | undefined> = ref()
      const focusStatus: Ref<string> = ref('idle')

      const triggerFocus = (): void => {
        calendarItemReference.value?.focus()
        focusStatus.value = 'focus() called'
      }

      return { calendarItemReference, focusStatus, triggerFocus }
      `,
      template: `
        <div class="wiki-storybook-flex-align-center">
          <button class="wiki-storybook-button" @click="triggerFocus">Focus day</button>
          <DesignComponent ref="calendarItemReference" value="2026-05-25" label="25" aria-label="May 25, 2026"/>
          <div class="wiki-storybook-card">{{ focusStatus }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const focusButton = canvas.getByRole('button', { name: 'Focus day' })
const dayButton = canvas.getByRole('button', { name: 'May 25, 2026' })
await userEvent.click(focusButton)
await expect(dayButton).toHaveFocus()
      `
    },
    {
      id: 'CalendarItemTestSlotsAndGuards',
      name: {
        en: 'Test: Slots, tabindex, skeleton, and disabled/readonly guards',
        ru: 'Тест: Слоты, tabindex, скелетон и блокировки disabled/readonly'
      },
      propsName: ['tabindex', 'disabled', 'readonly', 'isSkeleton', 'item'],
      setup: `
      const selectCount: Ref<number> = ref(0)

      const onSelect = (): void => {
        selectCount.value += 1
      }

      return { selectCount, onSelect }
      `,
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent
            value="2026-05-01"
            label="1"
            aria-label="May 1, 2026"
            :tabindex="-1"
            class="test-slot-item"
            @select="onSelect"
          >
            <template #default="{ label }"><strong>{{ label }}*</strong></template>
            <template #extra><span class="test-extra-dot">•</span></template>
          </DesignComponent>

          <DesignComponent
            value="2026-05-02"
            label="2"
            aria-label="May 2, 2026"
            readonly
            class="test-readonly-item"
            @select="onSelect"
          />

          <DesignComponent
            value="2026-05-03"
            label="3"
            aria-label="May 3, 2026"
            disabled
            selected
            class="test-disabled-selected-item"
            @select="onSelect"
          />

          <DesignComponent
            value="2026-05-04"
            label="4"
            aria-label="May 4, 2026"
            is-skeleton
            class="test-skeleton-item"
          />

          <div class="wiki-storybook-card">Clicks: {{ selectCount }}</div>
        </div>
      `,
      play: `
const slotCell = canvasElement.querySelector('.test-slot-item')
const readonlyButton = canvasElement.querySelector<HTMLButtonElement>('.test-readonly-item button')
const disabledSelectedCell = canvasElement.querySelector('.test-disabled-selected-item')
const card = canvasElement.querySelector('.wiki-storybook-card')

await expect(slotCell?.querySelector('button')).toHaveAttribute('tabindex', '-1')
await expect(slotCell?.querySelector('.test-extra-dot')).toBeInTheDocument()
await expect(slotCell?.textContent).toContain('1*')
await expect(disabledSelectedCell).toHaveAttribute('aria-disabled', 'true')
await expect(disabledSelectedCell).not.toHaveAttribute('aria-selected')

if (readonlyButton) {
  await userEvent.click(readonlyButton)
}
await expect(card).toHaveTextContent('Clicks: 0')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CalendarItem'} type={'calendarItem'}/>

<StorybookDescriptions componentName={'CalendarItem'} type={'states'}/>
<Canvas of={Component.CalendarItemStates}/>

<StorybookDescriptions componentName={'CalendarItem'} type={'range'}/>
<Canvas of={Component.CalendarItemRange}/>
    `,
    events: `
<StorybookDescriptions componentName={'CalendarItem'} type={'event.select'}/>
<Canvas of={Component.CalendarItemEventSelect}/>

<StorybookDescriptions componentName={'CalendarItem'} type={'event.hover'}/>
<Canvas of={Component.CalendarItemEventHover}/>

<StorybookDescriptions componentName={'CalendarItem'} type={'event.focus'}/>
<Canvas of={Component.CalendarItemEventFocus}/>
    `,
    expose: `
<StorybookDescriptions componentName={'CalendarItem'} type={'expose'}/>
<Canvas of={Component.CalendarItemExposedMethods}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <CalendarItem value="2026-05-14" label="14" aria-label="May 14, 2026" today />
      </div>
    `,
    description: 'Standalone reusable calendar day cell with gridcell ARIA semantics, range/hover connectors, Ripple, and Skeleton support.',
    hide: true
  }
}
