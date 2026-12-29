import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1ImageZoom from './D1ImageZoom.vue'
import { ImageZoomWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { ImageZoomDetail, ImageZoomExpose } from '@dxtmisha/constructor/ImageZoom'
const image1 = 'https://picsum.photos/id/10/1600/1000'
import { expect, within, userEvent, waitFor, fireEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/ImageZoom',
  component: D1ImageZoom,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: ImageZoomWikiStorybook.getDescription()
      }
    }
  },
  argTypes: ImageZoomWikiStorybook.getWiki(),
  args: ImageZoomWikiStorybook.getValues()
} satisfies Meta<typeof D1ImageZoom>

export default meta

type Story = StoryObj<typeof meta>

export const ImageZoom: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1ImageZoom },
    setup: () => ({ args }),
    template: `
      <D1ImageZoom v-bind="args" :image="image1" alt="Example" style="width: 320px; height: 240px;"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-imageZoom')).toBeInTheDocument()
    await expect(canvasElement.querySelector('.d1-imageZoom__viewport')).toHaveAttribute('tabindex', '0')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const ImageZoomVModel: Story = {
  name: 'Двусторонняя связь',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      const zoom = ref(1)
            return { image1, zoom }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="zoom = 3">Set 3</button>
          <div class="wiki-storybook-card">Zoom: {{ zoom }}</div>
          <D1ImageZoom v-model:zoom="zoom" :image="image1" alt="Example" style="width: 320px; height: 240px;"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const viewport = canvasElement.querySelector<HTMLElement>('.d1-imageZoom')

    await step('The parent sets the scale', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Set 3' }))
      await waitFor(() => expect(viewport?.style.getPropertyValue('--d1-imageZoom-sys-scale')).toBe('3'))
    })
    await step('A button reports the scale back', async () => {
      await userEvent.click(canvasElement.querySelector<HTMLElement>('.d1-imageZoom__zoomOut')!)
      await waitFor(() => expect(canvas.getByText('Zoom: 2.5')).toBeInTheDocument())
    })
  }
}
export const ImageZoomLimits: Story = {
  name: 'Ограничения и шаг',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      return { image1 }
    },
    template: `
        
        <D1ImageZoom :image="image1" alt="Example" :max-zoom="3" :zoom-step="2" :double-click-zoom="3" style="width: 320px; height: 240px;"/>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector<HTMLElement>('.d1-imageZoom')
    const zoomIn = canvasElement.querySelector<HTMLElement>('.d1-imageZoom__zoomIn')!

    await userEvent.click(zoomIn)
    await waitFor(() => expect(element?.style.getPropertyValue('--d1-imageZoom-sys-scale')).toBe('3'))
    await expect(zoomIn).toHaveAttribute('aria-disabled', 'true')
  }
}
export const ImageZoomGestures: Story = {
  name: 'Только жесты',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      return { image1 }
    },
    template: `
        
        <D1ImageZoom :image="image1" alt="Example" :show-controls="false" :wheel="false" style="width: 320px; height: 240px;"/>
      
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.d1-imageZoom__controls')).toBeNull()
    const viewport = canvasElement.querySelector<HTMLElement>('.d1-imageZoom__viewport')!
    await fireEvent.wheel(viewport, { deltaY: -100 })
    await expect(canvasElement.querySelector('.d1-imageZoom--zoomed')).toBeNull()
    await fireEvent.keyDown(viewport, { key: '+' })
    await waitFor(() => expect(canvasElement.querySelector('.d1-imageZoom--zoomed')).toBeInTheDocument())
  }
}
export const ImageZoomDisabled: Story = {
  name: 'Отключение',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      return { image1 }
    },
    template: `
        
        <D1ImageZoom :image="image1" alt="Example" disabled style="width: 320px; height: 240px;"/>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector<HTMLElement>('.d1-imageZoom__viewport')!
    await expect(viewport).toHaveAttribute('tabindex', '-1')
    await expect(canvasElement.querySelector('.d1-imageZoom__zoomIn')).toBeDisabled()
    await fireEvent.keyDown(viewport, { key: '+' })
    await expect(canvasElement.querySelector('.d1-imageZoom--zoomed')).toBeNull()
  }
}
export const ImageZoomEventZoom: Story = {
  name: 'Событие масштаба',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      const message = ref('No event')
            const onZoom = (detail: ImageZoomDetail) => {
              message.value = detail.zoom + ' of ' + detail.maxZoom
            }
            return { image1, message, onZoom }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1ImageZoom :image="image1" alt="Example" @zoom="onZoom" style="width: 320px; height: 240px;"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvasElement.querySelector<HTMLElement>('.d1-imageZoom__zoomIn')!)
    await waitFor(() => expect(canvas.getByText('1.5 of 4')).toBeInTheDocument())
  }
}
export const ImageZoomExposeApi: Story = {
  name: 'Методы',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      const element = ref<ImageZoomExpose>()
            const state = ref('')
            return { image1, element, state }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="element?.setZoom(2)">setZoom(2)</button>
            <button type="button" class="wiki-storybook-button" @click="element?.zoomIn()">zoomIn()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.zoomOut()">zoomOut()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.reset()">reset()</button>
            <button type="button" class="wiki-storybook-button" @click="state = element?.getZoom() + ' ' + element?.isZoomed()">getZoom()</button>
          </div>
          <div class="wiki-storybook-card">{{ state }}</div>
          <D1ImageZoom ref="element" :image="image1" alt="Example" style="width: 320px; height: 240px;"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const read = async (value: string) => {
      await press('getZoom()')
      await waitFor(() => expect(canvas.getByText(value)).toBeInTheDocument())
    }

    await press('setZoom(2)')
    await read('2 true')
    await press('zoomIn()')
    await read('2.5 true')
    await press('zoomOut()')
    await read('2 true')
    await press('reset()')
    await read('1 false')
  }
}
export const ImageZoomSlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1ImageZoom },
    template: `
        
        <D1ImageZoom style="width: 320px; height: 240px;">
          <template #default="{ zoom }">
            <span>Custom content, scale {{ zoom }}</span>
          </template>
          <template #controls="{ zoomIn, reset }">
            <button type="button" class="wiki-storybook-button" @click="zoomIn">Closer</button>
            <button type="button" class="wiki-storybook-button" @click="reset">Fit</button>
          </template>
        </D1ImageZoom>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Closer' }))
    await waitFor(() => expect(canvas.getByText('Custom content, scale 1.5')).toBeInTheDocument())
    await userEvent.click(canvas.getByRole('button', { name: 'Fit' }))
    await waitFor(() => expect(canvas.getByText('Custom content, scale 1')).toBeInTheDocument())
  }
}
export const ImageZoomTestProps: Story = {
  name: 'Тест: Начальный масштаб, минимум, тексты, иконки и атрибуты',
  render: () => ({
    components: { D1ImageZoom },
    setup() {
      return { image1 }
    },
    template: `
        
        <div class="wiki-storybook-group">
          <D1ImageZoom
            data-testid="texts"
            :image="image1"
            :min-zoom="1"
            :zoom="2"
            text-zoom-area="Area"
            text-zoom-in="Closer"
            text-zoom-out="Farther"
            text-zoom-reset="Fit"
            icon-zoom-in="add"
            icon-zoom-out="remove"
            icon-zoom-reset="close"
            :button-zoom-in-attrs="{ 'data-testid': 'in' }"
            :button-zoom-out-attrs="{ 'data-testid': 'out' }"
            :button-zoom-reset-attrs="{ 'data-testid': 'fit' }"
            :image-attrs="{ 'data-testid': 'picture' }"
            style="width: 320px; height: 240px;"
          />
          <D1ImageZoom data-testid="named" :image="image1" aria-label="Plan of the house" style="width: 320px; height: 240px;"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const element = canvasElement.querySelector<HTMLElement>('[data-testid="texts"]')
    await expect(element?.style.getPropertyValue('--d1-imageZoom-sys-scale')).toBe('2')
    await expect(element?.querySelector('[data-testid="in"]')).toHaveAttribute('aria-label', 'Closer')
    await expect(element?.querySelector('[data-testid="out"]')).toHaveAttribute('aria-label', 'Farther')
    await expect(element?.querySelector('[data-testid="fit"]')).toHaveAttribute('aria-label', 'Fit')
    await expect(element?.querySelector('[data-testid="picture"]')).toBeInTheDocument()
    await expect(element?.querySelector('.d1-imageZoom__viewport')).toHaveAttribute('aria-label', 'Area')
    await expect(canvasElement.querySelector('[data-testid="named"] .d1-imageZoom__viewport')).toHaveAttribute('aria-label', 'Plan of the house')
  }
}
// :story-items [!] System label / Системная метка
