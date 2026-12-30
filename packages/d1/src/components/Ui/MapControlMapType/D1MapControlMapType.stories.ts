import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1MapControlMapType from './D1MapControlMapType.vue'
import { MapControlMapTypeWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { MapType } from '@dxtmisha/maps'
import type { MapControlMapTypeExpose } from '@dxtmisha/constructor/MapControlMapType'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/MapControlMapType',
  component: D1MapControlMapType,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: MapControlMapTypeWikiStorybook.getDescription()
      }
    }
  },
  argTypes: MapControlMapTypeWikiStorybook.getWiki(),
  args: MapControlMapTypeWikiStorybook.getValues()
} satisfies Meta<typeof D1MapControlMapType>

export default meta

type Story = StoryObj<typeof meta>

export const MapControlMapType: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapControlMapType },
    setup: () => ({ args }),
    template: `
      <D1MapControlMapType v-bind="args" />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-mapControlMapType')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'group')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const MapControlMapTypeModes: Story = {
  name: 'Режимы отображения (menu и buttons)',
  render: () => ({
    components: { D1MapControlMapType },
    setup() {
      const activeType = ref<MapType>('roadmap')
      const onChange = (nextType: MapType) => {
        activeType.value = nextType
      }
      return { activeType, onChange }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-group">
            <div class="wiki-storybook-item wiki-storybook-item--auto">
              <div class="wiki-storybook-item__label">mode: menu</div>
              <D1MapControlMapType
                v-model:map-type="activeType"
                mode="menu"
                data-testid="map-type-menu"
                @change="onChange"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto">
              <div class="wiki-storybook-item__label">mode: buttons (horizontal)</div>
              <D1MapControlMapType
                v-model:map-type="activeType"
                mode="buttons"
                direction="horizontal"
                data-testid="map-type-buttons-h"
                @change="onChange"
              />
            </div>
            <div class="wiki-storybook-item wiki-storybook-item--auto">
              <div class="wiki-storybook-item__label">mode: buttons (vertical)</div>
              <D1MapControlMapType
                v-model:map-type="activeType"
                mode="buttons"
                direction="vertical"
                :types="['roadmap', 'satellite']"
                data-testid="map-type-buttons-v"
                @change="onChange"
              />
            </div>
          </div>
          <span class="wiki-storybook-card" data-testid="map-type-active">{{ activeType }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const horizontalButtons = canvas.getByTestId('map-type-buttons-h').querySelectorAll<HTMLButtonElement>('button')
    await expect(horizontalButtons.length).toBe(4)
    await expect(canvas.getByTestId('map-type-buttons-v')).toHaveClass('d1-mapControlMapType--direction--vertical')
    await step('Switch base layer to satellite via buttons mode', async () => {
      await userEvent.click(horizontalButtons[1])
    })
    await expect(canvas.getByTestId('map-type-active')).toHaveTextContent('satellite')
    await expect(horizontalButtons[1]).toHaveAttribute('aria-pressed', 'true')
  }
}
export const MapControlMapTypeTestSelectionAndSlots: Story = {
  name: 'Тест: Отключённое состояние, слот option и expose API',
  render: () => ({
    components: { D1MapControlMapType },
    setup() {
      const switcherReference = ref<MapControlMapTypeExpose>()
      const currentType = ref<MapType>('roadmap')
      const setTerrain = () => {
        switcherReference.value?.setMapType('terrain')
      }
      return { switcherReference, currentType, setTerrain }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1MapControlMapType
            ref="switcherReference"
            v-model:map-type="currentType"
            mode="buttons"
            data-testid="map-type-slotted"
          >
            <template #option="{ label, selected }">
              <span>{{ selected ? '[' + label + ']' : label }}</span>
            </template>
          </D1MapControlMapType>
          <D1MapControlMapType mode="buttons" disabled data-testid="map-type-disabled" />
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" data-testid="map-type-set-terrain" @click="setTerrain">
              setMapType("terrain")
            </button>
            <span class="wiki-storybook-card" data-testid="map-type-expose-out">{{ currentType }}</span>
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('map-type-disabled')).toHaveClass('d1-mapControlMapType--disabled')
    await userEvent.click(canvas.getByTestId('map-type-set-terrain'))
    await expect(canvas.getByTestId('map-type-expose-out')).toHaveTextContent('terrain')
  }
}
// :story-items [!] System label / Системная метка
