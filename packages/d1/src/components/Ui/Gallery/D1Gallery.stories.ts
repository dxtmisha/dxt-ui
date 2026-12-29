import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1Gallery from './D1Gallery.vue'
import { GalleryWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { GalleryExpose, GalleryItem } from '@dxtmisha/constructor/Gallery'
import type { WindowEmitOptions } from '@dxtmisha/constructor/Window'
import { demoPdf } from '@dxtmisha/wiki/media'
const image1 = 'https://picsum.photos/id/10/1600/1000'
const image2 = 'https://picsum.photos/id/11/1600/1000'
const phone1 = 'https://picsum.photos/id/29/900/1400'
import { expect, within, userEvent, waitFor, fireEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/Gallery',
  component: D1Gallery,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: GalleryWikiStorybook.getDescription()
      }
    }
  },
  argTypes: GalleryWikiStorybook.getWiki(),
  args: GalleryWikiStorybook.getValues()
} satisfies Meta<typeof D1Gallery>

export default meta

type Story = StoryObj<typeof meta>

export const Gallery: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1Gallery },
    setup: () => ({ args }),
    template: `
      <D1Gallery v-bind="args" :list="[{ image: image1 }, { image: image2 }]">
      <template #control="{ binds, openAt }">
        <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
      </template>
    </D1Gallery>
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await expect(canvas.getByRole('button', { name: 'Open' })).toBeInTheDocument()
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const GalleryVModel: Story = {
  name: 'Двусторонняя связь',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            const open = ref(false)
            const selected = ref(1)
            return { list, open, selected }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="open = true; selected = 2">Open the second</button>
          <div class="wiki-storybook-card">open: {{ open }}, selected: {{ selected }}</div>
          <D1Gallery :list="list" v-model:open="open" v-model:selected="selected">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }
    const key = async (name: string) => fireEvent.keyDown(find('.d1-gallery__body')!, { key: name })

    await press('Open the second')
    await opened('2 / 3')
    await key('ArrowRight')
    await waitFor(() => expect(canvas.getByText('open: true, selected: 3')).toBeInTheDocument())

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
    await waitFor(() => expect(canvas.getByText('open: false, selected: 3')).toBeInTheDocument(), { timeout: 3000 })
  }
}
export const GalleryLoop: Story = {
  name: 'Зацикливание',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list" loop>
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(3)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }
    const key = async (name: string) => fireEvent.keyDown(find('.d1-gallery__body')!, { key: name })

    await press('Open')
    await opened('3 / 3')
    await key('ArrowRight')
    await waitFor(() => expect(counter()).toHaveTextContent('1 / 3'))
    await key('ArrowLeft')
    await waitFor(() => expect(counter()).toHaveTextContent('3 / 3'))

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}
export const GalleryMinimal: Story = {
  name: 'Только изображение',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list" :show-arrows="false" :show-counter="false" :show-thumbnails="false" :show-zoom-controls="false">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))

    await press('Open')
    await waitFor(() => expect(find('[data-gallery-close]')).toBeInTheDocument())
    await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    await expect(counter()).toHaveTextContent('')
    await expect(find('.d1-gallery__zoomIn')).toBeNull()
    await expect(find('.d1-gallery__galleryThumbnails')).toBeNull()
    await expect(gallery()?.querySelector('[aria-label="Next"]')).toBeNull()

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}
export const GalleryInterface: Story = {
  name: 'Скрытие интерфейса',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First' },
              { image: image2, alt: 'Second' }
            ]
            return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list" :hide-delay="1500" show-download>
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)

    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await waitFor(() => expect(find('.d1-gallery__download')).toHaveAttribute('download'))
    await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    await userEvent.click(find('.d1-gallery__hide')!)
    await waitFor(() => expect(find('.d1-gallery__body')).toHaveAttribute('data-gallery-hidden'))
    await fireEvent.pointerDown(find('.d1-gallery__body')!)
    await waitFor(() => expect(find('.d1-gallery__body')).not.toHaveAttribute('data-gallery-hidden'))

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}
export const GalleryDownload: Story = {
  name: 'Кнопка скачивания',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'With download', download: image1 },
              { image: image2, alt: 'Without download' }
            ]
            return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }
    const key = async (name: string) => fireEvent.keyDown(find('.d1-gallery__body')!, { key: name })

    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await opened('1 / 2')
    await expect(find('.d1-gallery__download')).toHaveAttribute('href', 'https://picsum.photos/id/10/1600/1000')
    await expect(find('.d1-gallery__download')).toHaveAttribute('download')
    await key('ArrowRight')
    await waitFor(() => expect(find('.d1-gallery__download')).toBeNull())

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}
export const GalleryFiles: Story = {
  name: 'PDF и другие файлы',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: demoPdf, alt: 'Document' },
              { image: image1, alt: 'Photo' }
            ]
            return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }
    const key = async (name: string) => fireEvent.keyDown(find('.d1-gallery__body')!, { key: name })

    await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
    await opened('1 / 2')
    await waitFor(() => expect(find('.d1-gallery__file')).toBeInTheDocument())
    await expect(find('.d1-gallery__file')).toHaveAttribute('aria-label', 'Document')
    await expect(find('.d1-gallery__download')).toHaveAttribute('href', demoPdf)
    await expect(find('.d1-gallery__zoomIn')).toHaveAttribute('aria-disabled', 'true')
    await key('ArrowRight')
    await waitFor(() => expect(find('.d1-gallery__download')).toBeNull())

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}
export const GalleryEventChange: Story = {
  name: 'Событие смены изображения',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            const message = ref('No event')
            const onChange = (selected: number, item?: GalleryItem) => {
              message.value = selected + ' ' + item?.alt
            }
            return { list, message, onChange }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1Gallery :list="list" @change="onChange">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }
    const key = async (name: string) => fireEvent.keyDown(find('.d1-gallery__body')!, { key: name })

    await press('Open')
    await opened('1 / 3')
    await key('ArrowRight')
    await waitFor(() => expect(canvas.getByText('2 Second')).toBeInTheDocument())

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}
export const GalleryEventWindow: Story = {
  name: 'Событие окна',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            const message = ref('No event')
            const onWindow = (options: WindowEmitOptions) => {
              message.value = 'open: ' + options.open
            }
            return { list, message, onWindow }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1Gallery :list="list" @window="onWindow">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }

    await press('Open')
    await opened('1 / 3')
    await waitFor(() => expect(canvas.getByText('open: true')).toBeInTheDocument())

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
    await waitFor(() => expect(canvas.getByText('open: false')).toBeInTheDocument(), { timeout: 3000 })
  }
}
export const GalleryEventZoom: Story = {
  name: 'Событие масштаба',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            const message = ref('No event')
            const onZoom = (zoom: number) => {
              message.value = 'Zoom: ' + zoom
            }
            return { list, message, onZoom }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1Gallery :list="list" @zoom="onZoom">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }

    await press('Open')
    await opened('1 / 3')
    await userEvent.click(find('.d1-gallery__zoomIn')!)
    await waitFor(() => expect(canvas.getByText('Zoom: 1.5')).toBeInTheDocument())

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}
export const GalleryExposeApi: Story = {
  name: 'Методы',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            const element = ref<GalleryExpose>()
            const state = ref('')
            const onZoom = () => undefined
            return { list, element, state, onZoom }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="element?.toOpen(2)">toOpen(2)</button>
            <button type="button" class="wiki-storybook-button" @click="element?.next()">next()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.previous()">previous()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.setSelected(3)">setSelected(3)</button>
            <button type="button" class="wiki-storybook-button" @click="element?.zoomIn()">zoomIn()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.zoomOut()">zoomOut()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.resetZoom()">resetZoom()</button>
            <button type="button" class="wiki-storybook-button" @click="element?.toClose()">toClose()</button>
            <button type="button" class="wiki-storybook-button" @click="state = element?.getOpen() + ' ' + element?.getSelected()">getOpen()</button>
          </div>
          <div class="wiki-storybook-card">{{ state }}</div>
          <D1Gallery ref="element" :list="list" @zoom="onZoom"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }

    const click = async (name: string) => fireEvent.click(canvas.getByText(name, { selector: 'button' }))

    await click('toOpen(2)')
    await opened('2 / 3')
    await click('next()')
    await waitFor(() => expect(counter()).toHaveTextContent('3 / 3'))
    await click('previous()')
    await waitFor(() => expect(counter()).toHaveTextContent('2 / 3'))
    await click('setSelected(3)')
    await waitFor(() => expect(counter()).toHaveTextContent('3 / 3'))
    await click('zoomIn()')
    await waitFor(() => expect(find('.d1-gallery__zoomOut')).not.toHaveAttribute('aria-disabled', 'true'))
    await click('zoomOut()')
    await waitFor(() => expect(find('.d1-gallery__zoomOut')).toHaveAttribute('aria-disabled', 'true'))
    await click('zoomIn()')
    await click('resetZoom()')
    await waitFor(() => expect(find('.d1-gallery__zoomReset')).toHaveAttribute('aria-disabled', 'true'))
    await click('toClose()')
    await waitFor(() => expect(gallery()).toBeNull())
    await fireEvent.click(canvas.getByText('getOpen()', { selector: 'button' }))
    await waitFor(() => expect(canvas.getByText('false 3')).toBeInTheDocument())
  }
}
export const GallerySlots: Story = {
  name: 'Слоты',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(2)">Start from the second</button>
            </template>
            <template #caption="{ item, index }">
              <strong>{{ index }}. {{ item.alt }}</strong>
            </template>
          </D1Gallery>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }

    await press('Start from the second')
    await opened('2 / 3')
    await expect(find('.d1-gallery__caption')).toHaveTextContent('2. Second')

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}
export const GalleryTestProps: Story = {
  name: 'Тест: Тексты, иконки, атрибуты и ограничения',
  render: () => ({
    components: { D1Gallery },
    setup() {
      const list = [
              { image: image1, alt: 'First', caption: 'First caption' },
              { image: image2, alt: 'Second', caption: 'Second caption' },
              { image: phone1, alt: 'Third' }
            ]
            return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1Gallery :list="list"
            aria-label="Holiday"
            text-gallery-counter="[index] of [count]"
            text-zoom-in="Closer"
            text-zoom-out="Farther"
            text-zoom-reset="Fit"
            icon-close="close"
            icon-zoom-in="add"
            icon-zoom-out="remove"
            icon-zoom-reset="close"
            :max-zoom="2"
            :zoom-step="1"
            :button-close-attrs="{ 'data-testid': 'close' }"
            :button-zoom-in-attrs="{ 'data-testid': 'in' }"
            :button-zoom-out-attrs="{ 'data-testid': 'out' }"
            :button-zoom-reset-attrs="{ 'data-testid': 'fit' }"
            :carousel-attrs="{ 'data-testid': 'track' }"
            :gallery-thumbnails-attrs="{ 'data-testid': 'strip' }"
            :image-zoom-attrs="{ 'data-testid': 'picture' }"
            :window-attrs="{ 'data-testid': 'layer' }">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </D1Gallery>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const gallery = () => document.querySelector<HTMLElement>('.d1-gallery[data-status="open"], .d1-gallery[data-status="flash"]')
    const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
    const counter = () => find('.d1-gallery__counter')
    const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
    const opened = async (value: string) => {
      await waitFor(() => expect(counter()).toHaveTextContent(value))
      await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
    }

    await press('Open')
    await opened('1 of 3')
    await expect(document.querySelector('[data-testid="layer"]')).toBeInTheDocument()
    await expect(find('[data-testid="close"]')).toBeInTheDocument()
    await expect(find('[data-testid="track"]')).toBeInTheDocument()
    await expect(find('[data-testid="strip"]')).toBeInTheDocument()
    await expect(find('[data-testid="picture"]')).toBeInTheDocument()
    await expect(find('[data-testid="out"]')).toHaveAttribute('aria-label', 'Farther')
    await expect(find('[data-testid="fit"]')).toHaveAttribute('aria-label', 'Fit')
    await expect(find('[data-testid="in"]')).toHaveAttribute('aria-label', 'Closer')
    await userEvent.click(find('[data-testid="in"]')!)
    await waitFor(() => expect(find('[data-testid="in"]')).toHaveAttribute('aria-disabled', 'true'))

    // The window ignores a click that follows another one too quickly
    await new Promise(resolve => setTimeout(resolve, 200))
    await userEvent.click(find('[data-gallery-close]')!)
    await waitFor(() => expect(gallery()).toBeNull())
  }
}
// :story-items [!] System label / Системная метка
