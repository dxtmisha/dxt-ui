import type { StorybookComponentsDescriptionItem } from '../../types/storybookTypes'

/**
 * Descriptions for Carousel component properties
 *
 * Описания свойств компонента Carousel
 */
export const wikiDescriptionsCarousel: StorybookComponentsDescriptionItem = {
  name: 'Carousel',
  description: {
    en: 'Single-slide carousel powered by native CSS Scroll Snap with navigation arrows, pagination, autoplay, desktop drag, keyboard controls, and WAI-ARIA semantics.',
    ru: 'Однослайдовая карусель на нативном CSS Scroll Snap со стрелками навигации, пагинацией, автовоспроизведением, перетаскиванием мышью, клавиатурным управлением и WAI-ARIA семантикой.'
  },
  possibilities: {
    en: [
      'native CSS Scroll Snap alignment and stop behavior (snap, snapAlign, snapStop)',
      'declarative list rendering and custom default slot composition (list, item, default)',
      'configurable horizontal and vertical layouts (vertical, bleed, align)',
      'customizable arrow and pagination placements (arrowsPosition, paginationPosition, hideDisabledArrows, hideArrowsIfFit)',
      'resumable autoplay with loop, direction, autoplayOnHover, and hover/focus/interaction pause rules',
      'desktop mouse drag-to-scroll (drag) and horizontal wheel scrolling (wheel)',
      'keyboard navigation with RTL, vertical, Home, End, and IME guards (control)',
      'localized labels via TextInclude and full imperative expose API'
    ],
    ru: [
      'нативное выравнивание и остановка CSS Scroll Snap (snap, snapAlign, snapStop)',
      'декларативный вывод из list и кастомная композиция через слот default',
      'настраиваемые горизонтальная и вертикальная ориентации (vertical, bleed, align)',
      'позиционирование стрелок и пагинации (arrowsPosition, paginationPosition, hideDisabledArrows, hideArrowsIfFit)',
      'возобновляемое автовоспроизведение с loop, направлением, autoplayOnHover и паузами при наведении/фокусе/взаимодействии',
      'перетаскивание мышью на десктопе (drag) и прокрутка колесом (wheel)',
      'клавиатурная навигация с учётом RTL, вертикали, Home, End и IME (control)',
      'локализация меток через TextInclude и полное императивное API (expose)'
    ]
  },
  import: [
    'import { ref } from \'vue\'',
    'import type { CarouselChangeDetail, CarouselExpose, CarouselScrollDetail } from \'@dxtmisha/constructor/Carousel\''
  ],
  render: `
    <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
      <DesignComponent v-bind="args" style="width: 100%; height: 360px;" />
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
      id: 'CarouselBasic',
      name: {
        en: 'Basic usage',
        ru: 'Базовое использование'
      },
      setup: `
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=1', imageAttrs: { alt: 'Slide 1' } },
        { image: 'https://picsum.photos/1200/700?random=2', imageAttrs: { alt: 'Slide 2' } },
        { image: 'https://picsum.photos/1200/700?random=3', imageAttrs: { alt: 'Slide 3' } },
        { image: 'https://picsum.photos/1200/700?random=4', imageAttrs: { alt: 'Slide 4' } },
        { image: 'https://picsum.photos/1200/700?random=5', imageAttrs: { alt: 'Slide 5' } },
        { image: 'https://picsum.photos/1200/700?random=6', imageAttrs: { alt: 'Slide 6' } }
      ]
      return { slides }
      `,
      template: `
        <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
          <DesignComponent data-testid="carousel-basic" :list="slides" style="width: 100%; height: 360px;" />
        </div>
      `,
      play: `
const carouselElement = canvasElement.querySelector('[data-testid="carousel-basic"]')
await expect(carouselElement).toBeInTheDocument()
await expect(carouselElement).toHaveAttribute('role', 'region')
const slides = carouselElement?.querySelectorAll('.design-component__item') ?? []
await expect(slides.length).toBe(6)
const nextButton = carouselElement?.querySelector('.design-component__next')
await expect(nextButton).toBeInTheDocument()
      `
    },
    {
      id: 'CarouselVModel',
      name: {
        en: 'Two-way binding (v-model:selected)',
        ru: 'Двусторонняя привязка (v-model:selected)'
      },
      setup: `
      const selected = ref(1)
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=11', imageAttrs: { alt: 'Slide 1' } },
        { image: 'https://picsum.photos/1200/700?random=12', imageAttrs: { alt: 'Slide 2' } },
        { image: 'https://picsum.photos/1200/700?random=13', imageAttrs: { alt: 'Slide 3' } },
        { image: 'https://picsum.photos/1200/700?random=14', imageAttrs: { alt: 'Slide 4' } },
        { image: 'https://picsum.photos/1200/700?random=15', imageAttrs: { alt: 'Slide 5' } }
      ]
      return { selected, slides }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <div class="wiki-storybook-flex-align-center">
            <span data-testid="carousel-vmodel-value">Selected: <strong>{{ selected }}</strong></span>
            <button data-testid="carousel-go-1" class="wiki-storybook-button" @click="selected = 1">Slide 1</button>
            <button data-testid="carousel-go-2" class="wiki-storybook-button" @click="selected = 2">Slide 2</button>
            <button data-testid="carousel-go-3" class="wiki-storybook-button" @click="selected = 3">Slide 3</button>
            <button data-testid="carousel-go-4" class="wiki-storybook-button" @click="selected = 4">Slide 4</button>
            <button data-testid="carousel-go-5" class="wiki-storybook-button" @click="selected = 5">Slide 5</button>
          </div>
          <DesignComponent data-testid="carousel-vmodel" v-model:selected="selected" :list="slides" style="width: 100%; height: 340px;" />
        </div>
      `,
      play: `
const slideTwoButton = canvasElement.querySelector('[data-testid="carousel-go-2"]')
if (slideTwoButton) {
  await userEvent.click(slideTwoButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-vmodel-value"]')).toHaveTextContent('Selected: 2')
const nextButton = canvasElement.querySelector('[data-testid="carousel-vmodel"] .design-component__next')
if (nextButton) {
  await userEvent.click(nextButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-vmodel-value"]')).toHaveTextContent('Selected: 3')
      `
    },
    {
      id: 'CarouselLayout',
      name: {
        en: 'Orientation and control placement',
        ru: 'Ориентация и расположение элементов управления'
      },
      setup: `
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=21', imageAttrs: { alt: 'Layout 1' } },
        { image: 'https://picsum.photos/1200/700?random=22', imageAttrs: { alt: 'Layout 2' } },
        { image: 'https://picsum.photos/1200/700?random=23', imageAttrs: { alt: 'Layout 3' } },
        { image: 'https://picsum.photos/1200/700?random=24', imageAttrs: { alt: 'Layout 4' } },
        { image: 'https://picsum.photos/1200/700?random=25', imageAttrs: { alt: 'Layout 5' } }
      ]
      return { slides }
      `,
      template: `
        <div class="wiki-storybook-group wiki-storybook-group--gapX2">
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">arrows: top, pagination: inside</div>
            <DesignComponent
              data-testid="carousel-layout-top"
              :list="slides"
              arrows-position="top"
              pagination-position="inside"
              style="width: 100%; height: 320px;"
            />
          </div>
          <div class="wiki-storybook-item wiki-storybook-item--auto wiki-storybook-item--padding">
            <div class="wiki-storybook-item__label wiki-storybook-item__label--static">vertical</div>
            <DesignComponent
              data-testid="carousel-layout-vertical"
              :list="slides"
              vertical
              pagination-position="inside"
              style="width: 100%; height: 320px;"
            />
          </div>
        </div>
      `,
      play: `
await expect(canvasElement.querySelector('[data-testid="carousel-layout-top"]')).toHaveClass('design-component--arrowsPosition--top')
await expect(canvasElement.querySelector('[data-testid="carousel-layout-top"]')).toHaveClass('design-component--paginationPosition--inside')
await expect(canvasElement.querySelector('[data-testid="carousel-layout-vertical"]')).toHaveClass('design-component--vertical')
      `
    },
    {
      id: 'CarouselAutoplay',
      name: {
        en: 'Autoplay and loop',
        ru: 'Автовоспроизведение и зацикливание'
      },
      setup: `
      const isPlayingState = ref<boolean>(false)
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=31', imageAttrs: { alt: 'Auto 1' } },
        { image: 'https://picsum.photos/1200/700?random=32', imageAttrs: { alt: 'Auto 2' } },
        { image: 'https://picsum.photos/1200/700?random=33', imageAttrs: { alt: 'Auto 3' } },
        { image: 'https://picsum.photos/1200/700?random=34', imageAttrs: { alt: 'Auto 4' } },
        { image: 'https://picsum.photos/1200/700?random=35', imageAttrs: { alt: 'Auto 5' } }
      ]
      const onAutoplayChange = (playing: boolean) => {
        isPlayingState.value = playing
      }
      return { isPlayingState, slides, onAutoplayChange }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <output data-testid="carousel-autoplay-state">Playing: {{ isPlayingState }}</output>
          <DesignComponent
            data-testid="carousel-autoplay"
            :list="slides"
            :autoplay="4000"
            loop
            show-autoplay-control
            @autoplay-change="onAutoplayChange"
            style="width: 100%; height: 340px;"
          />
        </div>
      `,
      play: `
const autoplayButton = canvasElement.querySelector('[data-testid="carousel-autoplay"] .design-component__autoplay')
await expect(autoplayButton).toBeInTheDocument()
if (autoplayButton) {
  await userEvent.click(autoplayButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-autoplay-state"]')).toHaveTextContent('Playing:')
      `
    },
    {
      id: 'CarouselSlots',
      name: {
        en: 'Custom slots',
        ru: 'Кастомные слоты'
      },
      setup: `
      const slides = [
        { value: 'alpha' },
        { value: 'beta' },
        { value: 'gamma' }
      ]
      return { slides }
      `,
      template: `
        <DesignComponent
          data-testid="carousel-slots"
          :list="slides"
          arrows-position="bottom"
          style="width: 100%;"
        >
          <template #item="{ item, index, selected }">
            <div class="wiki-storybook-card" style="box-sizing: border-box; width: 100%; padding: 24px;">
              Slide {{ index + 1 }}: {{ item.value }} ({{ selected ? 'active' : 'idle' }})
            </div>
          </template>
          <template #previous="{ disabled, onClick }">
            <button data-testid="carousel-slot-prev" class="wiki-storybook-button" :disabled="disabled" @click="onClick">Prev</button>
          </template>
          <template #next="{ disabled, onClick }">
            <button data-testid="carousel-slot-next" class="wiki-storybook-button" :disabled="disabled" @click="onClick">Next</button>
          </template>
          <template #pagination="{ selected, count, set }">
            <div data-testid="carousel-slot-pagination" class="wiki-storybook-flex-align-center">
              <span>{{ selected }} / {{ count }}</span>
              <button v-for="page in count" :key="page" class="wiki-storybook-button" @click="set(page)">{{ page }}</button>
            </div>
          </template>
        </DesignComponent>
      `,
      play: `
const nextButton = canvasElement.querySelector('[data-testid="carousel-slot-next"]')
await expect(canvasElement.querySelector('[data-testid="carousel-slot-pagination"]')).toHaveTextContent('1 / 3')
if (nextButton) {
  await userEvent.click(nextButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-slot-pagination"]')).toHaveTextContent('2 / 3')
      `
    },
    {
      id: 'CarouselExposeApi',
      name: {
        en: 'Exposed API',
        ru: 'Публичное API (expose)'
      },
      setup: `
      const carouselReference = ref<CarouselExpose>()
      const exposeStatus = ref<string>('')
      const slides = [
        { image: 'https://picsum.photos/1200/700?random=41', imageAttrs: { alt: 'Expose 1' } },
        { image: 'https://picsum.photos/1200/700?random=42', imageAttrs: { alt: 'Expose 2' } },
        { image: 'https://picsum.photos/1200/700?random=43', imageAttrs: { alt: 'Expose 3' } },
        { image: 'https://picsum.photos/1200/700?random=44', imageAttrs: { alt: 'Expose 4' } },
        { image: 'https://picsum.photos/1200/700?random=45', imageAttrs: { alt: 'Expose 5' } }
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
      const goSecond = () => {
        carouselReference.value?.set(2, 'auto')
        readStatus()
      }
      return { carouselReference, exposeStatus, slides, readStatus, goNext, goLast, goFirst, goSecond }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            ref="carouselReference"
            data-testid="carousel-expose"
            :list="slides"
            style="width: 100%; height: 340px;"
          />
          <div class="wiki-storybook-flex">
            <button data-testid="carousel-expose-next" class="wiki-storybook-button" @click="goNext">Next</button>
            <button data-testid="carousel-expose-last" class="wiki-storybook-button" @click="goLast">Last</button>
            <button data-testid="carousel-expose-first" class="wiki-storybook-button" @click="goFirst">First</button>
            <button data-testid="carousel-expose-set2" class="wiki-storybook-button" @click="goSecond">Set 2</button>
          </div>
          <output data-testid="carousel-expose-output">{{ exposeStatus }}</output>
        </div>
      `,
      play: `
const nextButton = canvasElement.querySelector('[data-testid="carousel-expose-next"]')
const lastButton = canvasElement.querySelector('[data-testid="carousel-expose-last"]')
const firstButton = canvasElement.querySelector('[data-testid="carousel-expose-first"]')
const setTwoButton = canvasElement.querySelector('[data-testid="carousel-expose-set2"]')
if (nextButton) {
  await userEvent.click(nextButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-expose-output"]')).toHaveTextContent('2/5:1')
if (lastButton) {
  await userEvent.click(lastButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-expose-output"]')).toHaveTextContent('5/5:1')
if (firstButton) {
  await userEvent.click(firstButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-expose-output"]')).toHaveTextContent('1/5:1')
if (setTwoButton) {
  await userEvent.click(setTwoButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-expose-output"]')).toHaveTextContent('2/5:1')
      `
    },

    // =========================================================================
    // TIER 2: TEST STORIES (Constructor Props Only — NEVER in documentation)
    // =========================================================================
    {
      id: 'CarouselTestSnapAndAlign',
      name: {
        en: 'Test: Snap modes, alignment, bleed and smooth',
        ru: 'Тест: Режимы snap, выравнивание, bleed и smooth'
      },
      propsName: ['snap', 'snapAlign', 'snapStop', 'align', 'bleed', 'smooth'],
      setup: `
      const slides = [
        { value: 'a' },
        { value: 'b' }
      ]
      return { slides }
      `,
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent data-testid="carousel-snap-proximity" :list="slides" snap="proximity" snap-align="center" snap-stop="always" align="center" bleed :smooth="false" />
          <DesignComponent data-testid="carousel-snap-none" :list="slides" snap="none" snap-align="end" align="start" />
        </div>
      `,
      play: `
const proximityElement = canvasElement.querySelector('[data-testid="carousel-snap-proximity"]')
const noneElement = canvasElement.querySelector('[data-testid="carousel-snap-none"]')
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
      id: 'CarouselTestControlsAndVisibility',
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
      const singleSlide = [{ value: 'only' }]
      const multipleSlides = [{ value: '1' }, { value: '2' }]
      return { singleSlide, multipleSlides }
      `,
      template: `
        <div class="wiki-storybook-group">
          <DesignComponent
            data-testid="carousel-hidden-controls"
            :list="multipleSlides"
            :show-arrows="false"
            :show-pagination="false"
            autoplay
            :show-autoplay-control="false"
          />
          <DesignComponent
            data-testid="carousel-hide-disabled"
            :list="multipleSlides"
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
            data-testid="carousel-single-fit"
            :list="singleSlide"
            :hide-arrows-if-fit="true"
          />
        </div>
      `,
      play: `
const hiddenElement = canvasElement.querySelector('[data-testid="carousel-hidden-controls"]')
await expect(hiddenElement?.querySelector('.design-component__previous')).toBeNull()
await expect(hiddenElement?.querySelector('.design-component__next')).toBeNull()
await expect(hiddenElement?.querySelector('.design-component__pagination')).toBeNull()
await expect(hiddenElement?.querySelector('.design-component__autoplay')).toBeNull()

const disabledElement = canvasElement.querySelector('[data-testid="carousel-hide-disabled"]')
await expect(disabledElement).toHaveClass('design-component--arrowsPosition--outside')
await expect(disabledElement).toHaveClass('design-component--paginationPosition--top')
await expect(disabledElement?.querySelector('.design-component__previous')).toBeNull()
await expect(disabledElement?.querySelector('[data-custom="next"]')).toBeInTheDocument()
await expect(disabledElement?.querySelector('[data-custom="auto"]')).toBeInTheDocument()
await expect(disabledElement?.querySelector('[data-item="custom"]')).toBeInTheDocument()

const singleElement = canvasElement.querySelector('[data-testid="carousel-single-fit"]')
await expect(singleElement?.querySelector('.design-component__next')).toBeNull()
      `
    },
    {
      id: 'CarouselTestInteractionAndModes',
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
      const slides = [{ value: '1' }, { value: '2' }, { value: '3' }]
      return { slides }
      `,
      template: `
        <DesignComponent
          data-testid="carousel-modes"
          :list="slides"
          tag="section"
          aria-label="Custom gallery"
          text-carousel="Gallery"
          text-previous="Back"
          text-next="Forward"
          text-pause="Hold"
          text-play="Run"
          text-pagination="Slides"
          text-slide="Item [index]"
          loop
          drag
          wheel
          :control="false"
          hide-unselected
          :autoplay="true"
          :autoplay-delay="6000"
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
const modesElement = canvasElement.querySelector('[data-testid="carousel-modes"]')
await expect(modesElement?.tagName).toBe('SECTION')
await expect(modesElement).toHaveAttribute('aria-label', 'Custom gallery')
await expect(modesElement).toHaveClass('design-component--drag')
const previousButton = modesElement?.querySelector('.design-component__previous')
const nextButton = modesElement?.querySelector('.design-component__next')
await expect(previousButton).toHaveAttribute('aria-label', 'Back')
await expect(nextButton).toHaveAttribute('aria-label', 'Forward')
const slideItems = modesElement?.querySelectorAll('.design-component__item') ?? []
await expect(slideItems[1]).toHaveAttribute('aria-hidden', 'true')
await expect(slideItems[1]).toHaveAttribute('inert')
      `
    },
    {
      id: 'CarouselTestEventsAndDefaultSlot',
      name: {
        en: 'Test: Events payloads and default slot mode',
        ru: 'Тест: Данные событий и режим слота default'
      },
      propsName: ['selected'],
      setup: `
      const lastChange = ref<string>('')
      const lastScroll = ref<string>('')
      const onChange = (selected: number, detail: CarouselChangeDetail) => {
        lastChange.value = selected + ':' + detail.previous + ':' + detail.total
      }
      const onScroll = (detail: CarouselScrollDetail) => {
        lastScroll.value = String(detail.isStart)
      }
      return { lastChange, lastScroll, onChange, onScroll }
      `,
      template: `
        <div class="wiki-storybook-flex-column">
          <DesignComponent
            data-testid="carousel-events"
            :selected="2"
            @change="onChange"
            @scroll="onScroll"
          >
            <div class="wiki-storybook-card">Custom A</div>
            <div class="wiki-storybook-card">Custom B</div>
            <div class="wiki-storybook-card">Custom C</div>
          </DesignComponent>
          <output data-testid="carousel-change-output">{{ lastChange }}</output>
          <output data-testid="carousel-scroll-output">{{ lastScroll }}</output>
        </div>
      `,
      play: `
const carouselElement = canvasElement.querySelector('[data-testid="carousel-events"]')
const nextButton = carouselElement?.querySelector('.design-component__next')
if (nextButton) {
  await userEvent.click(nextButton)
}
await expect(canvasElement.querySelector('[data-testid="carousel-change-output"]')).toHaveTextContent('3:2:3')
      `
    }
  ],
  documentation: {
    body: `
<StorybookDescriptions componentName={'Carousel'} type={'carousel'}/>

<StorybookDescriptions componentName={'Carousel'} type={'basic'}/>
<Canvas of={Component.CarouselBasic}/>

<StorybookDescriptions componentName={'Value'} type={'v-model:selected'}/>
<Canvas of={Component.CarouselVModel}/>

<StorybookDescriptions componentName={'Carousel'} type={'layout'}/>
<Canvas of={Component.CarouselLayout}/>

<StorybookDescriptions componentName={'Carousel'} type={'autoplay'}/>
<Canvas of={Component.CarouselAutoplay}/>
    `,
    events: `
<StorybookDescriptions componentName={'Carousel'} type={'event.change'}/>
<StorybookDescriptions componentName={'Carousel'} type={'event.reachStart'}/>
<StorybookDescriptions componentName={'Carousel'} type={'event.reachEnd'}/>
<StorybookDescriptions componentName={'Carousel'} type={'event.scroll'}/>
<StorybookDescriptions componentName={'Carousel'} type={'event.autoplayChange'}/>
    `,
    expose: `
<StorybookDescriptions componentName={'Carousel'} type={'expose'}/>
<Canvas of={Component.CarouselExposeApi}/>
    `,
    slots: `
<StorybookDescriptions componentName={'Carousel'} type={'slots'}/>
<Canvas of={Component.CarouselSlots}/>
    `
  },
  ai: {
    description: `
Single-slide carousel built on native CSS Scroll Snap.
Supports declarative list items (CarouselItem) or default slot composition, v-model:selected, loop, resumable autoplay with hover/focus/interaction/visibility/reduced-motion handling, desktop pointer drag, wheel scrolling, keyboard navigation (Arrow keys, Home, End, RTL/vertical aware), configurable arrowsPosition/paginationPosition, custom slots (default, item, previous, next, autoplay, pagination), and full imperative expose API.
    `,
    render: `
<div :class="classDemo.item">
  <DesignComponent v-bind="args" :list="[{ value: 1 }, { value: 2 }, { value: 3 }]"/>
</div>
    `
  }
}
