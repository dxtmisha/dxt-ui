import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CalendarEvent properties
 *
 * Описания свойств компонента CalendarEvent
 */
export const wikiDescriptionsCalendarEvent: StorybookComponentsDescriptionItem = {
  name: 'CalendarEvent',
  description: {
    en: 'Interactive calendar event pill, multi-day all-day banner, or timeline schedule card with icon, dot, continuation edges, and Ripple feedback',
    ru: 'Интерактивный элемент события календаря: плашка с точкой, многодневная полоса или карточка расписания с иконкой, стыками переноса и Ripple'
  },
  possibilities: {
    en: [
      'inline dot pill, icon-prefixed entry, all-day banner, timeline card, and compact layouts',
      'multi-day continuation connectors via continuedStart and continuedEnd',
      'configurable root HTML tag (button, div, a) with ARIA pressed/disabled/label semantics',
      'interactive click handling with automatic disabled and readonly guards and custom default slot'
    ],
    ru: [
      'режимы строчной плашки с точкой, записи с иконкой, полосы allDay, карточки card и компактного вида compact',
      'соединители многодневного переноса через continuedStart и continuedEnd',
      'настраиваемый корневой HTML-тег (button, div, a) с ARIA-атрибутами pressed, disabled и label',
      'обработка клика с защитой для disabled/readonly и пользовательским слотом default'
    ]
  },
  import: [
    'import { ref, type Ref } from \'vue\''
  ],
  render: `
    <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 240px;">
      <DesignComponent
        v-bind="args"
        :label="args.label ?? 'Weekly Planning'"
        :time="args.time ?? '09:30'"
      />
    </div>
  `,
  play: `
const eventElement = canvasElement.querySelector('.design-component')
await expect(eventElement).toBeInTheDocument()
await expect(eventElement?.tagName).toBe('BUTTON')
await expect(eventElement).toHaveAttribute('type', 'button')
await expect(eventElement?.querySelector('.design-component__time')).toBeInTheDocument()
await expect(eventElement?.querySelector('.design-component__label')).toBeInTheDocument()
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'CalendarEventVariants',
      name: {
        en: 'Display variants',
        ru: 'Варианты отображения'
      },
      propsName: ['dot', 'icon', 'allDay', 'card', 'compact'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">default (dot)</div>
            <DesignComponent time="09:30" label="Weekly Planning"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">icon</div>
            <DesignComponent icon="event" time="11:00" label="Frontend Summit"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">allDay</div>
            <DesignComponent all-day label="Winter Offsite Retreat"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">card</div>
            <div>
              <DesignComponent card time="14:00 – 15:30" label="UI Architecture Review" description="Room 4B · Design System"/>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">compact</div>
            <DesignComponent compact time="16:00" label="Quick Sync"/>
          </div>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(5)
await expect(items[0].querySelector('.design-component__dot')).toBeInTheDocument()
await expect(items[1].querySelector('.design-component__dot')).toBeNull()
await expect(items[2]).toHaveClass('design-component--allDay')
await expect(items[2].querySelector('.design-component__dot')).toBeNull()
await expect(items[3]).toHaveClass('design-component--card')
await expect(items[3].querySelector('.design-component__dot')).toBeNull()
await expect(items[3].querySelector('.design-component__description')).toHaveTextContent('Room 4B · Design System')
await expect(items[4]).toHaveClass('design-component--compact')
      `
    },
    {
      id: 'CalendarEventContinuation',
      name: {
        en: 'Multi-day continuation',
        ru: 'Многодневный перенос'
      },
      propsName: ['allDay', 'continuedStart', 'continuedEnd'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">continuedEnd</div>
            <DesignComponent all-day continued-end label="Design Sprint (Week 1)"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">continuedStart + continuedEnd</div>
            <DesignComponent all-day continued-start continued-end label="Design Sprint (Week 2)"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">continuedStart</div>
            <DesignComponent all-day continued-start label="Design Sprint (Week 3)"/>
          </div>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(3)
await expect(items[0]).toHaveClass('design-component--allDay')
await expect(items[0]).toHaveClass('design-component--continuedEnd')
await expect(items[1]).toHaveClass('design-component--continuedStart')
await expect(items[1]).toHaveClass('design-component--continuedEnd')
await expect(items[2]).toHaveClass('design-component--continuedStart')
      `
    },
    {
      id: 'CalendarEventStates',
      name: {
        en: 'Interactive states',
        ru: 'Интерактивные состояния'
      },
      propsName: ['selected', 'disabled', 'readonly', 'dot'],
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">selected</div>
            <DesignComponent selected time="10:00" label="Selected Event"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">disabled</div>
            <DesignComponent disabled time="11:00" label="Disabled Event"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">readonly</div>
            <DesignComponent readonly time="12:00" label="Readonly Event"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">dot = false</div>
            <DesignComponent :dot="false" time="13:00" label="No Dot Event"/>
          </div>
        </div>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component')
await expect(items.length).toBe(4)
await expect(items[0]).toHaveClass('design-component--selected')
await expect(items[0]).toHaveAttribute('aria-pressed', 'true')
await expect(items[1]).toHaveClass('design-component--disabled')
await expect(items[1]).toHaveAttribute('aria-disabled', 'true')
await expect(items[1]).toBeDisabled()
await expect(items[2]).toHaveClass('design-component--readonly')
await expect(items[3].querySelector('.design-component__dot')).toBeNull()
      `
    },
    {
      id: 'CalendarEventEventClick',
      name: {
        en: 'click event',
        ru: 'Событие click'
      },
      setup: `
      const clickCount: Ref<number> = ref(0)

      const onEventClick = (_event: MouseEvent): void => {
        clickCount.value += 1
      }

      return { clickCount, onEventClick }
      `,
      template: `
        <div class="wiki-storybook-flex-align-center">
          <div style="width: 220px;">
            <DesignComponent
              time="10:30"
              label="Product Demo"
              @click="onEventClick"
            />
          </div>
          <div class="wiki-storybook-card">Clicks: {{ clickCount }}</div>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const eventButton = canvas.getByRole('button', { name: /Product Demo/i })
const card = canvasElement.querySelector('.wiki-storybook-card')
await userEvent.click(eventButton)
await expect(card).toHaveTextContent('Clicks: 1')
      `
    },
    {
      id: 'CalendarEventSlotDefault',
      name: {
        en: 'Default slot',
        ru: 'Слот default'
      },
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 260px;">
          <DesignComponent time="15:00">
            <strong>Custom</strong>&nbsp;<em>slot content</em>
            <template #description>Room 2A</template>
          </DesignComponent>
        </div>
      `,
      play: `
const eventElement = canvasElement.querySelector('.design-component')
await expect(eventElement?.querySelector('strong')).toHaveTextContent('Custom')
await expect(eventElement?.querySelector('em')).toHaveTextContent('slot content')
await expect(eventElement?.querySelector('.design-component__description')).toHaveTextContent('Room 2A')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Automated QA Only — Not included in documentation)
    // =========================================================================
    {
      id: 'CalendarEventTestTagsAndCombinations',
      name: {
        en: 'Test: Tags, ariaLabel, card order, guards and stopPropagation',
        ru: 'Тест: Теги, ariaLabel, порядок в card, блокировки и stopPropagation'
      },
      propsName: ['tag', 'ariaLabel', 'card', 'allDay', 'compact', 'selected', 'disabled', 'readonly', 'continuedStart', 'continuedEnd'],
      setup: `
      const eventClicks: Ref<number> = ref(0)
      const parentClicks: Ref<number> = ref(0)

      const onEventClick = (_event: MouseEvent): void => {
        eventClicks.value += 1
      }

      const onParentClick = (): void => {
        parentClicks.value += 1
      }

      return { eventClicks, parentClicks, onEventClick, onParentClick }
      `,
      template: `
        <div class="wiki-storybook-group" @click="onParentClick">
          <div style="width: 220px;">
            <DesignComponent
              class="test-div-tag"
              tag="div"
              aria-label="Accessible Div Event"
              time="08:00"
              label="Div Event"
              @click="onEventClick"
            />
          </div>
          <div style="width: 220px;">
            <DesignComponent
              class="test-link-tag"
              tag="a"
              href="#event-details"
              label="Link Event"
            />
          </div>
          <div style="width: 220px;">
            <DesignComponent
              class="test-card-order"
              card
              time="14:00 – 15:00"
              label="Card Title First"
            />
          </div>
          <div style="width: 220px;">
            <DesignComponent
              class="test-disabled-selected"
              disabled
              selected
              label="Disabled Selected"
              @click="onEventClick"
            />
          </div>
          <div style="width: 220px;">
            <DesignComponent
              class="test-readonly-guard"
              readonly
              all-day
              compact
              continued-start
              continued-end
              label="Readonly Combined"
              @click="onEventClick"
            />
          </div>
          <div class="wiki-storybook-card">Event clicks: {{ eventClicks }} | Parent clicks: {{ parentClicks }}</div>
        </div>
      `,
      play: `
const divEvent = canvasElement.querySelector<HTMLElement>('.test-div-tag')
const linkEvent = canvasElement.querySelector<HTMLElement>('.test-link-tag')
const cardEvent = canvasElement.querySelector<HTMLElement>('.test-card-order')
const disabledSelected = canvasElement.querySelector<HTMLButtonElement>('.test-disabled-selected')
const readonlyCombined = canvasElement.querySelector<HTMLButtonElement>('.test-readonly-guard')
const card = canvasElement.querySelector('.wiki-storybook-card')

await expect(divEvent?.tagName).toBe('DIV')
await expect(divEvent).not.toHaveAttribute('type')
await expect(divEvent).toHaveAttribute('aria-label', 'Accessible Div Event')

await expect(linkEvent?.tagName).toBe('A')

const cardChildren = Array.from(cardEvent?.children ?? []).filter(
  child => child.classList.contains('design-component__label') || child.classList.contains('design-component__time')
)
await expect(cardChildren.length).toBe(2)
await expect(cardChildren[0]).toHaveClass('design-component__label')
await expect(cardChildren[1]).toHaveClass('design-component__time')

await expect(disabledSelected).toHaveClass('design-component--disabled')
await expect(disabledSelected).toHaveClass('design-component--selected')
await expect(disabledSelected).toHaveAttribute('aria-disabled', 'true')
await expect(disabledSelected).toHaveAttribute('aria-pressed', 'true')

await expect(readonlyCombined).toHaveClass('design-component--readonly')
await expect(readonlyCombined).toHaveClass('design-component--allDay')
await expect(readonlyCombined).toHaveClass('design-component--compact')
await expect(readonlyCombined).toHaveClass('design-component--continuedStart')
await expect(readonlyCombined).toHaveClass('design-component--continuedEnd')

if (divEvent) {
  await userEvent.click(divEvent)
}
if (readonlyCombined) {
  await userEvent.click(readonlyCombined)
}

await expect(card).toHaveTextContent('Event clicks: 1 | Parent clicks: 0')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CalendarEvent'} type={'calendarEvent'}/>

<StorybookDescriptions componentName={'CalendarEvent'} type={'variants'}/>
<Canvas of={Component.CalendarEventVariants}/>

<StorybookDescriptions componentName={'CalendarEvent'} type={'continuation'}/>
<Canvas of={Component.CalendarEventContinuation}/>

<StorybookDescriptions componentName={'CalendarEvent'} type={'states'}/>
<Canvas of={Component.CalendarEventStates}/>
    `,
    events: `
<StorybookDescriptions componentName={'Event'} type={'click'}/>
<Canvas of={Component.CalendarEventEventClick}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Slot'} type={'default'}/>
<Canvas of={Component.CalendarEventSlotDefault}/>
    `
  },
  ai: {
    render: `
      <div :class="classDemo.item">
        <CalendarEvent time="09:30" label="Weekly Planning" />
      </div>
    `,
    description: 'Compact interactive calendar event pill, multi-day all-day banner, or timeline card with dot/icon indicators, continuation connectors, and ARIA click guards.',
    hide: true
  }
}
