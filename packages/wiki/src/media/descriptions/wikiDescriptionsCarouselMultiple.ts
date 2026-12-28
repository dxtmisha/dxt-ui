import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for CarouselMultiple component properties
 *
 * Описания свойств компонента CarouselMultiple
 */
export const wikiDescriptionsCarouselMultiple: StorybookComponentsDescriptionItem = {
  name: 'CarouselMultiple',
  description: {
    en: 'Multi-slide carousel powered by native CSS Grid and Scroll Snap with configurable columns, responsive itemWidth, natural itemAuto sizing, conditional peek, smart step modes (number, page, overlap), autoplay, drag, wheel, keyboard controls, and WAI-ARIA semantics.',
    ru: 'Многослайдовая карусель на нативных CSS Grid и Scroll Snap с настройкой columns, адаптивного itemWidth, естественного itemAuto, условного peek, режимов шага (number, page, overlap), автовоспроизведения, drag, колеса мыши, клавиатуры и WAI-ARIA семантики.'
  },
  possibilities: {
    en: [
      'multi-slide layout via columns, responsive itemWidth (px, rem, number), or natural itemAuto with gap override',
      'conditional peek shrinking that activates only when total slides exceed visible column count',
      'flexible step modes: numeric (auto-capped to visible), page (full visible batch), and overlap (last visible becomes first)',
      'reachable pagination stops calculated from actual step offsets and automatic selection clamping',
      'full Carousel capabilities: snap, snapAlign, snapStop, vertical, bleed, loop, autoplay, autoplayOnHover, drag, wheel, keyboard, and ARIA',
      'declarative list rendering and custom slots (default, item, previous, next, autoplay, pagination)',
      'localized labels via TextInclude and imperative expose API including getVisibleCount()'
    ],
    ru: [
      'многослайдовая сетка через columns, адаптивный itemWidth (px, rem, число) или естественный itemAuto с настройкой gap',
      'условное сужение peek, активирующееся только когда элементов больше, чем помещается колонок',
      'гибкие режимы шага: числовой (авто-ограничение видимыми), page (полная партия) и overlap (последний видимый становится первым)',
      'достижимые остановки пагинации по реальному шагу и автоматическое ограничение selected при смене макета',
      'полный набор возможностей Carousel: snap, snapAlign, snapStop, vertical, bleed, loop, autoplay, autoplayOnHover, drag, wheel, клавиатура и ARIA',
      'декларативный список list и кастомные слоты (default, item, previous, next, autoplay, pagination)',
      'локализация меток через TextInclude и императивное API expose включая getVisibleCount()'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { CarouselChangeDetail, CarouselScrollDetail } from \'@dxtmisha/constructor/Carousel\'',
    'import type { CarouselMultipleExpose } from \'@dxtmisha/constructor/CarouselMultiple\''
  ],
  render: `
    <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
      <DesignComponent v-bind="args" style="width: 100%; height: 320px;" />
    </div>
  `,
  play: `
const carouselElement = canvasElement.querySelector('.design-component')
if (carouselElement) {
  await expect(carouselElement).toBeInTheDocument()
  await expect(carouselElement).toHaveAttribute('role', 'region')
  await expect(carouselElement).toHaveAttribute('aria-roledescription', 'carousel')
}
  `,
  stories: [
    // =========================================================================
    // TIER 1: DOCUMENTATION STORIES (1 description = 1 story)
    // =========================================================================
    {
      id: 'CarouselMultipleBasic',
      name: {
        en: 'Basic usage',
        ru: 'Базовое использование'
      },
      setup: `
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=101', imageAttrs: { alt: 'Slide 1' } },
        { image: 'https://picsum.photos/1200/700?random=102', imageAttrs: { alt: 'Slide 2' } },
        { image: 'https://picsum.photos/1200/700?random=103', imageAttrs: { alt: 'Slide 3' } },
        { image: 'https://picsum.photos/1200/700?random=104', imageAttrs: { alt: 'Slide 4' } },
        { image: 'https://picsum.photos/1200/700?random=105', imageAttrs: { alt: 'Slide 5' } },
        { image: 'https://picsum.photos/1200/700?random=106', imageAttrs: { alt: 'Slide 6' } },
        { image: 'https://picsum.photos/1200/700?random=107', imageAttrs: { alt: 'Slide 7' } },
        { image: 'https://picsum.photos/1200/700?random=108', imageAttrs: { alt: 'Slide 8' } }
      ]
      return { slides }
      `,
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <DesignComponent data-testid="carousel-multiple-basic" :list="slides" :columns="3" style="width: 100%; height: 320px;" />
        </div>
      `,
      play: `
const carouselElement = canvasElement.querySelector('[data-testid="carousel-multiple-basic"]')
await expect(carouselElement).toBeInTheDocument()
await expect(carouselElement).toHaveAttribute('role', 'region')
const slides = carouselElement?.querySelectorAll('.design-component__item') ?? []
await expect(slides.length).toBe(8)
const nextButton = carouselElement?.querySelector('.design-component__next')
await expect(nextButton).toBeInTheDocument()
      `
    },
    {
      id: 'CarouselMultipleVModel',
      name: {
        en: 'Two-way binding (v-model:selected)',
        ru: 'Двусторонняя привязка (v-model:selected)'
      },
      setup: `
      const selected = ref(1)
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=111', imageAttrs: { alt: 'Slide 1' } },
        { image: 'https://picsum.photos/1200/700?random=112', imageAttrs: { alt: 'Slide 2' } },
        { image: 'https://picsum.photos/1200/700?random=113', imageAttrs: { alt: 'Slide 3' } },
        { image: 'https://picsum.photos/1200/700?random=114', imageAttrs: { alt: 'Slide 4' } },
        { image: 'https://picsum.photos/1200/700?random=115', imageAttrs: { alt: 'Slide 5' } },
        { image: 'https://picsum.photos/1200/700?random=116', imageAttrs: { alt: 'Slide 6' } },
        { image: 'https://picsum.photos/1200/700?random=117', imageAttrs: { alt: 'Slide 7' } },
        { image: 'https://picsum.photos/1200/700?random=118', imageAttrs: { alt: 'Slide 8' } }
      ]
      return { selected, slides }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="carousel-multiple-vmodel-value">Selected: <strong>{{ selected }}</strong></span>
            <button data-testid="carousel-multiple-go-1" class="wiki-storybook-button" @click="selected = 1">1</button>
            <button data-testid="carousel-multiple-go-3" class="wiki-storybook-button" @click="selected = 3">3</button>
            <button data-testid="carousel-multiple-go-6" class="wiki-storybook-button" @click="selected = 6">6</button>
          </div>
          <DesignComponent data-testid="carousel-multiple-vmodel" v-model:selected="selected" :list="slides" :columns="3" style="width: 100%; height: 320px;" />
        </div>
      `,
      play: `
const slideThreeButton = canvasElement.querySelector('[data-testid="carousel-multiple-go-3"]')
if (slideThreeButton) {
  await userEvent.click(slideThreeButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-vmodel-value"]')).toHaveTextContent('Selected: 3')
const nextButton = canvasElement.querySelector('[data-testid="carousel-multiple-vmodel"] .design-component__next')
if (nextButton) {
  await userEvent.click(nextButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-vmodel-value"]')).toHaveTextContent('Selected: 4')
      `
    },
    {
      id: 'CarouselMultiplePeek',
      name: {
        en: 'Conditional peek',
        ru: 'Условный peek'
      },
      setup: `
      const overflowSlides = [
        { image: 'https://picsum.photos/1200/700?random=121', imageAttrs: { alt: 'Peek 1' } },
        { image: 'https://picsum.photos/1200/700?random=122', imageAttrs: { alt: 'Peek 2' } },
        { image: 'https://picsum.photos/1200/700?random=123', imageAttrs: { alt: 'Peek 3' } },
        { image: 'https://picsum.photos/1200/700?random=124', imageAttrs: { alt: 'Peek 4' } },
        { image: 'https://picsum.photos/1200/700?random=125', imageAttrs: { alt: 'Peek 5' } },
        { image: 'https://picsum.photos/1200/700?random=126', imageAttrs: { alt: 'Peek 6' } },
        { image: 'https://picsum.photos/1200/700?random=127', imageAttrs: { alt: 'Peek 7' } },
        { image: 'https://picsum.photos/1200/700?random=128', imageAttrs: { alt: 'Peek 8' } }
      ]
      const fittingSlides = overflowSlides.slice(0, 3)
      return { overflowSlides, fittingSlides }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">8 slides / columns=3 / peek=true (active)</div>
            <DesignComponent data-testid="carousel-multiple-peek-active" :list="overflowSlides" :columns="3" peek style="width: 100%; height: 280px;" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">3 slides / columns=3 / peek=true (inactive — fits)</div>
            <DesignComponent data-testid="carousel-multiple-peek-fit" :list="fittingSlides" :columns="3" peek style="width: 100%; height: 280px;" />
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-peek-active"]')).toHaveClass('design-component--peek')
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-peek-fit"]')).not.toHaveClass('design-component--peek')
      `
    },
    {
      id: 'CarouselMultipleStep',
      name: {
        en: 'Step modes (page and overlap)',
        ru: 'Режимы шага (page и overlap)'
      },
      setup: `
      const pageSelected = ref(1)
      const overlapSelected = ref(1)
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=131', imageAttrs: { alt: 'Step 1' } },
        { image: 'https://picsum.photos/1200/700?random=132', imageAttrs: { alt: 'Step 2' } },
        { image: 'https://picsum.photos/1200/700?random=133', imageAttrs: { alt: 'Step 3' } },
        { image: 'https://picsum.photos/1200/700?random=134', imageAttrs: { alt: 'Step 4' } },
        { image: 'https://picsum.photos/1200/700?random=135', imageAttrs: { alt: 'Step 5' } },
        { image: 'https://picsum.photos/1200/700?random=136', imageAttrs: { alt: 'Step 6' } },
        { image: 'https://picsum.photos/1200/700?random=137', imageAttrs: { alt: 'Step 7' } },
        { image: 'https://picsum.photos/1200/700?random=138', imageAttrs: { alt: 'Step 8' } },
        { image: 'https://picsum.photos/1200/700?random=139', imageAttrs: { alt: 'Step 9' } },
        { image: 'https://picsum.photos/1200/700?random=140', imageAttrs: { alt: 'Step 10' } }
      ]
      return { pageSelected, overlapSelected, slides }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div data-testid="carousel-multiple-step-page-label" class="wiki-storybook-item__label wiki-storybook-item__label--static">step="page" (columns=4) — selected: {{ pageSelected }}</div>
            <DesignComponent data-testid="carousel-multiple-step-page" v-model:selected="pageSelected" :list="slides" :columns="4" step="page" style="width: 100%; height: 240px;" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div data-testid="carousel-multiple-step-overlap-label" class="wiki-storybook-item__label wiki-storybook-item__label--static">step="overlap" (columns=4) — selected: {{ overlapSelected }}</div>
            <DesignComponent data-testid="carousel-multiple-step-overlap" v-model:selected="overlapSelected" :list="slides" :columns="4" step="overlap" style="width: 100%; height: 240px;" />
          </div>
        </div>
      `,
      play: `
await step('Advance page mode by full visible batch', async () => {
  const pageNextButton = canvasElement.querySelector('[data-testid="carousel-multiple-step-page"] .design-component__next')
  if (pageNextButton) {
    await userEvent.click(pageNextButton)
  }
  await expect(canvasElement.querySelector('[data-testid="carousel-multiple-step-page-label"]')).toHaveTextContent('selected: 5')
})
await step('Advance overlap mode so last visible becomes first', async () => {
  const overlapNextButton = canvasElement.querySelector('[data-testid="carousel-multiple-step-overlap"] .design-component__next')
  if (overlapNextButton) {
    await userEvent.click(overlapNextButton)
  }
  await expect(canvasElement.querySelector('[data-testid="carousel-multiple-step-overlap-label"]')).toHaveTextContent('selected: 4')
})
      `
    },
    {
      id: 'CarouselMultipleItemSizing',
      name: {
        en: 'Dynamic sizing (itemWidth and itemAuto)',
        ru: 'Динамический размер (itemWidth и itemAuto)'
      },
      setup: `
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=141', imageAttrs: { alt: 'Sizing 1' } },
        { image: 'https://picsum.photos/1200/700?random=142', imageAttrs: { alt: 'Sizing 2' } },
        { image: 'https://picsum.photos/1200/700?random=143', imageAttrs: { alt: 'Sizing 3' } },
        { image: 'https://picsum.photos/1200/700?random=144', imageAttrs: { alt: 'Sizing 4' } },
        { image: 'https://picsum.photos/1200/700?random=145', imageAttrs: { alt: 'Sizing 5' } },
        { image: 'https://picsum.photos/1200/700?random=146', imageAttrs: { alt: 'Sizing 6' } },
        { image: 'https://picsum.photos/1200/700?random=147', imageAttrs: { alt: 'Sizing 7' } },
        { image: 'https://picsum.photos/1200/700?random=148', imageAttrs: { alt: 'Sizing 8' } }
      ]
      const variableSlides = [
        { value: 'Compact', detail: { width: '160px' } },
        { value: 'Wide Banner Card', detail: { width: '320px' } },
        { value: 'Medium', detail: { width: '220px' } },
        { value: 'Extra Wide Feature', detail: { width: '360px' } },
        { value: 'Square', detail: { width: '190px' } },
        { value: 'Long Showcase', detail: { width: '300px' } }
      ]
      return { slides, variableSlides }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">itemWidth="240px"</div>
            <DesignComponent data-testid="carousel-multiple-item-width" :list="slides" item-width="240px" style="width: 100%; height: 240px;" />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">itemAuto (natural content width)</div>
            <DesignComponent data-testid="carousel-multiple-item-auto" :list="variableSlides" item-auto style="width: 100%; height: 140px;">
              <template #item="{ item }">
                <div class="wiki-storybook-card" :style="{ width: String(item.detail?.width ?? '200px'), height: '100%', boxSizing: 'border-box', padding: '16px' }">
                  {{ item.value }} ({{ item.detail?.width }})
                </div>
              </template>
            </DesignComponent>
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-item-width"]')).toBeInTheDocument()
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-item-auto"]')).toHaveClass('design-component--itemAuto')
      `
    },
    {
      id: 'CarouselMultipleLayout',
      name: {
        en: 'Orientation and control placement',
        ru: 'Ориентация и расположение элементов управления'
      },
      setup: `
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=151', imageAttrs: { alt: 'Layout 1' } },
        { image: 'https://picsum.photos/1200/700?random=152', imageAttrs: { alt: 'Layout 2' } },
        { image: 'https://picsum.photos/1200/700?random=153', imageAttrs: { alt: 'Layout 3' } },
        { image: 'https://picsum.photos/1200/700?random=154', imageAttrs: { alt: 'Layout 4' } },
        { image: 'https://picsum.photos/1200/700?random=155', imageAttrs: { alt: 'Layout 5' } },
        { image: 'https://picsum.photos/1200/700?random=156', imageAttrs: { alt: 'Layout 6' } }
      ]
      return { slides }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">arrows: top, pagination: inside</div>
            <DesignComponent
              data-testid="carousel-multiple-layout-top"
              :list="slides"
              :columns="3"
              arrows-position="top"
              pagination-position="inside"
              style="width: 100%; height: 280px;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">vertical (columns=2)</div>
            <DesignComponent
              data-testid="carousel-multiple-layout-vertical"
              :list="slides"
              :columns="2"
              vertical
              pagination-position="inside"
              style="width: 100%; height: 360px;"
            />
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-layout-top"]')).toHaveClass('design-component--arrowsPosition--top')
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-layout-top"]')).toHaveClass('design-component--paginationPosition--inside')
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-layout-vertical"]')).toHaveClass('design-component--vertical')
      `
    },
    {
      id: 'CarouselMultipleSlots',
      name: {
        en: 'Custom slots',
        ru: 'Кастомные слоты'
      },
      setup: `
      const slides = [
        { value: 'promo', index: 'promo' },
        { value: 'beta', image: 'https://picsum.photos/1200/700?random=158', imageAttrs: { alt: 'Fallback photo 1' } },
        { value: 'gamma', image: 'https://picsum.photos/1200/700?random=159', imageAttrs: { alt: 'Fallback photo 2' } },
        { value: 'cta', index: 'cta' },
        { value: 'epsilon', image: 'https://picsum.photos/1200/700?random=160', imageAttrs: { alt: 'Fallback photo 3' } }
      ]
      return { slides }
      `,
      template: `
        <DesignComponent
          data-testid="carousel-multiple-slots"
          :list="slides"
          :columns="3"
          arrows-position="bottom"
          :autoplay="5000"
          style="width: 100%; height: 260px;"
        >
          <template #promo="{ index, selected }">
            <div class="wiki-storybook-card" style="box-sizing: border-box; width: 100%; height: 100%; padding: 24px;">
              Named #promo (index {{ index }}, {{ selected ? 'active' : 'idle' }})
            </div>
          </template>
          <template #cta="{ index }">
            <div class="wiki-storybook-card" style="box-sizing: border-box; width: 100%; height: 100%; padding: 24px;">
              Named #cta (index {{ index }})
            </div>
          </template>
          <template #previous="{ disabled, onClick }">
            <button data-testid="carousel-multiple-slot-prev" class="wiki-storybook-button" :disabled="disabled" @click="onClick">Prev</button>
          </template>
          <template #next="{ disabled, onClick }">
            <button data-testid="carousel-multiple-slot-next" class="wiki-storybook-button" :disabled="disabled" @click="onClick">Next</button>
          </template>
          <template #autoplay="{ playing, onClick }">
            <button data-testid="carousel-multiple-slot-autoplay" class="wiki-storybook-button" @click="onClick">{{ playing ? 'Pause' : 'Play' }}</button>
          </template>
          <template #pagination="{ selected, count, set }">
            <div data-testid="carousel-multiple-slot-pagination" class="wiki-storybook-flex-align-center">
              <span>{{ selected }} / {{ count }}</span>
              <button v-for="page in count" :key="page" class="wiki-storybook-button" @click="set(page)">{{ page }}</button>
            </div>
          </template>
        </DesignComponent>
      `,
      play: `
const slotsRoot = canvasElement.querySelector('[data-testid="carousel-multiple-slots"]')
const slideElements = slotsRoot?.querySelectorAll('.design-component__item') ?? []
await expect(slideElements.length).toBe(5)
await expect(slideElements[0]).toHaveTextContent('Named #promo')
await expect(slideElements[3]).toHaveTextContent('Named #cta')
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-slot-autoplay"]')).toBeInTheDocument()
const nextButton = canvasElement.querySelector('[data-testid="carousel-multiple-slot-next"]')
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-slot-pagination"]')).toHaveTextContent('1 / 3')
if (nextButton) {
  await userEvent.click(nextButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-slot-pagination"]')).toHaveTextContent('2 / 3')
      `
    },
    {
      id: 'CarouselMultipleExposeApi',
      name: {
        en: 'Exposed API',
        ru: 'Публичное API (expose)'
      },
      setup: `
      const carouselReference = ref<CarouselMultipleExpose>()
      const exposeStatus = ref<string>('')
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=161', imageAttrs: { alt: 'Expose 1' } },
        { image: 'https://picsum.photos/1200/700?random=162', imageAttrs: { alt: 'Expose 2' } },
        { image: 'https://picsum.photos/1200/700?random=163', imageAttrs: { alt: 'Expose 3' } },
        { image: 'https://picsum.photos/1200/700?random=164', imageAttrs: { alt: 'Expose 4' } },
        { image: 'https://picsum.photos/1200/700?random=165', imageAttrs: { alt: 'Expose 5' } },
        { image: 'https://picsum.photos/1200/700?random=166', imageAttrs: { alt: 'Expose 6' } },
        { image: 'https://picsum.photos/1200/700?random=167', imageAttrs: { alt: 'Expose 7' } },
        { image: 'https://picsum.photos/1200/700?random=168', imageAttrs: { alt: 'Expose 8' } }
      ]
      const readStatus = () => {
        if (!carouselReference.value) {
          return
        }
        exposeStatus.value = carouselReference.value.getSelected() + '/' + carouselReference.value.getCount() + ':' + carouselReference.value.getVisibleCount()
      }
      const goNext = () => {
        carouselReference.value?.next()
        readStatus()
      }
      const goLast = () => {
        carouselReference.value?.last()
        readStatus()
      }
      const goFirst = () => {
        carouselReference.value?.first()
        readStatus()
      }
      return { carouselReference, exposeStatus, slides, readStatus, goNext, goLast, goFirst }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            ref="carouselReference"
            data-testid="carousel-multiple-expose"
            :list="slides"
            :columns="3"
            step="page"
            style="width: 100%; height: 280px;"
          />
          <div class="wiki-storybook-flex">
            <button data-testid="carousel-multiple-expose-next" class="wiki-storybook-button" @click="goNext">Next</button>
            <button data-testid="carousel-multiple-expose-last" class="wiki-storybook-button" @click="goLast">Last</button>
            <button data-testid="carousel-multiple-expose-first" class="wiki-storybook-button" @click="goFirst">First</button>
          </div>
          <output data-testid="carousel-multiple-expose-output">{{ exposeStatus }}</output>
        </div>
      `,
      play: `
const nextButton = canvasElement.querySelector('[data-testid="carousel-multiple-expose-next"]')
const lastButton = canvasElement.querySelector('[data-testid="carousel-multiple-expose-last"]')
const firstButton = canvasElement.querySelector('[data-testid="carousel-multiple-expose-first"]')
if (nextButton) {
  await userEvent.click(nextButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-expose-output"]')).toHaveTextContent('4/8:3')
if (lastButton) {
  await userEvent.click(lastButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-expose-output"]')).toHaveTextContent('6/8:3')
if (firstButton) {
  await userEvent.click(firstButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-multiple-expose-output"]')).toHaveTextContent('1/8:3')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor Props Only — NEVER in documentation)
    // =========================================================================
    {
      id: 'CarouselMultipleTestColumnsGapPeek',
      name: {
        en: 'Test: columns, gap, peek, itemWidth and itemAuto',
        ru: 'Тест: columns, gap, peek, itemWidth и itemAuto'
      },
      propsName: ['columns', 'gap', 'peek', 'itemWidth', 'itemAuto'],
      setup: `
      const slides = [
        { value: '1' },
        { value: '2' },
        { value: '3' },
        { value: '4' },
        { value: '5' }
      ]
      const fitting = slides.slice(0, 3)
      return { slides, fitting }
      `,
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent data-testid="cm-test-overflow-peek" :list="slides" :columns="3" :gap="20" :peek="40" />
          <DesignComponent data-testid="cm-test-string-peek" :list="slides" :columns="2" gap="12px" peek="32px" />
          <DesignComponent data-testid="cm-test-fit-peek" :list="fitting" :columns="3" peek />
          <DesignComponent data-testid="cm-test-item-width" :list="slides" item-width="200px" />
          <DesignComponent data-testid="cm-test-item-auto" :list="slides" item-auto peek />
        </div>
      `,
      play: `
const overflowElement = canvasElement.querySelector('[data-testid="cm-test-overflow-peek"]') as HTMLElement | null
await expect(overflowElement).toHaveClass('design-component--peek')
await expect(overflowElement?.style.getPropertyValue('--design-component-sys-columns')).toBe('3')
await expect(overflowElement?.style.getPropertyValue('--design-component-sys-gap')).toBe('20px')
await expect(overflowElement?.style.getPropertyValue('--design-component-sys-peek')).toBe('40px')
const stringPeekElement = canvasElement.querySelector('[data-testid="cm-test-string-peek"]') as HTMLElement | null
await expect(stringPeekElement).toHaveClass('design-component--peek')
await expect(stringPeekElement?.style.getPropertyValue('--design-component-sys-peek')).toBe('32px')
await expect(canvasElement.querySelector('[data-testid="cm-test-fit-peek"]')).not.toHaveClass('design-component--peek')
await expect(canvasElement.querySelector('[data-testid="cm-test-item-auto"]')).toHaveClass('design-component--itemAuto')
await expect(canvasElement.querySelector('[data-testid="cm-test-item-auto"]')).not.toHaveClass('design-component--peek')
      `
    },
    {
      id: 'CarouselMultipleTestStepModes',
      name: {
        en: 'Test: step numeric auto-cap, page and overlap',
        ru: 'Тест: числовой шаг с авто-ограничением, page и overlap'
      },
      propsName: ['step', 'columns'],
      setup: `
      const cappedSelected = ref(1)
      const slides = Array.from({ length: 10 }, (_item, index) => ({ value: String(index + 1) }))
      return { cappedSelected, slides }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <output data-testid="cm-test-step-capped-out">{{ cappedSelected }}</output>
          <DesignComponent data-testid="cm-test-step-capped" v-model:selected="cappedSelected" :list="slides" :columns="3" :step="10" />
        </div>
      `,
      play: `
await step('Cap numeric step 10 to visible count 3', async () => {
  const nextButton = canvasElement.querySelector('[data-testid="cm-test-step-capped"] .design-component__next')
  if (nextButton) {
    await userEvent.click(nextButton)
  }
  await expect(canvasElement.querySelector('[data-testid="cm-test-step-capped-out"]')).toHaveTextContent('4')
})
      `
    },
    {
      id: 'CarouselMultipleTestSnapAndAlign',
      name: {
        en: 'Test: Snap modes, alignment, bleed and smooth',
        ru: 'Тест: Режимы snap, выравнивание, bleed и smooth'
      },
      propsName: ['snap', 'snapAlign', 'snapStop', 'align', 'bleed', 'smooth'],
      setup: `
      const slides = [{ value: 'a' }, { value: 'b' }, { value: 'c' }, { value: 'd' }]
      return { slides }
      `,
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent data-testid="cm-snap-proximity" :list="slides" :columns="2" snap="proximity" snap-align="center" snap-stop="always" align="center" bleed :smooth="false" />
          <DesignComponent data-testid="cm-snap-none" :list="slides" :columns="2" snap="none" snap-align="end" align="start" />
        </div>
      `,
      play: `
const proximityElement = canvasElement.querySelector('[data-testid="cm-snap-proximity"]')
const noneElement = canvasElement.querySelector('[data-testid="cm-snap-none"]')
await expect(proximityElement).toHaveClass('design-component--snap--proximity')
await expect(proximityElement).toHaveClass('design-component--snapAlign--center')
await expect(proximityElement).toHaveClass('design-component--snapStop--always')
await expect(proximityElement).toHaveClass('design-component--align--center')
await expect(proximityElement).toHaveClass('design-component--bleed')
await expect(noneElement).toHaveClass('design-component--snap--none')
await expect(noneElement).toHaveClass('design-component--snapAlign--end')
await expect(noneElement).toHaveClass('design-component--align--start')
      `
    },
    {
      id: 'CarouselMultipleTestControlsAndVisibility',
      name: {
        en: 'Test: Control visibility, placements and forwarded attrs',
        ru: 'Тест: Видимость контролов, позиции и проброс атрибутов'
      },
      propsName: [
        'arrowsPosition',
        'paginationPosition',
        'showArrows',
        'hideDisabledArrows',
        'hideArrowsIfFit',
        'showPagination',
        'showAutoplayControl',
        'buttonPreviousAttrs',
        'buttonNextAttrs',
        'buttonAutoplayAttrs',
        'carouselPaginationAttrs',
        'carouselItemAttrs'
      ],
      setup: `
      const fittingSlides = [{ value: '1' }, { value: '2' }]
      const multipleSlides = [{ value: '1' }, { value: '2' }, { value: '3' }, { value: '4' }]
      return { fittingSlides, multipleSlides }
      `,
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent
            data-testid="cm-hidden-controls"
            :list="multipleSlides"
            :columns="2"
            :show-arrows="false"
            :show-pagination="false"
            autoplay
            :show-autoplay-control="false"
          />
          <DesignComponent
            data-testid="cm-hide-disabled"
            :list="multipleSlides"
            :columns="2"
            arrows-position="outside"
            pagination-position="top"
            hide-disabled-arrows
            :button-previous-attrs="{ 'data-custom': 'prev' }"
            :button-next-attrs="{ 'data-custom': 'next' }"
            :button-autoplay-attrs="{ 'data-custom': 'auto' }"
            :carousel-pagination-attrs="{ type: 'fraction' }"
            :carousel-item-attrs="{ 'data-item': 'custom' }"
            autoplay
          />
          <DesignComponent
            data-testid="cm-fit-hide-arrows"
            :list="fittingSlides"
            :columns="3"
            :hide-arrows-if-fit="true"
          />
        </div>
      `,
      play: `
const hiddenElement = canvasElement.querySelector('[data-testid="cm-hidden-controls"]')
await expect(hiddenElement?.querySelector('.design-component__previous')).toBeNull()
await expect(hiddenElement?.querySelector('.design-component__next')).toBeNull()
await expect(hiddenElement?.querySelector('.design-component__pagination')).toBeNull()
await expect(hiddenElement?.querySelector('.design-component__autoplay')).toBeNull()

const disabledElement = canvasElement.querySelector('[data-testid="cm-hide-disabled"]')
await expect(disabledElement).toHaveClass('design-component--arrowsPosition--outside')
await expect(disabledElement).toHaveClass('design-component--paginationPosition--top')
await expect(disabledElement?.querySelector('.design-component__previous')).toBeNull()
await expect(disabledElement?.querySelector('[data-custom="next"]')).toBeInTheDocument()
await expect(disabledElement?.querySelector('[data-custom="auto"]')).toBeInTheDocument()
await expect(disabledElement?.querySelector('[data-item="custom"]')).toBeInTheDocument()

const fitElement = canvasElement.querySelector('[data-testid="cm-fit-hide-arrows"]')
await expect(fitElement?.querySelector('.design-component__next')).toBeNull()
      `
    },
    {
      id: 'CarouselMultipleTestInteractionAndModes',
      name: {
        en: 'Test: Loop, drag, wheel, control=false, hideUnselected, tag, ARIA texts and autoplay options',
        ru: 'Тест: Loop, drag, wheel, control=false, hideUnselected, tag, тексты ARIA и параметры autoplay'
      },
      propsName: [
        'loop',
        'drag',
        'wheel',
        'control',
        'hideUnselected',
        'tag',
        'ariaLabel',
        'textCarousel',
        'textPrevious',
        'textNext',
        'textPause',
        'textPlay',
        'textPagination',
        'textSlide',
        'autoplayDelay',
        'autoplayDirection',
        'pauseOnHover',
        'pauseOnFocus',
        'pauseOnInteraction',
        'iconArrowLeft',
        'iconArrowRight',
        'iconArrowUp',
        'iconArrowDown',
        'iconPlay',
        'iconPause'
      ],
      setup: `
      const slides = [{ value: '1' }, { value: '2' }, { value: '3' }, { value: '4' }]
      return { slides }
      `,
      template: `
        <DesignComponent
          data-testid="cm-modes"
          :list="slides"
          :columns="2"
          tag="section"
          aria-label="Multi gallery"
          text-carousel="Gallery"
          text-previous="Back"
          text-next="Forward"
          text-pause="Hold"
          text-play="Run"
          text-pagination="Pages"
          text-slide="Item [index]"
          loop
          drag
          wheel
          :control="false"
          hide-unselected
          :autoplay="true"
          :autoplay-delay="5000"
          autoplay-direction="previous"
          :pause-on-hover="false"
          :pause-on-focus="false"
          pause-on-interaction
          icon-arrow-left="arrow_back"
          icon-arrow-right="arrow_forward"
          icon-arrow-up="arrow_upward"
          icon-arrow-down="arrow_downward"
          icon-play="play_circle"
          icon-pause="pause_circle"
        />
      `,
      play: `
const modesElement = canvasElement.querySelector('[data-testid="cm-modes"]')
await expect(modesElement?.tagName).toBe('SECTION')
await expect(modesElement).toHaveAttribute('aria-label', 'Multi gallery')
await expect(modesElement).toHaveClass('design-component--drag')
const previousButton = modesElement?.querySelector('.design-component__previous')
const nextButton = modesElement?.querySelector('.design-component__next')
await expect(previousButton).toHaveAttribute('aria-label', 'Back')
await expect(nextButton).toHaveAttribute('aria-label', 'Forward')
      `
    },
    {
      id: 'CarouselMultipleTestEventsAndDefaultSlot',
      name: {
        en: 'Test: Events payloads and default slot mode',
        ru: 'Тест: Данные событий и режим слота default'
      },
      propsName: ['selected'],
      setup: `
      const lastChange = ref<string>('')
      const lastScroll = ref<string>('')
      const onChange = (selected: number, detail: CarouselChangeDetail) => {
        lastChange.value = selected + ':' + detail.previous + ':' + detail.total + ':' + detail.visible
      }
      const onScroll = (detail: CarouselScrollDetail) => {
        lastScroll.value = String(detail.isStart)
      }
      return { lastChange, lastScroll, onChange, onScroll }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            data-testid="cm-events"
            :columns="2"
            :selected="1"
            @change="onChange"
            @scroll="onScroll"
          >
            <div class="wiki-storybook-card">Custom A</div>
            <div class="wiki-storybook-card">Custom B</div>
            <div class="wiki-storybook-card">Custom C</div>
            <div class="wiki-storybook-card">Custom D</div>
          </DesignComponent>
          <output data-testid="cm-change-output">{{ lastChange }}</output>
          <output data-testid="cm-scroll-output">{{ lastScroll }}</output>
        </div>
      `,
      play: `
const carouselElement = canvasElement.querySelector('[data-testid="cm-events"]')
const nextButton = carouselElement?.querySelector('.design-component__next')
if (nextButton) {
  await userEvent.click(nextButton)
}
await expect(canvasElement.querySelector('[data-testid="cm-change-output"]')).toHaveTextContent('2:1:4:2')
      `
    },
    {
      id: 'CarouselMultipleTestNamedSlotsAndDrag',
      name: {
        en: 'Test: Named item.index slots, prototype guard, no duplicate image and dragstart guard',
        ru: 'Тест: Именованные слоты item.index, защита прототипа, без дубля картинки и защита dragstart'
      },
      propsName: ['list', 'drag', 'columns'],
      setup: `
      const slides = [
        { value: 'promo', index: 'promo', image: 'https://picsum.photos/600/400?random=171' },
        { value: 'fallback', image: 'https://picsum.photos/600/400?random=172' },
        { value: 'blocked', index: '__proto__', image: 'https://picsum.photos/600/400?random=173' }
      ]
      return { slides }
      `,
      template: `
        <DesignComponent data-testid="cm-test-named-drag" :list="slides" :columns="3" drag style="width: 100%; height: 220px;">
          <template #promo="{ item }">
            <div data-testid="cm-test-promo-slot" class="wiki-storybook-card" style="width: 100%; height: 100%; padding: 12px;">
              <img data-testid="cm-test-drag-img" :src="String(item.image)" alt="Promo media" style="width: 48px; height: 32px; object-fit: cover;">
              <span>Promo: {{ item.value }}</span>
            </div>
          </template>
          <template #item="{ item }">
            <div data-testid="cm-test-item-fallback" class="wiki-storybook-card" style="width: 100%; height: 100%; padding: 12px;">
              Item: {{ item.value }}
            </div>
          </template>
        </DesignComponent>
      `,
      play: `
const rootElement = canvasElement.querySelector('[data-testid="cm-test-named-drag"]')
const slideItems = rootElement?.querySelectorAll('.design-component__item') ?? []
await expect(slideItems.length).toBe(3)
await expect(slideItems[0]).toHaveTextContent('Promo: promo')
await expect(slideItems[0]?.hasAttribute('index')).toBe(false)
await expect(slideItems[1]).toHaveTextContent('Item: fallback')
await expect(slideItems[2]).toHaveTextContent('Item: blocked')
const imageElement = canvasElement.querySelector('[data-testid="cm-test-drag-img"]')
if (imageElement) {
  const dragStartEvent = new Event('dragstart', { bubbles: true, cancelable: true })
  imageElement.dispatchEvent(dragStartEvent)
  await expect(dragStartEvent.defaultPrevented).toBe(true)
}
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'CarouselMultiple'} type={'carouselMultiple'}/>

<StorybookDescriptions componentName={'CarouselMultiple'} type={'basic'}/>
<Canvas of={Component.CarouselMultipleBasic}/>

<StorybookDescriptions componentName={'Value'} type={'v-model:selected'}/>
<Canvas of={Component.CarouselMultipleVModel}/>

<StorybookDescriptions componentName={'CarouselMultiple'} type={'peek'}/>
<Canvas of={Component.CarouselMultiplePeek}/>

<StorybookDescriptions componentName={'CarouselMultiple'} type={'step'}/>
<Canvas of={Component.CarouselMultipleStep}/>

<StorybookDescriptions componentName={'CarouselMultiple'} type={'itemSizing'}/>
<Canvas of={Component.CarouselMultipleItemSizing}/>

<StorybookDescriptions componentName={'CarouselMultiple'} type={'layout'}/>
<Canvas of={Component.CarouselMultipleLayout}/>
    `,
    events: `
<StorybookDescriptions componentName={'CarouselMultiple'} type={'event.change'}/>
<StorybookDescriptions componentName={'CarouselMultiple'} type={'event.reachStart'}/>
<StorybookDescriptions componentName={'CarouselMultiple'} type={'event.reachEnd'}/>
<StorybookDescriptions componentName={'CarouselMultiple'} type={'event.scroll'}/>
<StorybookDescriptions componentName={'CarouselMultiple'} type={'event.autoplayChange'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'CarouselMultiple'} type={'expose'}/>
<Canvas of={Component.CarouselMultipleExposeApi}/>
    `,
    slots: `
<StorybookDescriptions componentName={'CarouselMultiple'} type={'slots'}/>
<Canvas of={Component.CarouselMultipleSlots}/>
    `
  },
  ai: {
    description: `
Multi-slide carousel built on native CSS Grid and Scroll Snap.
Extends Carousel with columns, responsive itemWidth (px/rem/number), natural itemAuto sizing, conditional peek (shrinks only when total > columns), gap override, step modes (number auto-capped to visible, 'page', 'overlap'), reachable pagination stops, and automatic clamping on layout changes.
    `,
    render: `
<div :class="classDemo.item">
  <DesignComponent
    v-bind="args"
    :columns="3"
    peek
    :list="[
      { image: 'https://picsum.photos/1200/700?random=101', imageAttrs: { alt: 'Slide 1' } },
      { image: 'https://picsum.photos/1200/700?random=102', imageAttrs: { alt: 'Slide 2' } },
      { image: 'https://picsum.photos/1200/700?random=103', imageAttrs: { alt: 'Slide 3' } },
      { image: 'https://picsum.photos/1200/700?random=104', imageAttrs: { alt: 'Slide 4' } },
      { image: 'https://picsum.photos/1200/700?random=105', imageAttrs: { alt: 'Slide 5' } }
    ]"
    style="width: 100%; height: 260px;"
  />
</div>
    `
  }
}
