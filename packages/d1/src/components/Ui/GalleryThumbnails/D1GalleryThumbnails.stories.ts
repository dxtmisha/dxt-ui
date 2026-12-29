import type { Meta, StoryObj } from '@storybook/vue3-vite'

import D1GalleryThumbnails from './D1GalleryThumbnails.vue'
import { GalleryThumbnailsWikiStorybook } from './wiki'

// :story-import [!] System label / Системная метка
import { ref } from 'vue'
import type { GalleryThumbnailsExpose, GalleryThumbnailsItem } from '@dxtmisha/constructor/GalleryThumbnails'
const image1 = 'https://picsum.photos/id/10/1600/1000'
const image2 = 'https://picsum.photos/id/11/1600/1000'
const phone1 = 'https://picsum.photos/id/29/900/1400'
import { expect, within, userEvent, waitFor, fireEvent } from 'storybook/test'
// :story-import [!] System label / Системная метка

const meta = {
  title: 'Ui/GalleryThumbnails',
  component: D1GalleryThumbnails,
  parameters: {
    design: 'd1',
    docs: {
      description: {
        component: GalleryThumbnailsWikiStorybook.getDescription()
      }
    }
  },
  argTypes: GalleryThumbnailsWikiStorybook.getWiki(),
  args: GalleryThumbnailsWikiStorybook.getValues()
} satisfies Meta<typeof D1GalleryThumbnails>

export default meta

type Story = StoryObj<typeof meta>

export const GalleryThumbnails: Story = {
  // :story-main [!] System label / Системная метка
  render: (args: any) => ({
    components: { D1GalleryThumbnails },
    setup: () => ({ args }),
    template: `
      <D1GalleryThumbnails v-bind="args" :list="[{ image: image1 }, { image: image2 }, { image: phone1 }]"/>
    `
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('.d1-galleryThumbnails__item').length).toBe(3)
    await expect(canvasElement.querySelector('[aria-current="true"]')).toHaveAttribute('data-index', '1')
  }
  // :story-main [!] System label / Системная метка
}

// :story-items [!] System label / Системная метка
export const GalleryThumbnailsVModel: Story = {
  name: 'Двусторонняя связь',
  render: () => ({
    components: { D1GalleryThumbnails },
    setup() {
      const list = [
              { image: image1, alt: 'First' },
              { image: image2, alt: 'Second' },
              { image: phone1, alt: 'Third' }
            ]
            const selected = ref(1)
            return { list, selected }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="selected = 3">Select 3</button>
          <div class="wiki-storybook-card">Selected: {{ selected }}</div>
          <D1GalleryThumbnails v-model:selected="selected" :list="list"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement, step }) => {
    const canvas = within(canvasElement)
    const current = () => canvasElement.querySelector('[aria-current="true"]')

    await step('The parent selects an image', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Select 3' }))
      await waitFor(() => expect(current()).toHaveAttribute('data-index', '3'))
    })
    await step('A thumbnail reports the choice back', async () => {
      await userEvent.click(canvas.getByRole('button', { name: 'Second' }))
      await waitFor(() => expect(canvas.getByText('Selected: 2')).toBeInTheDocument())
    })
  }
}
export const GalleryThumbnailsKeyboard: Story = {
  name: 'Навигация с клавиатуры',
  render: () => ({
    components: { D1GalleryThumbnails },
    setup() {
      const list = [
              { image: image1, alt: 'First' },
              { image: image2, alt: 'Second' },
              { image: phone1, alt: 'Third' }
            ]
            return { list }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1GalleryThumbnails data-testid="roving" :list="list"/>
          <D1GalleryThumbnails data-testid="tab-stops" :list="list" :control="false"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const roving = canvasElement.querySelector<HTMLElement>('[data-testid="roving"]')!
    const items = () => roving.querySelectorAll<HTMLElement>('.d1-galleryThumbnails__item')

    await expect(items()[1]).toHaveAttribute('tabindex', '-1')
    items()[0].focus()
    await fireEvent.keyDown(items()[0], { key: 'End' })
    await waitFor(() => expect(items()[2]).toHaveAttribute('aria-current', 'true'))
    await expect(items()[2]).toHaveAttribute('tabindex', '0')

    const separate = canvasElement.querySelectorAll('[data-testid="tab-stops"] .d1-galleryThumbnails__item[tabindex="0"]')
    await expect(separate.length).toBe(3)
  }
}
export const GalleryThumbnailsEventChange: Story = {
  name: 'Событие выбора',
  render: () => ({
    components: { D1GalleryThumbnails },
    setup() {
      const list = [
              { image: image1, alt: 'First' },
              { image: image2, alt: 'Second' },
              { image: phone1, alt: 'Third' }
            ]
            const message = ref('No event')
            const onChange = (selected: number, item?: GalleryThumbnailsItem) => {
              message.value = selected + ' ' + item?.alt
            }
            return { list, message, onChange }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <D1GalleryThumbnails :list="list" @change="onChange"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'Third' }))
    await waitFor(() => expect(canvas.getByText('3 Third')).toBeInTheDocument())
  }
}
export const GalleryThumbnailsExposeApi: Story = {
  name: 'Методы',
  render: () => ({
    components: { D1GalleryThumbnails },
    setup() {
      const list = [
              { image: image1, alt: 'First' },
              { image: image2, alt: 'Second' },
              { image: phone1, alt: 'Third' }
            ]
            const element = ref<GalleryThumbnailsExpose>()
            const state = ref('')
            return { list, element, state }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="element?.setSelected(2)">setSelected(2)</button>
            <button type="button" class="wiki-storybook-button" @click="state = 'Now ' + element?.getSelected()">getSelected()</button>
          </div>
          <div class="wiki-storybook-card">{{ state }}</div>
          <D1GalleryThumbnails ref="element" :list="list"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    await userEvent.click(canvas.getByRole('button', { name: 'setSelected(2)' }))
    await userEvent.click(canvas.getByRole('button', { name: 'getSelected()' }))
    await waitFor(() => expect(canvas.getByText('Now 2')).toBeInTheDocument())
  }
}
export const GalleryThumbnailsSlots: Story = {
  name: 'Слот item',
  render: () => ({
    components: { D1GalleryThumbnails },
    setup() {
      const list = [
              { image: image1, alt: 'First' },
              { image: image2, alt: 'Second' },
              { image: phone1, alt: 'Third' }
            ]
            return { list }
    },
    template: `
        
        <D1GalleryThumbnails :list="list">
          <template #item="{ index, selected }">
            <span>{{ index }}{{ selected ? ' *' : '' }}</span>
          </template>
        </D1GalleryThumbnails>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const items = canvasElement.querySelectorAll('.d1-galleryThumbnails__item')
    await expect(items[0]).toHaveTextContent('1 *')
    await userEvent.click(items[1])
    await waitFor(() => expect(items[1]).toHaveTextContent('2 *'))
  }
}
export const GalleryThumbnailsTestProps: Story = {
  name: 'Тест: Подписи, источник превью, атрибуты изображения и границы',
  render: () => ({
    components: { D1GalleryThumbnails },
    setup() {
      const plain = [{ image: image1 }, { image: image2 }]
            const small = [{ image: image1, thumbnail: phone1, alt: 'First', key: 'first' }]
            return { plain, small }
    },
    template: `
        
        <div class="wiki-storybook-flex-column">
          <D1GalleryThumbnails data-testid="named" aria-label="Photos" :list="plain" text-slide="Photo [index]" :selected="9"/>
          <D1GalleryThumbnails data-testid="text" text-thumbnails="Previews" :list="small" :image-attrs="{ 'data-testid': 'preview' }"/>
          <D1GalleryThumbnails data-testid="empty"/>
        </div>
      
    `
  }),
  play: async ({ canvasElement }) => {
    const named = canvasElement.querySelector('[data-testid="named"]')
    await expect(named).toHaveAttribute('aria-label', 'Photos')
    await expect(named).toHaveAttribute('role', 'group')
    await expect(named?.querySelector('[data-index="2"]')).toHaveAttribute('aria-label', 'Photo 2')
    await expect(named?.querySelector('[data-index="2"]')).toHaveAttribute('aria-current', 'true')
    await expect(canvasElement.querySelector('[data-testid="text"]')).toHaveAttribute('aria-label', 'Previews')
    await expect(canvasElement.querySelector('[data-testid="preview"]')).toBeInTheDocument()
    await expect(canvasElement.querySelectorAll('[data-testid="empty"] .d1-galleryThumbnails__item').length).toBe(0)
  }
}
// :story-items [!] System label / Системная метка
