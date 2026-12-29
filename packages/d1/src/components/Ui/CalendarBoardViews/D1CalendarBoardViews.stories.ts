import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1CalendarBoardViews from './D1CalendarBoardViews.vue'
import { CalendarBoardViewsWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref, type Ref } from 'vue'
import type { CalendarBoardView, CalendarBoardViewsExpose } from '@dxtmisha/constructor/CalendarBoardViews'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/CalendarBoardViews',
  component: D1CalendarBoardViews,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: CalendarBoardViewsWikiStorybook.getDescription()
      }
    }
  },
  argTypes: CalendarBoardViewsWikiStorybook.getWiki(),
  args: CalendarBoardViewsWikiStorybook.getValues()
} satisfies Meta<typeof D1CalendarBoardViews>

export default meta

type Story = StoryObj<typeof meta>

export const CalendarBoardViews: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1CalendarBoardViews },
    setup: () => ({ args }),
    template: `
      <D1CalendarBoardViews
      v-bind="args"
      :model-value="args.modelValue || 'month'"
    />
    `
  }),
  play: async ({ canvasElement }) => {
    const rootElement = canvasElement.querySelector('.d1-calendarBoardViews')
    await expect(rootElement).toBeInTheDocument()
    await expect(rootElement).toHaveAttribute('role', 'group')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const CalendarBoardViewsVisibility: Story = {
  name: 'Управление составом видов',
  render: () => ({
    components: { D1CalendarBoardViews },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">All 4 views</div>
            <D1CalendarBoardViews model-value="month"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">showYear = false</div>
            <D1CalendarBoardViews model-value="week" :show-year="false"/>
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--compact wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label">views = ['day', 'month']</div>
            <D1CalendarBoardViews model-value="day" :views="['day', 'month']"/>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const groups = canvasElement.querySelectorAll('.d1-calendarBoardViews')
    await expect(groups.length).toBe(3)
    await expect(groups[0].querySelectorAll('button').length).toBe(4)
    await expect(groups[1].querySelectorAll('button').length).toBe(3)
    await expect(groups[2].querySelectorAll('button').length).toBe(2)
  }
}
export const CalendarBoardViewsTestInteractionAndExpose: Story = {
  name: 'Тест: События выбора, hideSingle, disabled/readonly и expose API',
  render: () => ({
    components: { D1CalendarBoardViews },
    setup() {
      const activeView: Ref<CalendarBoardView> = ref('month')
      const lastSelected: Ref<string> = ref('none')
      const viewsReference: Ref<CalendarBoardViewsExpose | undefined> = ref()

      const onSelect = (view: CalendarBoardView): void => {
        lastSelected.value = view
      }

      const switchToDay = (): void => {
        viewsReference.value?.setValue('day')
      }

      return { activeView, lastSelected, viewsReference, onSelect, switchToDay }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <D1CalendarBoardViews
              ref="viewsReference"
              v-model="activeView"
              class="test-interactive-views"
              @select="onSelect"
            />
            <button class="wiki-storybook-button" @click="switchToDay">Set Day via Expose</button>
          </div>
          <D1CalendarBoardViews
            class="test-hidden-single"
            model-value="month"
            :views="['month']"
            hide-single
          />
          <D1CalendarBoardViews
            class="test-visible-single"
            model-value="month"
            :views="['month']"
            :hide-single="false"
          />
          <D1CalendarBoardViews
            class="test-disabled-views"
            model-value="week"
            disabled
          />
          <div class="wiki-storybook-card">Active: {{ activeView }} | Selected: {{ lastSelected }}</div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const card = canvasElement.querySelector('.wiki-storybook-card')
    const hiddenSingle = canvasElement.querySelector('.test-hidden-single')
    const visibleSingle = canvasElement.querySelector('.test-visible-single')
    const disabledViews = canvasElement.querySelector('.test-disabled-views')

    await expect(hiddenSingle).toBeNull()
    await expect(visibleSingle).toBeInTheDocument()
    await expect(disabledViews).toHaveClass('d1-calendarBoardViews--disabled')

    const exposeButton = canvas.getByRole('button', { name: 'Set Day via Expose' })
    await userEvent.click(exposeButton)
    await expect(card).toHaveTextContent('Active: day')
  }
}
// :story-items [!] System label / Системная метка
