import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarEvent from './D1CalendarEvent.vue'
import { CalendarEventWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarEvent',
  component: D1CalendarEvent,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarEventWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarEventWikiStorybook.getWiki(),
  args: CalendarEventWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarEvent>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarEvent: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarEvent },
    setup: () => ({ args }),
    template: `
      <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 240px;">
      <D1CalendarEvent
        v-bind="args"
        :label="args.label ?? 'Weekly Planning'"
        :time="args.time ?? '09:30'"
      />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const eventElement = canvasElement.querySelector('.d1-calendarEvent')
    await expect(eventElement).toBeInTheDocument()
    await expect(eventElement?.tagName).toBe('BUTTON')
    await expect(eventElement).toHaveAttribute('type', 'button')
    await expect(eventElement?.querySelector('.d1-calendarEvent__time')).toBeInTheDocument()
    await expect(eventElement?.querySelector('.d1-calendarEvent__label')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CalendarEventVariants: Story = {
  name: 'Варианты отображения',
  render: () => ({
    components: { D1CalendarEvent },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">default (dot)</div>
            <D1CalendarEvent time="09:30" label="Weekly Planning"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">icon</div>
            <D1CalendarEvent icon="event" time="11:00" label="Frontend Summit"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">allDay</div>
            <D1CalendarEvent all-day label="Winter Offsite Retreat"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">card</div>
            <div>
              <D1CalendarEvent card time="14:00 – 15:30" label="UI Architecture Review" description="Room 4B · Design System"/>
            </div>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 220px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">compact</div>
            <D1CalendarEvent compact time="16:00" label="Quick Sync"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-calendarEvent')
    await expect(items.length).toBe(5)
    await expect(items[0].querySelector('.d1-calendarEvent__dot')).toBeInTheDocument()
    await expect(items[1].querySelector('.d1-calendarEvent__dot')).toBeNull()
    await expect(items[2]).toHaveClass('d1-calendarEvent--allDay')
    await expect(items[2].querySelector('.d1-calendarEvent__dot')).toBeNull()
    await expect(items[3]).toHaveClass('d1-calendarEvent--card')
    await expect(items[3].querySelector('.d1-calendarEvent__dot')).toBeNull()
    await expect(items[3].querySelector('.d1-calendarEvent__description')).toHaveTextContent('Room 4B · Design System')
    await expect(items[4]).toHaveClass('d1-calendarEvent--compact')
  }
}
export const CalendarEventContinuation: Story = {
  name: 'Многодневный перенос',
  render: () => ({
    components: { D1CalendarEvent },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">continuedEnd</div>
            <D1CalendarEvent all-day continued-end label="Design Sprint (Week 1)"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">continuedStart + continuedEnd</div>
            <D1CalendarEvent all-day continued-start continued-end label="Design Sprint (Week 2)"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">continuedStart</div>
            <D1CalendarEvent all-day continued-start label="Design Sprint (Week 3)"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-calendarEvent')
    await expect(items.length).toBe(3)
    await expect(items[0]).toHaveClass('d1-calendarEvent--allDay')
    await expect(items[0]).toHaveClass('d1-calendarEvent--continuedEnd')
    await expect(items[1]).toHaveClass('d1-calendarEvent--continuedStart')
    await expect(items[1]).toHaveClass('d1-calendarEvent--continuedEnd')
    await expect(items[2]).toHaveClass('d1-calendarEvent--continuedStart')
  }
}
export const CalendarEventStates: Story = {
  name: 'Интерактивные состояния',
  render: () => ({
    components: { D1CalendarEvent },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">selected</div>
            <D1CalendarEvent selected time="10:00" label="Selected Event"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">disabled</div>
            <D1CalendarEvent disabled time="11:00" label="Disabled Event"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">readonly</div>
            <D1CalendarEvent readonly time="12:00" label="Readonly Event"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 200px;">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">dot = false</div>
            <D1CalendarEvent :dot="false" time="13:00" label="No Dot Event"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-calendarEvent')
    await expect(items.length).toBe(4)
    await expect(items[0]).toHaveClass('d1-calendarEvent--selected')
    await expect(items[0]).toHaveAttribute('aria-pressed', 'true')
    await expect(items[1]).toHaveClass('d1-calendarEvent--disabled')
    await expect(items[1]).toHaveAttribute('aria-disabled', 'true')
    await expect(items[1]).toBeDisabled()
    await expect(items[2]).toHaveClass('d1-calendarEvent--readonly')
    await expect(items[3].querySelector('.d1-calendarEvent__dot')).toBeNull()
  }
}
export const CalendarEventEventClick: Story = {
  name: 'Событие click',
  render: () => ({
    components: { D1CalendarEvent },
    setup() {
      const clickCount: Ref<number> = ref(0)

      const onEventClick = (_event: MouseEvent): void => {
        clickCount.value += 1
      }

      return { clickCount, onEventClick }
    },
    template: `
        
        <div class="wiki-storybook-flex-align-center">
          <div style="width: 220px;">
            <D1CalendarEvent
              time="10:30"
              label="Product Demo"
              @click="onEventClick"
            />
          </div>
          <div class="wiki-storybook-card">Clicks: {{ clickCount }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const eventButton = canvas.getByRole('button', { name: /Product Demo/i })
    const card = canvasElement.querySelector('.wiki-storybook-card')
    await userEvent.click(eventButton)
    await expect(card).toHaveTextContent('Clicks: 1')
  }
}
export const CalendarEventSlotDefault: Story = {
  name: 'Слот default',
  render: () => ({
    components: { D1CalendarEvent },
    template: `
        
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding" style="width: 260px;">
          <D1CalendarEvent time="15:00">
            <strong>Custom</strong>&nbsp;<em>slot content</em>
            <template #description>Room 2A</template>
          </D1CalendarEvent>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const eventElement = canvasElement.querySelector('.d1-calendarEvent')
    await expect(eventElement?.querySelector('strong')).toHaveTextContent('Custom')
    await expect(eventElement?.querySelector('em')).toHaveTextContent('slot content')
    await expect(eventElement?.querySelector('.d1-calendarEvent__description')).toHaveTextContent('Room 2A')
  }
}
export const CalendarEventTestTagsAndCombinations: Story = {
  name: 'Тест: Теги, ariaLabel, порядок в card, блокировки и stopPropagation',
  render: () => ({
    components: { D1CalendarEvent },
    setup() {
      const eventClicks: Ref<number> = ref(0)
      const parentClicks: Ref<number> = ref(0)

      const onEventClick = (_event: MouseEvent): void => {
        eventClicks.value += 1
      }

      const onParentClick = (): void => {
        parentClicks.value += 1
      }

      return { eventClicks, parentClicks, onEventClick, onParentClick }
    },
    template: `
        
        <div class="wiki-storybook-group" @click="onParentClick">
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-div-tag"
              tag="div"
              aria-label="Accessible Div Event"
              time="08:00"
              label="Div Event"
              @click="onEventClick"
            />
          </div>
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-link-tag"
              tag="a"
              href="#event-details"
              label="Link Event"
            />
          </div>
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-card-order"
              card
              time="14:00 – 15:00"
              label="Card Title First"
            />
          </div>
          <div style="width: 220px;">
            <D1CalendarEvent
              class="test-disabled-selected"
              disabled
              selected
              label="Disabled Selected"
              @click="onEventClick"
            />
          </div>
          <div style="width: 220px;">
            <D1CalendarEvent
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
      
    `
  }),
  play: async ({ canvasElement }) => {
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
      child => child.classList.contains('d1-calendarEvent__label') || child.classList.contains('d1-calendarEvent__time')
    )
    await expect(cardChildren.length).toBe(2)
    await expect(cardChildren[0]).toHaveClass('d1-calendarEvent__label')
    await expect(cardChildren[1]).toHaveClass('d1-calendarEvent__time')

    await expect(disabledSelected).toHaveClass('d1-calendarEvent--disabled')
    await expect(disabledSelected).toHaveClass('d1-calendarEvent--selected')
    await expect(disabledSelected).toHaveAttribute('aria-disabled', 'true')
    await expect(disabledSelected).toHaveAttribute('aria-pressed', 'true')

    await expect(readonlyCombined).toHaveClass('d1-calendarEvent--readonly')
    await expect(readonlyCombined).toHaveClass('d1-calendarEvent--allDay')
    await expect(readonlyCombined).toHaveClass('d1-calendarEvent--compact')
    await expect(readonlyCombined).toHaveClass('d1-calendarEvent--continuedStart')
    await expect(readonlyCombined).toHaveClass('d1-calendarEvent--continuedEnd')

    if (divEvent) {
      await userEvent.click(divEvent)
    }
    if (readonlyCombined) {
      await userEvent.click(readonlyCombined)
    }

    await expect(card).toHaveTextContent('Event clicks: 1 | Parent clicks: 0')
  }
}
// :story-items [!] System label / Системная метка
