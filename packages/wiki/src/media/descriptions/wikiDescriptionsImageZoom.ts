import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for ImageZoom component properties
 *
 * Описания свойств компонента ImageZoom
 */
export const wikiDescriptionsImageZoom: StorybookComponentsDescriptionItem = {
  name: 'ImageZoom',
  description: {
    en: 'An image that can be zoomed and moved by buttons, wheel, gestures and keyboard',
    ru: 'Изображение с масштабированием и перемещением кнопками, колесом, жестами и клавиатурой'
  },
  possibilities: {
    en: [
      'zoom by buttons, wheel, pinch, double click and keyboard',
      'dragging of a zoomed image',
      'scale limits and step',
      'v-model:zoom and the zoom event',
      'custom content and controls through slots'
    ],
    ru: [
      'масштаб кнопками, колесом, щипком, двойным кликом и клавиатурой',
      'перетаскивание увеличенного изображения',
      'границы и шаг масштаба',
      'v-model:zoom и событие zoom',
      'своё содержимое и кнопки через слоты'
    ]
  },
  render: `
    <DesignComponent v-bind="args" :image="image1" alt="Example" style="width: 320px; height: 240px;"/>
  `,
  play: `
await expect(canvasElement.querySelector('.design-component')).toBeInTheDocument()
await expect(canvasElement.querySelector('.design-component__viewport')).toHaveAttribute('tabindex', '0')
  `,
  import: [
    'import { ref } from \'vue\'',
    'import type { ImageZoomDetail, ImageZoomExpose } from \'@dxtmisha/constructor/ImageZoom\'',
    'const image1 = \'https://picsum.photos/id/10/1600/1000\''
  ],
  stories: [
    {
      id: 'ImageZoomVModel',
      name: {
        en: 'Two-way binding',
        ru: 'Двусторонняя связь'
      },
      propsName: ['zoom', 'modelZoom'],
      setup: `
const zoom = ref(1)
      return { image1, zoom }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <button type="button" class="wiki-storybook-button" @click="zoom = 3">Set 3</button>
          <div class="wiki-storybook-card">Zoom: {{ zoom }}</div>
          <DesignComponent v-model:zoom="zoom" :image="image1" alt="Example" style="width: 320px; height: 240px;"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const viewport = canvasElement.querySelector<HTMLElement>('.design-component')

await step('The parent sets the scale', async () => {
  await userEvent.click(canvas.getByRole('button', { name: 'Set 3' }))
  await waitFor(() => expect(viewport?.style.getPropertyValue('--design-component-sys-scale')).toBe('3'))
})
await step('A button reports the scale back', async () => {
  await userEvent.click(canvasElement.querySelector<HTMLElement>('.design-component__zoomOut')!)
  await waitFor(() => expect(canvas.getByText('Zoom: 2.5')).toBeInTheDocument())
})
      `
    },
    {
      id: 'ImageZoomLimits',
      name: {
        en: 'Limits and step',
        ru: 'Ограничения и шаг'
      },
      propsName: ['minZoom', 'maxZoom', 'zoomStep', 'doubleClickZoom'],
      setup: `
return { image1 }
      `,
      template: `
        <DesignComponent :image="image1" alt="Example" :max-zoom="3" :zoom-step="2" :double-click-zoom="3" style="width: 320px; height: 240px;"/>
      `,
      play: `
const element = canvasElement.querySelector<HTMLElement>('.design-component')
const zoomIn = canvasElement.querySelector<HTMLElement>('.design-component__zoomIn')!

await userEvent.click(zoomIn)
await waitFor(() => expect(element?.style.getPropertyValue('--design-component-sys-scale')).toBe('3'))
await expect(zoomIn).toHaveAttribute('aria-disabled', 'true')
      `
    },
    {
      id: 'ImageZoomGestures',
      name: {
        en: 'Gestures only',
        ru: 'Только жесты'
      },
      propsName: ['showControls', 'wheel'],
      setup: `
return { image1 }
      `,
      template: `
        <DesignComponent :image="image1" alt="Example" :show-controls="false" :wheel="false" style="width: 320px; height: 240px;"/>
      `,
      play: `
await expect(canvasElement.querySelector('.design-component__controls')).toBeNull()
const viewport = canvasElement.querySelector<HTMLElement>('.design-component__viewport')!
await fireEvent.wheel(viewport, { deltaY: -100 })
await expect(canvasElement.querySelector('.design-component--zoomed')).toBeNull()
await fireEvent.keyDown(viewport, { key: '+' })
await waitFor(() => expect(canvasElement.querySelector('.design-component--zoomed')).toBeInTheDocument())
      `
    },
    {
      id: 'ImageZoomDisabled',
      name: {
        en: 'Disabled',
        ru: 'Отключение'
      },
      propsName: ['disabled'],
      setup: `
return { image1 }
      `,
      template: `
        <DesignComponent :image="image1" alt="Example" disabled style="width: 320px; height: 240px;"/>
      `,
      play: `
const viewport = canvasElement.querySelector<HTMLElement>('.design-component__viewport')!
await expect(viewport).toHaveAttribute('tabindex', '-1')
await expect(canvasElement.querySelector('.design-component__zoomIn')).toBeDisabled()
await fireEvent.keyDown(viewport, { key: '+' })
await expect(canvasElement.querySelector('.design-component--zoomed')).toBeNull()
      `
    },
    {
      id: 'ImageZoomEventZoom',
      name: {
        en: 'Zoom event',
        ru: 'Событие масштаба'
      },
      setup: `
const message = ref('No event')
      const onZoom = (detail: ImageZoomDetail) => {
        message.value = detail.zoom + ' of ' + detail.maxZoom
      }
      return { image1, message, onZoom }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-card">{{ message }}</div>
          <DesignComponent :image="image1" alt="Example" @zoom="onZoom" style="width: 320px; height: 240px;"/>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvasElement.querySelector<HTMLElement>('.design-component__zoomIn')!)
await waitFor(() => expect(canvas.getByText('1.5 of 4')).toBeInTheDocument())
      `
    },
    {
      id: 'ImageZoomExposeApi',
      name: {
        en: 'Methods',
        ru: 'Методы'
      },
      propsName: ['zoom'],
      setup: `
const element = ref<ImageZoomExpose>()
      const state = ref('')
      return { image1, element, state }
      `,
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
          <DesignComponent ref="element" :image="image1" alt="Example" style="width: 320px; height: 240px;"/>
        </div>
      `,
      play: `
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
      `
    },
    {
      id: 'ImageZoomSlots',
      name: {
        en: 'Slots',
        ru: 'Слоты'
      },
      template: `
        <DesignComponent style="width: 320px; height: 240px;">
          <template #default="{ zoom }">
            <span>Custom content, scale {{ zoom }}</span>
          </template>
          <template #controls="{ zoomIn, reset }">
            <button type="button" class="wiki-storybook-button" @click="zoomIn">Closer</button>
            <button type="button" class="wiki-storybook-button" @click="reset">Fit</button>
          </template>
        </DesignComponent>
      `,
      play: `
const canvas = within(canvasElement)
await userEvent.click(canvas.getByRole('button', { name: 'Closer' }))
await waitFor(() => expect(canvas.getByText('Custom content, scale 1.5')).toBeInTheDocument())
await userEvent.click(canvas.getByRole('button', { name: 'Fit' }))
await waitFor(() => expect(canvas.getByText('Custom content, scale 1')).toBeInTheDocument())
      `
    },
    {
      id: 'ImageZoomTestProps',
      name: {
        en: 'Test: Initial scale, minimum, texts, icons and attributes',
        ru: 'Тест: Начальный масштаб, минимум, тексты, иконки и атрибуты'
      },
      propsName: ['minZoom', 'ariaLabel', 'textZoomArea', 'textZoomIn', 'textZoomOut', 'textZoomReset', 'iconZoomIn', 'iconZoomOut', 'iconZoomReset', 'buttonZoomInAttrs', 'buttonZoomOutAttrs', 'buttonZoomResetAttrs', 'imageAttrs'],
      setup: `
return { image1 }
      `,
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent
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
          <DesignComponent data-testid="named" :image="image1" aria-label="Plan of the house" style="width: 320px; height: 240px;"/>
        </div>
      `,
      play: `
const element = canvasElement.querySelector<HTMLElement>('[data-testid="texts"]')
await expect(element?.style.getPropertyValue('--design-component-sys-scale')).toBe('2')
await expect(element?.querySelector('[data-testid="in"]')).toHaveAttribute('aria-label', 'Closer')
await expect(element?.querySelector('[data-testid="out"]')).toHaveAttribute('aria-label', 'Farther')
await expect(element?.querySelector('[data-testid="fit"]')).toHaveAttribute('aria-label', 'Fit')
await expect(element?.querySelector('[data-testid="picture"]')).toBeInTheDocument()
await expect(element?.querySelector('.design-component__viewport')).toHaveAttribute('aria-label', 'Area')
await expect(canvasElement.querySelector('[data-testid="named"] .design-component__viewport')).toHaveAttribute('aria-label', 'Plan of the house')
      `
    }
  ],
  documentation: {
    body: `
<Story of={Component.ImageZoom}/>
<Controls />

<StorybookDescriptions componentName={'ImageZoom'} type={'imageZoom'}/>

<StorybookDescriptions componentName={'ImageZoom'} type={'vModel'}/>
<Canvas of={Component.ImageZoomVModel}/>

<StorybookDescriptions componentName={'ImageZoom'} type={'limits'}/>
<Canvas of={Component.ImageZoomLimits}/>

<StorybookDescriptions componentName={'ImageZoom'} type={'gestures'}/>
<Canvas of={Component.ImageZoomGestures}/>

<StorybookDescriptions componentName={'ImageZoom'} type={'disabled'}/>
<Canvas of={Component.ImageZoomDisabled}/>
    `,
    events: `
<StorybookDescriptions componentName={'ImageZoom'} type={'event.zoom'}/>
<Canvas of={Component.ImageZoomEventZoom}/>
    `,
    expose: `
<StorybookDescriptions componentName={'ImageZoom'} type={'expose'}/>
<Canvas of={Component.ImageZoomExposeApi}/>
    `,
    slots: `
<StorybookDescriptions componentName={'ImageZoom'} type={'slots'}/>
<Canvas of={Component.ImageZoomSlots}/>
    `
  },
  ai: {
    description: `
An image area with zoom and panning: buttons, mouse wheel, trackpad and touch pinch, double click and keyboard.
Props: image, alt, v-model:zoom, minZoom, maxZoom, zoomStep, doubleClickZoom, wheel, showControls, disabled.
Slots default and controls, event zoom, expose setZoom, zoomIn, zoomOut, reset.
    `,
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" :image="'https://picsum.photos/640/480'" alt="Example" style="width: 320px; height: 240px;"/>
</div>
    `
  }
}
