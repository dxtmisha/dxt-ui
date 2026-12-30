import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1MapControls from './D1MapControls.vue'
import { MapControlsWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import { expect, within, userEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/MapControls',
  component: D1MapControls,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: MapControlsWikiStorybook.getDescription()
      }
    }
  },
  argTypes: MapControlsWikiStorybook.getWiki(),
  args: MapControlsWikiStorybook.getValues()
} satisfies Meta<typeof D1MapControls>

export default meta

type Story = StoryObj<typeof meta>

export const MapControls: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1MapControls },
    setup: () => ({ args }),
    template: `
      <div style="position: relative; width: 320px; height: 220px;">
      <D1MapControls v-bind="args" />
    </div>
    `
  }),
  play: async ({ canvasElement }) => {
    const component = canvasElement.querySelector('.d1-mapControls')
    await expect(component).toBeInTheDocument()
    await expect(component).toHaveAttribute('role', 'toolbar')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const MapControlsPositions: Story = {
  name: 'Позиции и направление',
  render: () => ({
    components: { D1MapControls },
    template: `
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen" style="position: relative; min-height: 200px;">
          <D1MapControls position="topStart" direction="horizontal" show-zoom data-testid="controls-top-start" />
          <D1MapControls position="topEnd" direction="vertical" show-zoom show-fullscreen data-testid="controls-top-end" />
          <D1MapControls position="bottomStart" direction="horizontal" :show-zoom="false" show-scale data-testid="controls-bottom-start" />
          <D1MapControls position="bottomEnd" direction="horizontal" :show-zoom="false" show-geolocation data-testid="controls-bottom-end" />
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByTestId('controls-top-start')).toHaveClass('d1-mapControls--position--topStart')
    await expect(canvas.getByTestId('controls-top-start')).toHaveClass('d1-mapControls--direction--horizontal')
    await expect(canvas.getByTestId('controls-top-end')).toHaveClass('d1-mapControls--position--topEnd')
    await expect(canvas.getByTestId('controls-bottom-start')).toHaveClass('d1-mapControls--position--bottomStart')
    await expect(canvas.getByTestId('controls-bottom-end')).toHaveClass('d1-mapControls--position--bottomEnd')
  }
}
export const MapControlsCustomSlot: Story = {
  name: 'Пользовательская композиция в слоте',
  render: () => ({
    components: { D1MapControls },
    template: `
        
        <div class="wiki-storybook-item wiki-storybook-item--widescreen" style="position: relative; min-height: 140px;">
          <D1MapControls position="topStart" direction="horizontal" data-testid="controls-custom-slot">
            <button type="button" class="wiki-storybook-button">Reset view</button>
            <button type="button" class="wiki-storybook-button">Traffic</button>
          </D1MapControls>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const toolbar = canvas.getByTestId('controls-custom-slot')
    await expect(toolbar.querySelectorAll('button').length).toBe(2)
  }
}
export const MapControlsTestFlagsAndStates: Story = {
  name: 'Тест: События действий и отключённое состояние',
  render: () => ({
    components: { D1MapControls },
    setup() {
      const fitCount = ref(0)
      const fullscreenState = ref(false)
      const onFit = () => {
        fitCount.value += 1
      }
      const onFullscreen = (value: boolean) => {
        fullscreenState.value = value
      }
      return { fitCount, fullscreenState, onFit, onFullscreen }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div style="position: relative; width: 320px; height: 180px;">
            <D1MapControls
              position="topStart"
              direction="horizontal"
              :show-zoom="false"
              show-fit-markers
              show-fullscreen
              data-testid="controls-actions"
              @fit-markers="onFit"
              @fullscreen-toggle="onFullscreen"
            />
            <D1MapControls
              position="bottomEnd"
              disabled
              show-zoom
              data-testid="controls-disabled"
            />
          </div>
          <span class="wiki-storybook-card" data-testid="controls-fit-count">{{ fitCount }}</span>
          <span class="wiki-storybook-card" data-testid="controls-fullscreen">{{ String(fullscreenState) }}</span>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const actionsToolbar = canvas.getByTestId('controls-actions')
    const buttons = actionsToolbar.querySelectorAll<HTMLButtonElement>('button')
    await expect(buttons.length).toBe(2)
    await step('Activate fit markers and fullscreen buttons', async () => {
      await userEvent.click(buttons[0])
      await userEvent.click(buttons[1])
    })
    await expect(canvas.getByTestId('controls-fit-count')).toHaveTextContent('1')
    await expect(canvas.getByTestId('controls-fullscreen')).toHaveTextContent('true')
    await expect(canvas.getByTestId('controls-disabled')).toHaveClass('d1-mapControls--disabled')
  }
}
// :story-items [!] System label / Системная метка
