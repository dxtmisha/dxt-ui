import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1MapControlSearch from './D1MapControlSearch.vue'
import { MapControlSearchWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { MapControlSearchExpose } from '@dxtmisha/constructor/MapControlSearch'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/MapControlSearch',
  component: D1MapControlSearch,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: MapControlSearchWikiStorybook.getDescription()
      }
    }
  },
  argTypes: MapControlSearchWikiStorybook.getWiki(),
  args: MapControlSearchWikiStorybook.getValues()
} satisfies Meta<typeof D1MapControlSearch>

export default meta

type Story = StoryObj<typeof meta>

export const MapControlSearch: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapControlSearch },
    setup: () => ({ args }),
    template: `
      <D1MapControlSearch v-bind="args" :placeholder="args.placeholder ?? 'Search on map'" />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-mapControlSearch')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'search')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const MapControlSearchStates: Story = {
  name: 'Поле поиска и состояния',
  render: () => ({
    components: { D1MapControlSearch },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">default</div>
            <D1MapControlSearch placeholder="Search places, streets, cities..." data-testid="search-default" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">disabled</div>
            <D1MapControlSearch placeholder="Disabled search" disabled data-testid="search-disabled" />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('search-default')).toHaveAttribute('role', 'search')
    await expect(canvas.getByTestId('search-disabled')).toHaveClass('d1-mapControlSearch--disabled')
  }
}
export const MapControlSearchTestSlotAndExpose: Story = {
  name: 'Тест: Пользовательский слот default и метод clear()',
  render: () => ({
    components: { D1MapControlSearch },
    setup() {
      const searchReference = ref<MapControlSearchExpose>()
      const clearedCount = ref(0)
      const handleClear = () => {
        clearedCount.value += 1
      }
      const triggerClear = () => {
        searchReference.value?.clear()
      }
      return { searchReference, clearedCount, handleClear, triggerClear }
    },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1MapControlSearch
            ref="searchReference"
            placeholder="Custom slot search"
            data-testid="search-slotted"
            @clear="handleClear"
          >
            <template #default="{ clear }">
              <button type="button" class="wiki-storybook-button" data-testid="search-slot-clear" @click="clear">
                Reset Search
              </button>
            </template>
          </D1MapControlSearch>
          <button type="button" class="wiki-storybook-button" data-testid="search-expose-clear" @click="triggerClear">
            clear()
          </button>
          <span class="wiki-storybook-card" data-testid="search-clear-count">{{ clearedCount }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByTestId('search-slot-clear'))
    await expect(canvas.getByTestId('search-clear-count').textContent?.trim()).toBe('1')
    await userEvent.click(canvas.getByTestId('search-expose-clear'))
    await expect(canvas.getByTestId('search-clear-count').textContent?.trim()).toBe('2')
  }
}
// :story-items [!] System label / Системная метка
