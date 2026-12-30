import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1MapControlZoom from './D1MapControlZoom.vue'
import { MapControlZoomWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { MapControlZoomExpose } from '@dxtmisha/constructor/MapControlZoom'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/MapControlZoom',
  component: D1MapControlZoom,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: MapControlZoomWikiStorybook.getDescription()
      }
    }
  },
  argTypes: MapControlZoomWikiStorybook.getWiki(),
  args: MapControlZoomWikiStorybook.getValues()
} satisfies Meta<typeof D1MapControlZoom>

export default meta

type Story = StoryObj<typeof meta>

export const MapControlZoom: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapControlZoom },
    setup: () => ({ args }),
    template: `
      <D1MapControlZoom v-bind="args" :zoom="args.zoom ?? 12" />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-mapControlZoom')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'group')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const MapControlZoomDirectionAndLevel: Story = {
  name: 'Направление и индикатор масштаба',
  render: () => ({
    components: { D1MapControlZoom },
    setup() {
      const currentZoom = ref(12)
      const onZoomChange = (nextZoom: number) => {
        currentZoom.value = nextZoom
      }
      return { currentZoom, onZoomChange }
    },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">vertical + showLevel</div>
            <D1MapControlZoom
              :zoom="currentZoom"
              :min-zoom="2"
              :max-zoom="18"
              show-level
              direction="vertical"
              data-testid="zoom-vertical"
              @zoom-in="onZoomChange"
              @zoom-out="onZoomChange"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">horizontal + step=2</div>
            <D1MapControlZoom
              :zoom="currentZoom"
              :min-zoom="2"
              :max-zoom="18"
              :step="2"
              show-level
              direction="horizontal"
              data-testid="zoom-horizontal"
              @zoom-in="onZoomChange"
              @zoom-out="onZoomChange"
            />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const vertical = canvas.getByTestId('zoom-vertical')
    const horizontal = canvas.getByTestId('zoom-horizontal')
    await expect(horizontal).toHaveClass('d1-mapControlZoom--direction--horizontal')
    const buttons = vertical.querySelectorAll<HTMLButtonElement>('button')
    await step('Zoom in by 1 via vertical control', async () => {
      await userEvent.click(buttons[0])
    })
    await expect(vertical.querySelector('.d1-mapControlZoom__level')).toHaveTextContent('13')
    await step('Zoom out by 1 via vertical control', async () => {
      await userEvent.click(buttons[1])
    })
    await expect(vertical.querySelector('.d1-mapControlZoom__level')).toHaveTextContent('12')
  }
}
export const MapControlZoomTestLimitsAndSlots: Story = {
  name: 'Тест: Границы min/max, отключённое состояние, слоты и expose',
  render: () => ({
    components: { D1MapControlZoom },
    setup() {
      const zoomReference = ref<MapControlZoomExpose>()
      const emittedZoom = ref(10)
      const onZoomIn = (nextZoom: number) => {
        emittedZoom.value = nextZoom
      }
      const runExpose = () => {
        zoomReference.value?.zoomIn()
      }
      return { zoomReference, emittedZoom, onZoomIn, runExpose }
    },
    template: `
        
        <div class="wiki-storybook-group">
          <D1MapControlZoom :zoom="20" :min-zoom="0" :max-zoom="20" data-testid="zoom-at-max" />
          <D1MapControlZoom :zoom="0" :min-zoom="0" :max-zoom="20" data-testid="zoom-at-min" />
          <D1MapControlZoom :zoom="10" disabled data-testid="zoom-disabled" />
          <D1MapControlZoom ref="zoomReference" :zoom="10" show-level data-testid="zoom-slotted" @zoom-in="onZoomIn">
            <template #level="{ zoom }">
              <span data-testid="zoom-slot-level">Z{{ zoom }}</span>
            </template>
          </D1MapControlZoom>
          <button type="button" class="wiki-storybook-button" data-testid="zoom-run-expose" @click="runExpose">
            Call zoomIn()
          </button>
          <span class="wiki-storybook-card" data-testid="zoom-expose-value">{{ emittedZoom }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const maxButtons = canvas.getByTestId('zoom-at-max').querySelectorAll<HTMLButtonElement>('button')
    const minButtons = canvas.getByTestId('zoom-at-min').querySelectorAll<HTMLButtonElement>('button')
    await expect(maxButtons[0]).toBeDisabled()
    await expect(maxButtons[1]).not.toBeDisabled()
    await expect(minButtons[0]).not.toBeDisabled()
    await expect(minButtons[1]).toBeDisabled()
    await expect(canvas.getByTestId('zoom-disabled')).toHaveClass('d1-mapControlZoom--disabled')
    await expect(canvas.getByTestId('zoom-slot-level')).toHaveTextContent('Z10')
    await userEvent.click(canvas.getByTestId('zoom-run-expose'))
    await expect(canvas.getByTestId('zoom-expose-value')).toHaveTextContent('11')
  }
}
// :story-items [!] System label / Системная метка
