import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1MapControlScale from './D1MapControlScale.vue'
import { MapControlScaleWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { MapControlScaleExpose } from '@dxtmisha/constructor/MapControlScale'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/MapControlScale',
  component: D1MapControlScale,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: MapControlScaleWikiStorybook.getDescription()
      }
    }
  },
  argTypes: MapControlScaleWikiStorybook.getWiki(),
  args: MapControlScaleWikiStorybook.getValues()
} satisfies Meta<typeof D1MapControlScale>

export default meta

type Story = StoryObj<typeof meta>

export const MapControlScale: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapControlScale },
    setup: () => ({ args }),
    template: `
      <D1MapControlScale v-bind="args" :latitude="args.latitude ?? 16.0544" :zoom="args.zoom ?? 13" />
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-mapControlScale')
    await expect(component).toBeInTheDocument()
    await expect(component?.querySelector('.d1-mapControlScale__bar')).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const MapControlScaleUnits: Story = {
  name: 'Единицы измерения и реакция на масштаб',
  render: () => ({
    components: { D1MapControlScale },
    template: `
        
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">metric z=14</div>
            <D1MapControlScale unit="metric" :latitude="16.0544" :zoom="14" data-testid="scale-metric-14" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">metric z=8</div>
            <D1MapControlScale unit="metric" :latitude="55.7558" :zoom="8" data-testid="scale-metric-8" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto">
            <div class="wiki-storybook-item__label">imperial z=14</div>
            <D1MapControlScale unit="imperial" :latitude="40.7128" :zoom="14" data-testid="scale-imperial-14" />
          </div>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('scale-metric-14').querySelector('.d1-mapControlScale__label')?.textContent?.trim()).toBeTruthy()
    await expect(canvas.getByTestId('scale-metric-8').querySelector('.d1-mapControlScale__label')?.textContent?.trim()).toBeTruthy()
    await expect(canvas.getByTestId('scale-imperial-14').querySelector('.d1-mapControlScale__label')?.textContent?.trim()).toBeTruthy()
  }
}
export const MapControlScaleTestSlotAndExpose: Story = {
  name: 'Тест: Слот default, maxWidth и метод getScale()',
  render: () => ({
    components: { D1MapControlScale },
    setup() {
      const scaleReference = ref<MapControlScaleExpose>()
      const inspectedWidth = ref('')
      const readScale = () => {
        const metrics = scaleReference.value?.getScale()
        inspectedWidth.value = metrics ? String(metrics.widthPixels) + 'px' : ''
      }
      return { scaleReference, inspectedWidth, readScale }
    },
    template: `
        
        <div class="wiki-storybook-flex">
          <D1MapControlScale
            ref="scaleReference"
            unit="metric"
            :latitude="0"
            :zoom="12"
            :max-width="140"
            data-testid="scale-slotted"
          >
            <template #default="{ label, widthPixels }">
              <span data-testid="scale-slot-text">{{ label }} ({{ widthPixels }}px)</span>
            </template>
          </D1MapControlScale>
          <button type="button" class="wiki-storybook-button" data-testid="scale-read-button" @click="readScale">
            getScale()
          </button>
          <span class="wiki-storybook-card" data-testid="scale-width-out">{{ inspectedWidth }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('scale-slot-text').textContent).toContain('px')
    await userEvent.click(canvas.getByTestId('scale-read-button'))
    await expect(canvas.getByTestId('scale-width-out').textContent).toContain('px')
  }
}
// :story-items [!] System label / Системная метка
