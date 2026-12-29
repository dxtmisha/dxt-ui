import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for GalleryThumbnails component properties
 *
 * Описания свойств компонента GalleryThumbnails
 */
export const wikiDescriptionsGalleryThumbnails: StorybookComponentsDescriptionItem = {
  name: 'GalleryThumbnails',
  description: {
    en: 'A strip of thumbnails for choosing an image of a set',
    ru: 'Лента миниатюр для выбора изображения из набора'
  },
  possibilities: {
    en: [
      'v-model:selected',
      'keyboard navigation',
      'scroll to the selected image',
      'own thumbnail content',
      'change event'
    ],
    ru: [
      'v-model:selected',
      'навигация с клавиатуры',
      'прокрутка к выбранному изображению',
      'своё содержимое миниатюры',
      'событие change'
    ]
  },
  render: `
    <DesignComponent v-bind="args" :list="[{ image: image1 }, { image: image2 }, { image: phone1 }]"/>
  `,
  play: `
await expect(canvasElement.querySelectorAll('.design-component__item').length).toBe(3)
await expect(canvasElement.querySelector('[aria-current="true"]')).toHaveAttribute('data-index', '1')
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { GalleryThumbnailsExpose, GalleryThumbnailsItem } from \'@dxtmisha/constructor/GalleryThumbnails\'',
    'const image1 = \'https://picsum.photos/id/10/1600/1000\'',
    'const image2 = \'https://picsum.photos/id/11/1600/1000\'',
    'const phone1 = \'https://picsum.photos/id/29/900/1400\''
  ],
  stories: [
    {
      id: 'GalleryThumbnailsVModel',
      name: {
        en: 'Two-way binding',
        ru: 'Двусторонняя связь'
      },
      propsName: ['selected', 'modelSelected'],
      setup: `
const list = [
        { image: image1, alt: 'First' },
        { image: image2, alt: 'Second' },
        { image: phone1, alt: 'Third' }
      ]
      const selected = ref(1)
      return { list, selected }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="selected = 3">Select 3</button>
          <div class="wiki-storybook-card">Selected: {{ selected }}</div>
          <DesignComponent v-model:selected="selected" :list="list"/>
        </div>
      `,
      play: `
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
      `
    },
    {
      id: 'GalleryThumbnailsKeyboard',
      name: {
        en: 'Keyboard navigation',
        ru: 'Навигация с клавиатуры'
      },
      propsName: ['control'],
      setup: `
const list = [
        { image: image1, alt: 'First' },
        { image: image2, alt: 'Second' },
        { image: phone1, alt: 'Third' }
      ]
      return { list }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent data-testid="roving" :list="list"/>
          <DesignComponent data-testid="tab-stops" :list="list" :control="false"/>
        </div>
      `,
      play: `
const roving = canvasElement.querySelector<HTMLElement>('[data-testid="roving"]')!
const items = () => roving.querySelectorAll<HTMLElement>('.design-component__item')

await expect(items()[1]).toHaveAttribute('tabindex', '-1')
items()[0].focus()
await fireEvent.keyDown(items()[0], { key: 'End' })
await waitFor(() => expect(items()[2]).toHaveAttribute('aria-current', 'true'))
await expect(items()[2]).toHaveAttribute('tabindex', '0')

const separate = canvasElement.querySelectorAll('[data-testid="tab-stops"] .design-component__item[tabindex="0"]')
await expect(separate.length).toBe(3)
      `
    },
    {
      id: 'GalleryThumbnailsEventChange',
      name: {
        en: 'Change event',
        ru: 'Событие выбора'
      },
      setup: `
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
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <DesignComponent :list="list" @change="onChange"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByRole('button', { name: 'Third' }))
await waitFor(() => expect(canvas.getByText('3 Third')).toBeInTheDocument())
      `
    },
    {
      id: 'GalleryThumbnailsExposeApi',
      name: {
        en: 'Methods',
        ru: 'Методы'
      },
      propsName: ['selected'],
      setup: `
const list = [
        { image: image1, alt: 'First' },
        { image: image2, alt: 'Second' },
        { image: phone1, alt: 'Third' }
      ]
      const element = ref<GalleryThumbnailsExpose>()
      const state = ref('')
      return { list, element, state }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex">
            <button type="button" class="wiki-storybook-button" @click="element?.setSelected(2)">setSelected(2)</button>
            <button type="button" class="wiki-storybook-button" @click="state = 'Now ' + element?.getSelected()">getSelected()</button>
          </div>
          <div class="wiki-storybook-card">{{ state }}</div>
          <DesignComponent ref="element" :list="list"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByRole('button', { name: 'setSelected(2)' }))
await userEvent.click(canvas.getByRole('button', { name: 'getSelected()' }))
await waitFor(() => expect(canvas.getByText('Now 2')).toBeInTheDocument())
      `
    },
    {
      id: 'GalleryThumbnailsSlots',
      name: {
        en: 'Slot item',
        ru: 'Слот item'
      },
      propsName: ['list'],
      setup: `
const list = [
        { image: image1, alt: 'First' },
        { image: image2, alt: 'Second' },
        { image: phone1, alt: 'Third' }
      ]
      return { list }
      `,
      template: `
        <DesignComponent :list="list">
          <template #item="{ index, selected }">
            <span>{{ index }}{{ selected ? ' *' : '' }}</span>
          </template>
        </DesignComponent>
      `,
      play: `
const items = canvasElement.querySelectorAll('.design-component__item')
await expect(items[0]).toHaveTextContent('1 *')
await userEvent.click(items[1])
await waitFor(() => expect(items[1]).toHaveTextContent('2 *'))
      `
    },
    {
      id: 'GalleryThumbnailsTestProps',
      name: {
        en: 'Test: Labels, preview source, image attributes and bounds',
        ru: 'Тест: Подписи, источник превью, атрибуты изображения и границы'
      },
      propsName: ['ariaLabel', 'textThumbnails', 'textSlide', 'imageAttrs', 'selected'],
      setup: `
const plain = [{ image: image1 }, { image: image2 }]
      const small = [{ image: image1, thumbnail: phone1, alt: 'First', key: 'first' }]
      return { plain, small }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent data-testid="named" aria-label="Photos" :list="plain" text-slide="Photo [index]" :selected="9"/>
          <DesignComponent data-testid="text" text-thumbnails="Previews" :list="small" :image-attrs="{ 'data-testid': 'preview' }"/>
          <DesignComponent data-testid="empty"/>
        </div>
      `,
      play: `
const named = canvasElement.querySelector('[data-testid="named"]')
await expect(named).toHaveAttribute('aria-label', 'Photos')
await expect(named).toHaveAttribute('role', 'group')
await expect(named?.querySelector('[data-index="2"]')).toHaveAttribute('aria-label', 'Photo 2')
await expect(named?.querySelector('[data-index="2"]')).toHaveAttribute('aria-current', 'true')
await expect(canvasElement.querySelector('[data-testid="text"]')).toHaveAttribute('aria-label', 'Previews')
await expect(canvasElement.querySelector('[data-testid="preview"]')).toBeInTheDocument()
await expect(canvasElement.querySelectorAll('[data-testid="empty"] .design-component__item').length).toBe(0)
      `
    }
  ],
  documentation: {
    body: `
<Story of={Component.GalleryThumbnails}/>
<Controls />

<StorybookDescriptions componentName={'GalleryThumbnails'} type={'galleryThumbnails'}/>

<StorybookDescriptions componentName={'GalleryThumbnails'} type={'vModelSelected'}/>
<Canvas of={Component.GalleryThumbnailsVModel}/>

<StorybookDescriptions componentName={'GalleryThumbnails'} type={'keyboard'}/>
<Canvas of={Component.GalleryThumbnailsKeyboard}/>
    `,
    events: `
<StorybookDescriptions componentName={'GalleryThumbnails'} type={'event.change'}/>
<Canvas of={Component.GalleryThumbnailsEventChange}/>
    `,
    expose: `
<StorybookDescriptions componentName={'GalleryThumbnails'} type={'expose'}/>
<Canvas of={Component.GalleryThumbnailsExposeApi}/>
    `,
    slots: `
<StorybookDescriptions componentName={'GalleryThumbnails'} type={'slots'}/>
<Canvas of={Component.GalleryThumbnailsSlots}/>
    `
  },
  ai: {
    description: `
A horizontal strip of thumbnail buttons with a highlighted selected image and auto scroll.
Props: list ({ image, thumbnail, alt, key }), v-model:selected (from 1), control, imageAttrs.
Slot item, event change, expose getSelected and setSelected.
    `,
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" :list="[{ image: 'https://picsum.photos/id/10/320/240' }, { image: 'https://picsum.photos/id/11/320/240' }]"/>
</div>
    `
  }
}
