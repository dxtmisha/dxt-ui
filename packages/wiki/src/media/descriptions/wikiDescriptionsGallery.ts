import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Gallery component properties
 *
 * Описания свойств компонента Gallery
 */
export const wikiDescriptionsGallery: StorybookComponentsDescriptionItem = {
  name: 'Gallery',
  description: {
    en: 'A full-screen viewer of images with swipe, zoom and thumbnails',
    ru: 'Полноэкранный просмотрщик изображений со свайпом, масштабом и миниатюрами'
  },
  possibilities: {
    en: [
      'full-screen view',
      'swipe, arrows, thumbnails and keyboard',
      'zoom of every image',
      'v-model:open and v-model:selected',
      'captions and counter',
      'download of the file set in `download` of an image',
      'PDF and other files shown as icons with a download button',
      'interface that hides after a time without actions or by its button'
    ],
    ru: [
      'полноэкранный просмотр',
      'свайп, стрелки, миниатюры и клавиатура',
      'масштабирование каждого изображения',
      'v-model:open и v-model:selected',
      'подписи и счётчик',
      'скачивание файла, заданного в `download` изображения',
      'PDF и другие файлы в виде значков с кнопкой скачивания',
      'интерфейс скрывается после времени без действий или по кнопке'
    ]
  },
  render: `
    <DesignComponent v-bind="args" :list="[{ image: image1 }, { image: image2 }]">
      <template #control="{ binds, openAt }">
        <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
      </template>
    </DesignComponent>
  `,
  play: `
const canvas = within(canvasElement)
await expect(canvas.getByRole('button', { name: 'Open' })).toBeInTheDocument()
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { GalleryExpose, GalleryItem } from \'@dxtmisha/constructor/Gallery\'',
    'import type { WindowEmitOptions } from \'@dxtmisha/constructor/Window\'',
    'import { demoPdf } from \'@dxtmisha/wiki/media\'',
    'const image1 = \'https://picsum.photos/id/10/1600/1000\'',
    'const image2 = \'https://picsum.photos/id/11/1600/1000\'',
    'const phone1 = \'https://picsum.photos/id/29/900/1400\''
  ],
  stories: [
    {
      id: 'GalleryVModel',
      name: {
        en: 'Two-way binding',
        ru: 'Двусторонняя связь'
      },
      propsName: ['open', 'modelOpen', 'selected', 'modelSelected'],
      setup: `
const list = [
        { image: image1, alt: 'First', caption: 'First caption' },
        { image: image2, alt: 'Second', caption: 'Second caption' },
        { image: phone1, alt: 'Third' }
      ]
      const open = ref(false)
      const selected = ref(1)
      return { list, open, selected }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="open = true; selected = 2">Open the second</button>
          <div class="wiki-storybook-card">open: {{ open }}, selected: {{ selected }}</div>
          <DesignComponent :list="list" v-model:open="open" v-model:selected="selected">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const gallery = () => document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
const counter = () => find('.design-component__counter')
const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
const opened = async (value: string) => {
  await waitFor(() => expect(counter()).toHaveTextContent(value))
  await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
}
const key = async (name: string) => fireEvent.keyDown(find('.design-component__body')!, { key: name })

await press('Open the second')
await opened('2 / 3')
await key('ArrowRight')
await waitFor(() => expect(canvas.getByText('open: true, selected: 3')).toBeInTheDocument())

// The window ignores a click that follows another one too quickly
await new Promise(resolve => setTimeout(resolve, 200))
await userEvent.click(find('[data-gallery-close]')!)
await waitFor(() => expect(gallery()).toBeNull())
await waitFor(() => expect(canvas.getByText('open: false, selected: 3')).toBeInTheDocument(), { timeout: 3000 })
      `
    },
    {
      id: 'GalleryLoop',
      name: {
        en: 'Loop',
        ru: 'Зацикливание'
      },
      propsName: ['loop'],
      setup: `
const list = [
        { image: image1, alt: 'First', caption: 'First caption' },
        { image: image2, alt: 'Second', caption: 'Second caption' },
        { image: phone1, alt: 'Third' }
      ]
      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" loop>
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(3)">Open</button>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const gallery = () => document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
const counter = () => find('.design-component__counter')
const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
const opened = async (value: string) => {
  await waitFor(() => expect(counter()).toHaveTextContent(value))
  await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
}
const key = async (name: string) => fireEvent.keyDown(find('.design-component__body')!, { key: name })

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
      `
    },
    {
      id: 'GalleryMinimal',
      name: {
        en: 'Only the image',
        ru: 'Только изображение'
      },
      propsName: ['showArrows', 'showCounter', 'showThumbnails', 'showZoomControls'],
      setup: `
const list = [
        { image: image1, alt: 'First', caption: 'First caption' },
        { image: image2, alt: 'Second', caption: 'Second caption' },
        { image: phone1, alt: 'Third' }
      ]
      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" :show-arrows="false" :show-counter="false" :show-thumbnails="false" :show-zoom-controls="false">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const gallery = () => document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
const counter = () => find('.design-component__counter')
const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))

await press('Open')
await waitFor(() => expect(find('[data-gallery-close]')).toBeInTheDocument())
await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
await expect(counter()).toHaveTextContent('')
await expect(find('.design-component__zoomIn')).toBeNull()
await expect(find('.design-component__galleryThumbnails')).toBeNull()
await expect(gallery()?.querySelector('[aria-label="Next"]')).toBeNull()

// The window ignores a click that follows another one too quickly
await new Promise(resolve => setTimeout(resolve, 200))
await userEvent.click(find('[data-gallery-close]')!)
await waitFor(() => expect(gallery()).toBeNull())
      `
    },
    {
      id: 'GalleryInterface',
      name: {
        en: 'Hiding the interface',
        ru: 'Скрытие интерфейса'
      },
      propsName: ['hideDelay', 'showHideButton', 'showDownload'],
      setup: `
const list = [
        { image: image1, alt: 'First' },
        { image: image2, alt: 'Second' }
      ]
      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list" :hide-delay="1500" show-download>
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const gallery = () => document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)

await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
await waitFor(() => expect(find('.design-component__download')).toHaveAttribute('download'))
await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
await userEvent.click(find('.design-component__hide')!)
await waitFor(() => expect(find('.design-component__body')).toHaveAttribute('data-gallery-hidden'))
await fireEvent.pointerDown(find('.design-component__body')!)
await waitFor(() => expect(find('.design-component__body')).not.toHaveAttribute('data-gallery-hidden'))

// The window ignores a click that follows another one too quickly
await new Promise(resolve => setTimeout(resolve, 200))
await userEvent.click(find('[data-gallery-close]')!)
await waitFor(() => expect(gallery()).toBeNull())
      `
    },
    {
      id: 'GalleryDownload',
      name: {
        en: 'Download button',
        ru: 'Кнопка скачивания'
      },
      propsName: ['list'],
      setup: `
const list = [
        { image: image1, alt: 'With download', download: image1 },
        { image: image2, alt: 'Without download' }
      ]
      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const gallery = () => document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
const counter = () => find('.design-component__counter')
const opened = async (value: string) => {
  await waitFor(() => expect(counter()).toHaveTextContent(value))
  await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
}
const key = async (name: string) => fireEvent.keyDown(find('.design-component__body')!, { key: name })

await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
await opened('1 / 2')
await expect(find('.design-component__download')).toHaveAttribute('href', 'https://picsum.photos/id/10/1600/1000')
await expect(find('.design-component__download')).toHaveAttribute('download')
await key('ArrowRight')
await waitFor(() => expect(find('.design-component__download')).toBeNull())

// The window ignores a click that follows another one too quickly
await new Promise(resolve => setTimeout(resolve, 200))
await userEvent.click(find('[data-gallery-close]')!)
await waitFor(() => expect(gallery()).toBeNull())
      `
    },
    {
      id: 'GalleryFiles',
      name: {
        en: 'PDF and other files',
        ru: 'PDF и другие файлы'
      },
      propsName: ['list'],
      setup: `
const list = [
        { image: demoPdf, alt: 'Document' },
        { image: image1, alt: 'Photo' }
      ]
      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const gallery = () => document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
const counter = () => find('.design-component__counter')
const opened = async (value: string) => {
  await waitFor(() => expect(counter()).toHaveTextContent(value))
  await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
}
const key = async (name: string) => fireEvent.keyDown(find('.design-component__body')!, { key: name })

await userEvent.click(canvas.getByRole('button', { name: 'Open' }))
await opened('1 / 2')
await waitFor(() => expect(find('.design-component__file')).toBeInTheDocument())
await expect(find('.design-component__file')).toHaveAttribute('aria-label', 'Document')
await expect(find('.design-component__download')).toHaveAttribute('href', demoPdf)
await expect(find('.design-component__zoomIn')).toHaveAttribute('aria-disabled', 'true')
await key('ArrowRight')
await waitFor(() => expect(find('.design-component__download')).toBeNull())

// The window ignores a click that follows another one too quickly
await new Promise(resolve => setTimeout(resolve, 200))
await userEvent.click(find('[data-gallery-close]')!)
await waitFor(() => expect(gallery()).toBeNull())
      `
    },
    {
      id: 'GalleryEventChange',
      name: {
        en: 'Change event',
        ru: 'Событие смены изображения'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <DesignComponent :list="list" @change="onChange">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const gallery = () => document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
const counter = () => find('.design-component__counter')
const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
const opened = async (value: string) => {
  await waitFor(() => expect(counter()).toHaveTextContent(value))
  await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
}
const key = async (name: string) => fireEvent.keyDown(find('.design-component__body')!, { key: name })

await press('Open')
await opened('1 / 3')
await key('ArrowRight')
await waitFor(() => expect(canvas.getByText('2 Second')).toBeInTheDocument())

// The window ignores a click that follows another one too quickly
await new Promise(resolve => setTimeout(resolve, 200))
await userEvent.click(find('[data-gallery-close]')!)
await waitFor(() => expect(gallery()).toBeNull())
      `
    },
    {
      id: 'GalleryEventWindow',
      name: {
        en: 'Window event',
        ru: 'Событие окна'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <DesignComponent :list="list" @window="onWindow">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const gallery = () => document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
const counter = () => find('.design-component__counter')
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
      `
    },
    {
      id: 'GalleryEventZoom',
      name: {
        en: 'Zoom event',
        ru: 'Событие масштаба'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <DesignComponent :list="list" @zoom="onZoom">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(1)">Open</button>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const gallery = () => document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
const counter = () => find('.design-component__counter')
const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
const opened = async (value: string) => {
  await waitFor(() => expect(counter()).toHaveTextContent(value))
  await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
}

await press('Open')
await opened('1 / 3')
await userEvent.click(find('.design-component__zoomIn')!)
await waitFor(() => expect(canvas.getByText('Zoom: 1.5')).toBeInTheDocument())

// The window ignores a click that follows another one too quickly
await new Promise(resolve => setTimeout(resolve, 200))
await userEvent.click(find('[data-gallery-close]')!)
await waitFor(() => expect(gallery()).toBeNull())
      `
    },
    {
      id: 'GalleryExposeApi',
      name: {
        en: 'Methods',
        ru: 'Методы'
      },
      propsName: ['selected'],
      setup: `
const list = [
        { image: image1, alt: 'First', caption: 'First caption' },
        { image: image2, alt: 'Second', caption: 'Second caption' },
        { image: phone1, alt: 'Third' }
      ]
      const element = ref<GalleryExpose>()
      const state = ref('')
      const onZoom = () => undefined
      return { list, element, state, onZoom }
      `,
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
          <DesignComponent ref="element" :list="list" @zoom="onZoom"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const gallery = () => document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
const counter = () => find('.design-component__counter')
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
await waitFor(() => expect(find('.design-component__zoomOut')).not.toHaveAttribute('aria-disabled', 'true'))
await click('zoomOut()')
await waitFor(() => expect(find('.design-component__zoomOut')).toHaveAttribute('aria-disabled', 'true'))
await click('zoomIn()')
await click('resetZoom()')
await waitFor(() => expect(find('.design-component__zoomReset')).toHaveAttribute('aria-disabled', 'true'))
await click('toClose()')
await waitFor(() => expect(gallery()).toBeNull())
await fireEvent.click(canvas.getByText('getOpen()', { selector: 'button' }))
await waitFor(() => expect(canvas.getByText('false 3')).toBeInTheDocument())
      `
    },
    {
      id: 'GallerySlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      propsName: ['list'],
      setup: `
const list = [
        { image: image1, alt: 'First', caption: 'First caption' },
        { image: image2, alt: 'Second', caption: 'Second caption' },
        { image: phone1, alt: 'Third' }
      ]
      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list">
            <template #control="{ binds, openAt }">
              <button type="button" class="wiki-storybook-button" v-bind="binds" @click="openAt(2)">Start from the second</button>
            </template>
            <template #caption="{ item, index }">
              <strong>{{ index }}. {{ item.alt }}</strong>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const gallery = () => document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
const counter = () => find('.design-component__counter')
const press = async (name: string) => userEvent.click(canvas.getByRole('button', { name }))
const opened = async (value: string) => {
  await waitFor(() => expect(counter()).toHaveTextContent(value))
  await new Promise(resolve => requestAnimationFrame(() => resolve(undefined)))
}

await press('Start from the second')
await opened('2 / 3')
await expect(find('.design-component__caption')).toHaveTextContent('2. Second')

// The window ignores a click that follows another one too quickly
await new Promise(resolve => setTimeout(resolve, 200))
await userEvent.click(find('[data-gallery-close]')!)
await waitFor(() => expect(gallery()).toBeNull())
      `
    },
    {
      id: 'GalleryTestProps',
      name: {
        en: 'Test: Texts, icons, attributes and limits',
        ru: 'Тест: Тексты, иконки, атрибуты и ограничения'
      },
      propsName: ['maxZoom', 'zoomStep', 'ariaLabel', 'textGalleryCounter', 'textZoomIn', 'textZoomOut', 'textZoomReset', 'iconClose', 'iconZoomIn', 'iconZoomOut', 'iconZoomReset', 'buttonCloseAttrs', 'buttonZoomInAttrs', 'buttonZoomOutAttrs', 'buttonZoomResetAttrs', 'carouselAttrs', 'galleryThumbnailsAttrs', 'imageZoomAttrs', 'windowAttrs'],
      setup: `
const list = [
        { image: image1, alt: 'First', caption: 'First caption' },
        { image: image2, alt: 'Second', caption: 'Second caption' },
        { image: phone1, alt: 'Third' }
      ]
      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent :list="list"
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
          </DesignComponent>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const gallery = () => document.querySelector<HTMLElement>('.design-component[data-status="open"], .design-component[data-status="flash"]')
const find = (selector: string) => gallery()?.querySelector<HTMLElement>(selector)
const counter = () => find('.design-component__counter')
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
      `
    }
  ],
  documentation: {
    body: `
<Story of={Component.Gallery}/>
<Controls />

<StorybookDescriptions componentName={'Gallery'} type={'gallery'}/>

<StorybookDescriptions componentName={'Gallery'} type={'vModelSelected'}/>
<Canvas of={Component.GalleryVModel}/>

<StorybookDescriptions componentName={'Gallery'} type={'loop'}/>
<Canvas of={Component.GalleryLoop}/>

<StorybookDescriptions componentName={'Gallery'} type={'minimal'}/>
<Canvas of={Component.GalleryMinimal}/>

<StorybookDescriptions componentName={'Gallery'} type={'interface'}/>
<Canvas of={Component.GalleryInterface}/>

<StorybookDescriptions componentName={'Gallery'} type={'download'}/>
<Canvas of={Component.GalleryDownload}/>

<StorybookDescriptions componentName={'Gallery'} type={'files'}/>
<Canvas of={Component.GalleryFiles}/>
    `,
    events: `
<StorybookDescriptions componentName={'Gallery'} type={'event.change'}/>
<Canvas of={Component.GalleryEventChange}/>

<StorybookDescriptions componentName={'Gallery'} type={'event.window'}/>
<Canvas of={Component.GalleryEventWindow}/>

<StorybookDescriptions componentName={'Gallery'} type={'event.zoom'}/>
<Canvas of={Component.GalleryEventZoom}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Gallery'} type={'expose'}/>
<Canvas of={Component.GalleryExposeApi}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Gallery'} type={'slots'}/>
<Canvas of={Component.GallerySlots}/>
    `
  },
  ai: {
    description: `
A full-screen image viewer built from Window, Carousel, ImageZoom and GalleryThumbnails.
Props: list ({ image, thumbnail, alt, caption }), v-model:open, v-model:selected (from 1), loop, showArrows, showCounter, showThumbnails, showZoomControls (false also turns zooming off), showDownload, showHideButton, hideDelay (ms, 3000 by default, 0 turns it off), maxZoom, zoomStep.
Slots control (binds, openAt) and caption, events change, window, zoom, expose toOpen, toClose, next, previous, zoomIn, zoomOut, resetZoom.
    `,
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" :list="[{ image: 'https://picsum.photos/id/10/1200/800' }, { image: 'https://picsum.photos/id/11/1200/800' }]">
    <template #control="{ binds, openAt }">
      <button v-bind="binds" @click="openAt(1)">Open</button>
    </template>
  </DesignComponent>
</div>
    `
  }
}
