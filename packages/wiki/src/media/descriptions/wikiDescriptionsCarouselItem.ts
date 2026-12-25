import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CarouselItem component properties
 *
 * Описания свойств компонента CarouselItem
 */
export const wikiDescriptionsCarouselItem: StorybookComponentsDescriptionItem = {
  name: 'CarouselItem',
  description: {
    en: 'An individual slide item component for carousels, sliders, and walkthrough viewports with image, snap alignment, and accessibility support.',
    ru: 'Отдельный элемент слайда для каруселей, слайдеров и пошаговых сценариев с поддержкой изображений, snap-выравнивания и доступности.'
  },
  possibilities: {
    en: [
      'scroll snap alignment options: start, center, end, and none (snap)',
      'built-in image presentation with sizing, positioning, and cropping (image, imageAttrs)',
      'active slide selection state management (selected)',
      'slide labels, native link semantics, and optional hiding of unselected slides (role, ariaLabel, hideUnselected)',
      'slide index and total slides count for accessible screen reader output (slide, total)',
      'skeleton loading state integration (isSkeleton)',
      'opt-in click and Enter handling, event data, and native or router links (click, value, index, detail, href, to)',
      'customizable container HTML tag (tag)',
      'scoped default slot with selected and slide parameters'
    ],
    ru: [
      'варианты выравнивания scroll-snap: start, center, end и none (snap)',
      'встроенное отображение изображения с масштабированием, позиционированием и кадрированием (image, imageAttrs)',
      'управление состоянием активности/выбора слайда (selected)',
      'метки слайдов, нативная семантика ссылок и скрытие невыбранных слайдов (role, ariaLabel, hideUnselected)',
      'индексация номера и общего количества слайдов для скринридеров (slide, total)',
      'интеграция состояния загрузки через скелетон (isSkeleton)',
      'включаемая обработка клика и Enter, данные событий, обычные ссылки и маршруты (click, value, index, detail, href, to)',
      'настройка HTML-тега контейнера (tag)',
      'слот по умолчанию с передачей параметров selected и slide'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import { image1 } from \'@dxtmisha/wiki/media\'',
    'import type { CarouselItemExpose } from \'@dxtmisha/constructor/CarouselItem\''
  ],
  render: `
    <div class="wiki-storybook-item wiki-storybook-item--widescreen">
      <DesignComponent v-bind="args" />
    </div>
  `,
  play: `
const slideElement = canvasElement.querySelector('.design-component')
await expect(slideElement).toBeInTheDocument()
await expect(slideElement).toHaveAttribute('role', 'group')
await expect(slideElement).toHaveAttribute('aria-roledescription', 'slide')
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES
    // =========================================================================
    {
      id: 'CarouselItemSlot',
      name: {
        en: 'Slots usage',
        ru: 'Использование слотов'
      },
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--widescreen">
          <DesignComponent data-testid="ci-slot" :slide="1" :total="3" selected>
            <template #default="{ selected, slide }">
              <span>Slide {{ slide }} ({{ selected ? 'active' : 'inactive' }})</span>
            </template>
          </DesignComponent>
        </div>
      `,
      play: `
const slideElement = canvasElement.querySelector('[data-testid="ci-slot"]')
await expect(slideElement).toBeInTheDocument()
await expect(slideElement).toHaveTextContent('Slide 1 (active)')
await expect(slideElement).toHaveAttribute('aria-label', '1 / 3')
      `
    },
    {
      id: 'CarouselItemSkeleton',
      name: {
        en: 'Skeleton loading',
        ru: 'Состояние скелетона'
      },
      components: ['Skeleton'],
      template: `
        <DesignSkeleton :active="true">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <DesignComponent data-testid="ci-skeleton" isSkeleton />
          </div>
        </DesignSkeleton>
      `,
      play: `
const slideElement = canvasElement.querySelector('[data-testid="ci-skeleton"]')
await expect(slideElement).toBeInTheDocument()
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor Props Only)
    // =========================================================================
    {
      id: 'CarouselItemTestSnapAndImage',
      name: {
        en: 'Test: Snap alignments, image, custom tag and ARIA',
        ru: 'Тест: Выравнивание snap, изображение, кастомный тег и ARIA'
      },
      propsName: ['snap', 'selected', 'image', 'imageAttrs', 'tag', 'role', 'ariaLabel', 'slide', 'total'],
      setup: `
      return { image1 }
      `,
      template: `
        <div class="wiki-storybook-group">
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <DesignComponent data-testid="ci-snap-start" snap="start" selected :image="image1" :image-attrs="{ alt: 'Hero image' }" :slide="0" :total="4" :value="0" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <DesignComponent data-testid="ci-snap-center" snap="center" tag="article" role="listitem" aria-label="Custom slide" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <DesignComponent data-testid="ci-snap-end" snap="end" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--squared--sm">
            <DesignComponent data-testid="ci-snap-none" snap="none" />
          </div>
        </div>
      `,
      play: `
const startElement = canvasElement.querySelector('[data-testid="ci-snap-start"]')
const centerElement = canvasElement.querySelector('[data-testid="ci-snap-center"]')
const endElement = canvasElement.querySelector('[data-testid="ci-snap-end"]')
const noneElement = canvasElement.querySelector('[data-testid="ci-snap-none"]')

await expect(startElement).toHaveClass('design-component--selected')
await expect(startElement).toHaveClass('design-component--snap--start')
await expect(startElement).toHaveAttribute('aria-label', '0 / 4')
await expect(startElement).toHaveAttribute('data-value', '0')
await expect(startElement?.querySelector('.design-component__image')).toBeInTheDocument()

await expect(centerElement?.tagName).toBe('ARTICLE')
await expect(centerElement).toHaveClass('design-component--snap--center')
await expect(centerElement).toHaveAttribute('role', 'listitem')
await expect(centerElement).toHaveAttribute('aria-label', 'Custom slide')

await expect(endElement).toHaveClass('design-component--snap--end')
await expect(noneElement).toHaveClass('design-component--snap--none')
      `
    },
    {
      id: 'CarouselItemTestEventsAndExpose',
      name: {
        en: 'Test: Click events and exposed API',
        ru: 'Тест: События клика и публичный API (expose)'
      },
      propsName: ['click', 'value', 'detail', 'slide', 'selected'],
      setup: `
      const itemRef = ref<CarouselItemExpose>()
      const eventsEnabled = ref(false)
      const clickCount = ref(0)
      const clickedValue = ref<unknown>('none')
      const exposeResult = ref<string>('')
      const onClickLite = (payload: { value?: unknown }) => {
        clickedValue.value = payload?.value
      }
      const readExpose = () => {
        if (!itemRef.value) {
          return
        }
        exposeResult.value = JSON.stringify({
          selected: itemRef.value.isSelected(),
          slide: itemRef.value.getSlide(),
          value: itemRef.value.getValue?.(),
          detail: itemRef.value.getDetail?.()
        })
      }
      return { itemRef, eventsEnabled, clickCount, clickedValue, exposeResult, onClickLite, readExpose }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--widescreen">
            <DesignComponent
              ref="itemRef"
              data-testid="ci-events"
              :slide="3"
              :total="6"
              selected
              :click="eventsEnabled"
              tabindex="0"
              value="slide-three"
              :detail="{ source: 'test' }"
              @click="clickCount++"
              @click-lite="onClickLite"
            >
              <span>Clickable slide</span>
            </DesignComponent>
          </div>
          <button data-testid="ci-enable-events" class="wiki-storybook-button" @click="eventsEnabled = true">Enable events</button>
          <button data-testid="ci-read-expose" class="wiki-storybook-button" @click="readExpose">Read Expose</button>
          <output data-testid="ci-click-count">{{ clickCount }}</output>
          <output data-testid="ci-clicked-value">{{ String(clickedValue) }}</output>
          <output data-testid="ci-expose-result">{{ exposeResult }}</output>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const slideElement = canvas.getByTestId('ci-events')
await userEvent.click(slideElement)
await expect(canvas.getByTestId('ci-click-count')).toHaveTextContent('0')
await expect(canvas.getByTestId('ci-clicked-value')).toHaveTextContent('none')
await userEvent.click(canvas.getByRole('button', { name: 'Enable events' }))
await userEvent.click(slideElement)
await userEvent.keyboard('{Enter}')
await expect(canvas.getByTestId('ci-click-count')).toHaveTextContent('2')
await expect(canvas.getByTestId('ci-clicked-value')).toHaveTextContent('slide-three')
await userEvent.click(canvas.getByRole('button', { name: 'Read Expose' }))
await expect(canvas.getByTestId('ci-expose-result')).toHaveTextContent('{"selected":true,"slide":3,"value":"slide-three","detail":{"source":"test"}}')
      `
    },
    {
      id: 'CarouselItemTestLinksAndVisibility',
      name: {
        en: 'Test: Native links and visibility',
        ru: 'Тест: Нативные ссылки и видимость'
      },
      setup: `
      const selected = ref(false)
      return { selected }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent href="#carousel-details" aria-label="Carousel details" :index="2">
            <span>Read details</span>
          </DesignComponent>
          <DesignComponent href="#carousel-slotted-link" :slide="1" :total="5">
            <span>Promo slide link</span>
          </DesignComponent>
          <DesignComponent tag="a" :slide="5" :total="5" data-testid="ci-anchor-placeholder">Pending destination</DesignComponent>
          <DesignComponent :selected="selected" hide-unselected tabindex="0" data-testid="ci-hidden-slide">
            <button type="button">Slide action</button>
          </DesignComponent>
          <button type="button" @click="selected = !selected">Toggle selection</button>
        </div>
      `,
      play: `
const canvas = within(canvasElement)
const link = canvas.getByRole('link', { name: 'Carousel details' })
await expect(link).toHaveAttribute('href', '#carousel-details')
await expect(link).not.toHaveAttribute('role')
await expect(link).not.toHaveAttribute('aria-roledescription')

const slottedLink = canvas.getByRole('link', { name: 'Promo slide link' })
await expect(slottedLink).not.toHaveAttribute('aria-label')

const placeholder = canvas.getByTestId('ci-anchor-placeholder')
await expect(placeholder.tagName).toBe('A')
await expect(placeholder).not.toHaveAttribute('href')
await expect(placeholder).not.toHaveAttribute('role')
await expect(placeholder).not.toHaveAttribute('aria-label')
await expect(placeholder).not.toHaveAttribute('aria-roledescription')

const slideElement = canvas.getByTestId('ci-hidden-slide')
const toggle = canvas.getByRole('button', { name: 'Toggle selection' })
await expect(slideElement).toHaveAttribute('aria-hidden', 'true')
await expect(slideElement).toHaveAttribute('inert')
await expect(slideElement).toHaveAttribute('tabindex', '-1')
await userEvent.click(toggle)
await expect(slideElement).not.toHaveAttribute('aria-hidden')
await expect(slideElement).not.toHaveAttribute('inert')
await expect(slideElement).toHaveAttribute('tabindex', '0')
await expect(canvas.getByRole('button', { name: 'Slide action' })).toBeInTheDocument()
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CarouselItem'} type={'carouselItem'}/>

<StorybookDescriptions componentName={'Style'} type={'isSkeleton'}/>
<Canvas of={Component.CarouselItemSkeleton}/>
    `,
    events: `
<StorybookDescriptions componentName={'Event'} type={'click'}/>
<StorybookDescriptions componentName={'Image'} type={'event.load'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Expose'} type={'isSelected'}/>
<StorybookDescriptions componentName={'CarouselItem'} type={'expose.getSlide'}/>
<StorybookDescriptions componentName={'Expose'} type={'getValue'}/>
<StorybookDescriptions componentName={'Expose'} type={'getDetail'}/>
    `,
    slots: `
<Canvas of={Component.CarouselItemSlot}/>
<StorybookDescriptions componentName={'CarouselItem'} type={'slots'}/>
    `
  },
  ai: {
    description: `
Individual slide item component for carousels, sliders, and walkthrough viewports.
Supports image rendering, scroll snap alignment (snap: 'start' | 'center' | 'end' | 'none'), slide selection (selected), optional inert unselected slides (hideUnselected), native link semantics, opt-in click and Enter handling (click), skeleton loading (isSkeleton), and a scoped default slot with selected and slide props.
Must be used inside a carousel container or scroll viewport.
    `,
    hide: true
  }
}
