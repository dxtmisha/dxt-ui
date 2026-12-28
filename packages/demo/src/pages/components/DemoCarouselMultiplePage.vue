<script setup lang="ts">
import { computed, nextTick, ref } from 'vue'
import type { EventClickValue } from '@dxtmisha/constructor'
import type {
  CarouselChangeDetail,
  CarouselScrollDetail
} from '@dxtmisha/constructor/Carousel'
import type { CarouselItemListItem } from '@dxtmisha/constructor/CarouselItem'
import type {
  CarouselMultipleExpose,
  CarouselMultipleStep
} from '@dxtmisha/constructor/CarouselMultiple'
import type { CarouselMultipleProps } from '@dxtmisha/d1/D1CarouselMultiple'
import { useDemoEvent } from '../../composables/useDemoEvent'
import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

interface ProductCardDetail {
  badge: string
  category: string
  title: string
  rating: string
  price: string
  oldPrice?: string
}

const createSlides = (count: number, prefix: string = 'Card', seedOffset: number = 0): CarouselItemListItem[] => {
  return Array.from({ length: count }, (_item, index) => {
    const number = index + 1
    const seed = seedOffset + number
    return {
      key: `${prefix}-${number}`,
      value: `${prefix.toLowerCase()}-${number}`,
      image: `https://picsum.photos/1200/700?random=${seed}`,
      imageAttrs: {
        alt: `${prefix} ${number}`
      }
    }
  })
}

const tenSlides = createSlides(10, 'Card', 200)
const eightSlides = createSlides(8, 'Gallery', 220)
const sixSlides = createSlides(6, 'Vertical', 240)
const namedSlotSlides: CarouselItemListItem[] = [
  { key: 'named-1', value: 'promo', index: 'promo' },
  ...createSlides(2, 'Photo', 245),
  { key: 'named-4', value: 'cta', index: 'cta' },
  ...createSlides(2, 'Photo', 250)
]
const twelveSlides = createSlides(12, 'Stress', 260)
const twoSlides = createSlides(2, 'Fit', 280)
const emptySlides: CarouselItemListItem[] = []

// 1b. Real-world E-Commerce Product Cards & Mixed Named-Slot Campaign Feed
const productCards: (CarouselItemListItem & { detail: ProductCardDetail })[] = [
  {
    key: 'prod-1',
    value: 'alpine-shell',
    image: 'https://picsum.photos/800/600?random=401',
    detail: {
      badge: 'BESTSELLER',
      category: 'Outerwear',
      title: 'Alpine 3L Shell Jacket',
      rating: '4.9 ★ (214)',
      price: '$249',
      oldPrice: '$320'
    }
  },
  {
    key: 'prod-2',
    value: 'studio-anc',
    image: 'https://picsum.photos/800/600?random=402',
    detail: {
      badge: '-30% OFF',
      category: 'Audio',
      title: 'Studio ANC Headphones',
      rating: '4.8 ★ (168)',
      price: '$189',
      oldPrice: '$270'
    }
  },
  {
    key: 'prod-3',
    value: 'carbon-tripod',
    image: 'https://picsum.photos/800/600?random=403',
    detail: {
      badge: 'NEW DROP',
      category: 'Photography',
      title: 'Travel Carbon Tripod',
      rating: '4.9 ★ (92)',
      price: '$159'
    }
  },
  {
    key: 'prod-4',
    value: 'desk-dock',
    image: 'https://picsum.photos/800/600?random=404',
    detail: {
      badge: 'LIMITED',
      category: 'Workspace',
      title: 'Thunderbolt 4 Pro Dock',
      rating: '4.7 ★ (131)',
      price: '$219',
      oldPrice: '$269'
    }
  },
  {
    key: 'prod-5',
    value: 'trail-pack',
    image: 'https://picsum.photos/800/600?random=405',
    detail: {
      badge: 'ECO LINE',
      category: 'Bags',
      title: 'Ultralight 28L Daypack',
      rating: '4.8 ★ (84)',
      price: '$129'
    }
  },
  {
    key: 'prod-6',
    value: 'ceramic-mug',
    image: 'https://picsum.photos/800/600?random=406',
    detail: {
      badge: 'TOP RATED',
      category: 'Lifestyle',
      title: 'Insulated Camp Tumbler',
      rating: '5.0 ★ (305)',
      price: '$38'
    }
  }
]

const mixedFeedSlides: CarouselItemListItem[] = [
  { key: 'mix-flash', value: 'flash-deal', index: 'flash-deal' },
  {
    key: 'mix-photo-1',
    value: 'lookbook-1',
    image: 'https://picsum.photos/800/600?random=411',
    imageAttrs: { alt: 'Editorial photo 1' }
  },
  {
    key: 'mix-photo-2',
    value: 'lookbook-2',
    image: 'https://picsum.photos/800/600?random=412',
    imageAttrs: { alt: 'Editorial photo 2' }
  },
  { key: 'mix-vip', value: 'vip-pass', index: 'vip-pass' },
  {
    key: 'mix-photo-3',
    value: 'lookbook-3',
    image: 'https://picsum.photos/800/600?random=413',
    imageAttrs: { alt: 'Editorial photo 3' }
  },
  {
    key: 'mix-photo-4',
    value: 'lookbook-4',
    image: 'https://picsum.photos/800/600?random=414',
    imageAttrs: { alt: 'Editorial photo 4' }
  }
]

const cartItems = ref<string[]>([])
const savedItems = ref<string[]>([])
const commerceAction = ref<string>('Click Add to Cart, Save, or Promo Copy')
const copiedCode = ref<string>('')

const addToCart = (title: string): void => {
  cartItems.value = [...cartItems.value, title]
  commerceAction.value = `Added to cart: ${title} (${cartItems.value.length})`
  appendLog('cartAdd', { title, total: cartItems.value.length })
}

const toggleSaved = (key: string, title: string): void => {
  if (savedItems.value.includes(key)) {
    savedItems.value = savedItems.value.filter(entry => entry !== key)
    commerceAction.value = `Removed from wishlist: ${title}`
  } else {
    savedItems.value = [...savedItems.value, key]
    commerceAction.value = `Saved to wishlist: ${title}`
  }
  appendLog('wishlistToggle', { key, saved: savedItems.value.includes(key) })
}

const copyDealCode = (code: string): void => {
  copiedCode.value = code
  commerceAction.value = `Copied code: ${code}`
  appendLog('promoCopy', { code })
}

const variableSlides: CarouselItemListItem[] = [
  { key: 'var-1', value: 'Compact', detail: { width: '180px', background: '#0f766e' } },
  { key: 'var-2', value: 'Wide Showcase Card', detail: { width: '340px', background: '#1e40af' } },
  { key: 'var-3', value: 'Medium Tile', detail: { width: '240px', background: '#334155' } },
  { key: 'var-4', value: 'Extra Wide Highlight', detail: { width: '380px', background: '#6d28d9' } },
  { key: 'var-5', value: 'Square Box', detail: { width: '200px', background: '#9a3412' } },
  { key: 'var-6', value: 'Editorial Banner', detail: { width: '310px', background: '#0f766e' } },
  { key: 'var-7', value: 'Narrow Chip', detail: { width: '160px', background: '#1e40af' } }
]

const arrowsPositions: NonNullable<CarouselMultipleProps['arrowsPosition']>[] = ['inside', 'outside', 'top', 'bottom']
const paginationPositions: NonNullable<CarouselMultipleProps['paginationPosition']>[] = ['outside', 'inside', 'top']
const paginationTypes = ['bullet', 'dot', 'line', 'fraction', 'progressbar'] as const
const snapModes: NonNullable<CarouselMultipleProps['snap']>[] = ['mandatory', 'proximity', 'none']
const snapAlignModes: NonNullable<CarouselMultipleProps['snapAlign']>[] = ['start', 'center', 'end', 'none']
const alignModes: NonNullable<CarouselMultipleProps['align']>[] = ['stretch', 'start', 'center', 'end']
const paletteList: NonNullable<CarouselMultipleProps['palette']>[] = ['blue', 'emerald', 'rose', 'violet', 'amber']

const { eventName, onEvent } = useDemoEvent()
const eventLog = ref<string[]>([])

const appendLog = (name: string, payload: unknown): void => {
  const serialized = JSON.stringify(payload)
  onEvent(name, payload)
  eventLog.value = [`${name}: ${serialized}`, ...eventLog.value].slice(0, 16)
}

const clearLog = (): void => {
  eventLog.value = []
}

// 1. Basic & reactive columns + v-model:selected
const basicColumns = ref<number>(3)
const selectedBasic = ref<number>(1)

// 2. Conditional peek
const peekMode = ref<boolean | number | string>(true)
const peekThresholdCount = ref<number>(3)
const peekThresholdSlides = computed<CarouselItemListItem[]>(() => createSlides(peekThresholdCount.value, 'Peek', 300))

// 3. Step modes
const stepMode = ref<CarouselMultipleStep>('page')
const selectedStep = ref<number>(1)
const stepTrace = ref<number[]>([1])
const stepReference = ref<CarouselMultipleExpose | null>(null)
const handleStepChange = (selected: number): void => {
  stepTrace.value = [...stepTrace.value, selected].slice(-8)
}

// 4. Responsive itemWidth, gap, and itemAuto
const itemWidthValue = ref<string>('240px')
const customGapValue = ref<number>(16)

// 4b. Dynamic collection mutations (add / remove / shuffle / clear / reset)
let dynamicSlideCounter = 8
const dynamicSlides = ref<CarouselItemListItem[]>(createSlides(8, 'Dyn', 340))
const selectedDynamic = ref<number>(1)

const addDynamicSlide = (): void => {
  dynamicSlideCounter += 1
  dynamicSlides.value = [
    ...dynamicSlides.value,
    {
      key: `dyn-${dynamicSlideCounter}`,
      value: `dyn-${dynamicSlideCounter}`,
      image: `https://picsum.photos/1200/700?random=${340 + dynamicSlideCounter}`,
      imageAttrs: { alt: `Dynamic ${dynamicSlideCounter}` }
    }
  ]
}

const removeDynamicSlide = (): void => {
  dynamicSlides.value = dynamicSlides.value.slice(0, -1)
}

const reverseDynamicSlides = (): void => {
  dynamicSlides.value = [...dynamicSlides.value].reverse()
}

const clearDynamicSlides = (): void => {
  dynamicSlides.value = []
}

const resetDynamicSlides = (): void => {
  dynamicSlideCounter = 8
  dynamicSlides.value = createSlides(8, 'Dyn', 340)
  selectedDynamic.value = 1
}

// 5. Controls visibility & placement
const arrowsPosition = ref<NonNullable<CarouselMultipleProps['arrowsPosition']>>('inside')
const paginationPosition = ref<NonNullable<CarouselMultipleProps['paginationPosition']>>('outside')
const showArrows = ref<boolean>(true)
const hideDisabledArrows = ref<boolean>(false)
const hideArrowsIfFit = ref<boolean>(true)
const showPagination = ref<boolean>(true)
const showAutoplayControl = ref<boolean>(true)
const controlsLoop = ref<boolean>(false)
const controlsAutoplay = ref<boolean>(false)

// 5b. Pagination types (carouselPaginationAttrs)
const selectedPaginationType = ref<typeof paginationTypes[number]>('bullet')
const paginationDynamicMode = ref<boolean>(false)

// 6. Snap, align, bleed & smooth
const selectedSnap = ref<NonNullable<CarouselMultipleProps['snap']>>('mandatory')
const selectedSnapAlign = ref<NonNullable<CarouselMultipleProps['snapAlign']>>('start')
const selectedSnapStop = ref<'normal' | 'always'>('normal')
const selectedAlign = ref<NonNullable<CarouselMultipleProps['align']>>('stretch')
const isBleed = ref<boolean>(false)
const isSmooth = ref<boolean>(true)
const alignHeights = [104, 184, 132, 160, 112, 176]

// 7. Autoplay & loop
const autoplayEnabled = ref<boolean>(false)
const autoplayOnHover = ref<boolean>(false)
const autoplayDirection = ref<'next' | 'previous'>('next')
const pauseOnHover = ref<boolean>(true)
const pauseOnFocus = ref<boolean>(true)
const pauseOnInteraction = ref<boolean>(false)
const autoplayPlaying = ref<boolean>(false)

// 10. Default slot state
const selectedDefaultSlot = ref<number>(1)

// 11. Expose API & Event log
const exposeReference = ref<CarouselMultipleExpose | null>(null)
const selectedExpose = ref<number>(1)
const exposeStatus = ref<string>('Click any control to inspect exposed API')
const clickableExposeSlides: CarouselItemListItem[] = createSlides(10, 'Click', 200).map(item => ({
  ...item,
  click: true
}))

const readExposeStatus = async (): Promise<void> => {
  await nextTick()
  if (!exposeReference.value) {
    return
  }

  exposeStatus.value = JSON.stringify({
    selected: exposeReference.value.getSelected(),
    count: exposeReference.value.getCount(),
    visibleCount: exposeReference.value.getVisibleCount(),
    isPlaying: exposeReference.value.isPlaying(),
    isStart: exposeReference.value.isStart(),
    isEnd: exposeReference.value.isEnd()
  })
}

const callExpose = async (action: () => void): Promise<void> => {
  action()
  await readExposeStatus()
}

// 12. Accessibility
const a11yHideUnselected = ref<boolean>(true)
const a11yControl = ref<boolean>(true)

// 13. Palette, Dark Mode & RTL
const selectedPalette = ref<NonNullable<CarouselMultipleProps['palette']>>('blue')
const isDark = ref<boolean>(false)
const isRtl = ref<boolean>(false)

// 14. Boundaries & lifecycle
const isLifecycleMounted = ref<boolean>(true)
const securitySlides: CarouselItemListItem[] = [
  { key: 'sec-1', detail: { title: '<img src=x onerror="alert(1)"> & ' + '<' + 'script>window.__xss=1<' + '/script>', background: '#0f766e' } },
  { key: 'sec-2', detail: { title: 'Tiếng Việt: Nguyễn Ánh Dương 🇻🇳 café e\u0301', background: '#1e40af' } },
  { key: 'sec-3', detail: { title: 'SuperLongUnbrokenTokenWithoutSpacesForOverflowTesting12345678901234567890', background: '#334155' } },
  { key: 'sec-4', detail: { title: 'العربية مرحبا بالعالم RTL text sample', background: '#6d28d9' } },
  { key: 'sec-5', detail: { title: 'Plain boundary slide 5', background: '#9a3412' } }
]

const handleChange = (selected: number, detail: CarouselChangeDetail): void => {
  appendLog('change', { selected, ...detail })
}

const handleScroll = (detail: CarouselScrollDetail): void => {
  appendLog('scroll', detail)
}

const handleReachStart = (): void => {
  appendLog('reachStart', { reached: true })
}

const handleReachEnd = (): void => {
  appendLog('reachEnd', { reached: true })
}

const handleAutoplayChange = (playing: boolean): void => {
  autoplayPlaying.value = playing
  appendLog('autoplayChange', { playing })
}

const handleItemClick = (_event: MouseEvent, value?: EventClickValue): void => {
  appendLog('click', value ?? {})
}

const handleItemClickLite = (value: EventClickValue): void => {
  appendLog('clickLite', value)
}
</script>

<template>
  <D1Page label="CarouselMultiple">
    <!-- 0. Minimal Uncontrolled Baseline -->
    <D1Section label="0. Minimal Uncontrolled Default">
      <DemoBox label="Default props (:list only, uncontrolled internal selection, default 3 columns)">
        <D1CarouselMultiple
          data-testid="cm-uncontrolled"
          :list="eightSlides"
          class="demo-carousel-multiple-page__frame--sm"
        />
      </DemoBox>
    </D1Section>

    <!-- 1. Basic Multi-Slide & Controlled v-model:selected -->
    <D1Section label="1. Basic Multi-Slide & Controlled v-model:selected">
      <DemoBox label="Columns switcher & two-way binding (10 slides)">
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Button
            v-for="count in [1, 2, 3, 4, 5]"
            :key="count"
            :data-testid="`cm-basic-cols-${count}`"
            size="sm"
            :primary="basicColumns === count"
            :secondary="basicColumns !== count"
            :label="`${count} col`"
            @click="basicColumns = count"
          />
          <D1Button
            v-for="target in [1, 4, 7, 10]"
            :key="`jump-${target}`"
            :data-testid="`cm-basic-jump-${target}`"
            size="sm"
            outline
            :label="`Go ${target}`"
            @click="selectedBasic = target"
          />
        </DemoFlex>
        <div class="demo-carousel-multiple-page__readout" data-testid="cm-basic-readout">
          <DemoValue label="columns" :value="basicColumns"/>
          <DemoValue label="selected" :value="selectedBasic"/>
        </div>
        <D1CarouselMultiple
          data-testid="cm-basic"
          v-model:selected="selectedBasic"
          :list="tenSlides"
          :columns="basicColumns"
          class="demo-carousel-multiple-page__frame"
          @change="handleChange"
          @click="handleItemClick"
        />
      </DemoBox>
    </D1Section>

    <!-- 1b. Real-World Commerce & Mixed Named-Slot Feed -->
    <D1Section label="1b. Real-World Scenarios: Product Cards (#item) & Mixed Named Slots (#[item.index])">
      <DemoBox label="E-Commerce Product Carousel (responsive itemWidth='280px', peek, drag, wheel, CTAs inside #item)">
        <div class="demo-carousel-multiple-page__readout" data-testid="cm-commerce-readout">
          <DemoValue label="Cart" :value="cartItems.length"/>
          <DemoValue label="Saved" :value="savedItems.length"/>
          <DemoValue label="Last Action" :value="commerceAction"/>
        </div>
        <D1CarouselMultiple
          data-testid="cm-commerce-products"
          :list="productCards"
          item-width="280px"
          peek
          drag
          wheel
          arrows-position="outside"
          class="demo-carousel-multiple-page__frame--auto"
        >
          <template #item="{ item }">
            <article class="demo-carousel-multiple-page__product">
              <div class="demo-carousel-multiple-page__product-media">
                <img :src="String(item.image)" :alt="String(item.detail?.title ?? '')">
                <span class="demo-carousel-multiple-page__product-badge">{{ item.detail?.badge }}</span>
              </div>
              <div class="demo-carousel-multiple-page__product-body">
                <span class="demo-carousel-multiple-page__product-cat">{{ item.detail?.category }}</span>
                <h3 class="demo-carousel-multiple-page__product-title">{{ item.detail?.title }}</h3>
                <span class="demo-carousel-multiple-page__product-rating">{{ item.detail?.rating }}</span>
                <div class="demo-carousel-multiple-page__product-price-row">
                  <strong>{{ item.detail?.price }}</strong>
                  <span v-if="item.detail?.oldPrice" class="demo-carousel-multiple-page__product-old">{{ item.detail?.oldPrice }}</span>
                </div>
                <DemoFlex class="demo-carousel-multiple-page__product-actions">
                  <D1Button
                    label="Add to Cart"
                    primary
                    size="xs"
                    icon="shopping_cart"
                    @click.stop="addToCart(String(item.detail?.title ?? ''))"
                  />
                  <D1Button
                    :label="savedItems.includes(String(item.key)) ? 'Saved' : 'Save'"
                    outline
                    size="xs"
                    :icon="savedItems.includes(String(item.key)) ? 'favorite' : 'favorite_border'"
                    @click.stop="toggleSaved(String(item.key), String(item.detail?.title ?? ''))"
                  />
                </DemoFlex>
              </div>
            </article>
          </template>
        </D1CarouselMultiple>
      </DemoBox>

      <DemoBox label="Mixed Feed: Named Slots (#flash-deal, #vip-pass) + Plain Photo Fallback (itemWidth='280px', drag + peek)">
        <D1CarouselMultiple
          data-testid="cm-commerce-feed"
          :list="mixedFeedSlides"
          item-width="280px"
          peek
          drag
          class="demo-carousel-multiple-page__frame--md"
        >
          <template #flash-deal>
            <div class="demo-carousel-multiple-page__promo-tile demo-carousel-multiple-page__promo-tile--blue">
              <span class="demo-carousel-multiple-page__promo-pill">FLASH DEAL</span>
              <h3>Save 25% on Bundles</h3>
              <p>Use code at checkout before midnight.</p>
              <D1Button
                :label="copiedCode === 'MULTI25' ? 'Copied: MULTI25' : 'Code: MULTI25'"
                palette="white"
                outline
                size="xs"
                icon="content_copy"
                @click.stop="copyDealCode('MULTI25')"
              />
            </div>
          </template>
          <template #vip-pass>
            <div class="demo-carousel-multiple-page__promo-tile demo-carousel-multiple-page__promo-tile--violet">
              <span class="demo-carousel-multiple-page__promo-pill">MEMBERS CLUB</span>
              <h3>Free Express Shipping</h3>
              <p>Join free for early drops &amp; 2× rewards.</p>
              <D1Button
                label="Join Club"
                palette="white"
                outline
                size="xs"
                icon-trailing="arrow_forward"
                @click.stop="commerceAction = 'Joined Members Club'"
              />
            </div>
          </template>
        </D1CarouselMultiple>
      </DemoBox>
    </D1Section>

    <!-- 2. Conditional Peek -->
    <D1Section label="2. Conditional Peek">
      <DemoBox label="Overflow (8 slides / columns=3) vs Fitting (dynamic threshold)">
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Button size="sm" :primary="peekMode === false" :secondary="peekMode !== false" label="peek=false" data-testid="cm-peek-false" @click="peekMode = false"/>
          <D1Button size="sm" :primary="peekMode === true" :secondary="peekMode !== true" label="peek=true" data-testid="cm-peek-true" @click="peekMode = true"/>
          <D1Button size="sm" :primary="peekMode === 32" :secondary="peekMode !== 32" label="peek=32" data-testid="cm-peek-32" @click="peekMode = 32"/>
          <D1Button size="sm" :primary="peekMode === '56px'" :secondary="peekMode !== '56px'" label="peek='56px'" data-testid="cm-peek-56" @click="peekMode = '56px'"/>
          <D1Button size="sm" outline label="Threshold: 3 slides (fit)" data-testid="cm-threshold-3" @click="peekThresholdCount = 3"/>
          <D1Button size="sm" outline label="Threshold: 4 slides (overflow)" data-testid="cm-threshold-4" @click="peekThresholdCount = 4"/>
        </DemoFlex>
        <div class="demo-carousel-multiple-page__grid">
          <div>
            <p class="demo-carousel-multiple-page__caption">8 slides / columns=3 / peek={{ peekMode }}</p>
            <D1CarouselMultiple
              data-testid="cm-peek-overflow"
              :list="eightSlides"
              :columns="3"
              :peek="peekMode"
              class="demo-carousel-multiple-page__frame--md"
            />
          </div>
          <div>
            <p class="demo-carousel-multiple-page__caption" data-testid="cm-peek-threshold-label">
              Dynamic threshold: {{ peekThresholdCount }} slides / columns=3 / peek=true
            </p>
            <D1CarouselMultiple
              data-testid="cm-peek-threshold"
              :list="peekThresholdSlides"
              :columns="3"
              peek
              class="demo-carousel-multiple-page__frame--md"
            />
          </div>
        </div>
      </DemoBox>
    </D1Section>

    <!-- 3. Step Modes -->
    <D1Section label="3. Step Modes (number, 'page', 'overlap')">
      <DemoBox label="columns=4, 10 slides (compare 1→5 page vs 1→4 overlap vs numeric auto-cap)">
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Button
            v-for="mode in ([1, 2, 'page', 'overlap', 10] as const)"
            :key="String(mode)"
            :data-testid="`cm-step-mode-${String(mode)}`"
            size="sm"
            :primary="stepMode === mode"
            :secondary="stepMode !== mode"
            :label="`step=${String(mode)}`"
            @click="stepMode = mode; selectedStep = 1; stepTrace = [1]"
          />
          <D1Button size="sm" outline label="Reset to 1" data-testid="cm-step-reset" @click="selectedStep = 1; stepTrace = [1]"/>
        </DemoFlex>
        <div class="demo-carousel-multiple-page__readout" data-testid="cm-step-readout">
          <DemoValue label="step" :value="stepMode"/>
          <DemoValue label="selected" :value="selectedStep"/>
          <DemoValue label="trace" :value="stepTrace.join(' → ')"/>
        </div>
        <D1CarouselMultiple
          ref="stepReference"
          data-testid="cm-step"
          v-model:selected="selectedStep"
          :list="tenSlides"
          :columns="4"
          :step="stepMode"
          class="demo-carousel-multiple-page__frame--md"
          @change="handleStepChange"
        />
      </DemoBox>
    </D1Section>

    <!-- 4. Responsive itemWidth, Gap & Natural itemAuto -->
    <D1Section label="4. Responsive itemWidth, Gap & Natural itemAuto">
      <DemoBox label="itemWidth auto-columns + gap override">
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Button
            v-for="width in ['180px', '240px', '320px', '20rem']"
            :key="width"
            :data-testid="`cm-item-width-${width}`"
            size="sm"
            :primary="itemWidthValue === width"
            :secondary="itemWidthValue !== width"
            :label="width"
            @click="itemWidthValue = width"
          />
          <D1Button
            v-for="gap in [0, 8, 16, 28]"
            :key="`gap-${gap}`"
            :data-testid="`cm-gap-${gap}`"
            size="sm"
            outline
            :label="`gap ${gap}px`"
            @click="customGapValue = gap"
          />
        </DemoFlex>
        <D1CarouselMultiple
          data-testid="cm-item-width"
          :list="eightSlides"
          :item-width="itemWidthValue"
          :gap="customGapValue"
          peek
          class="demo-carousel-multiple-page__frame--md"
        />
      </DemoBox>
      <DemoBox label="itemAuto (variable natural content widths)">
        <D1CarouselMultiple
          data-testid="cm-item-auto"
          :list="variableSlides"
          item-auto
          arrows-position="outside"
          :gap="16"
          class="demo-carousel-multiple-page__frame--auto"
        >
          <template #item="{ item }">
            <div
              class="demo-carousel-multiple-page__card"
              :style="{ width: String(item.detail?.width ?? '200px'), backgroundColor: String(item.detail?.background ?? '#334155') }"
            >
              <strong>{{ item.value }}</strong>
              <span>{{ item.detail?.width }}</span>
            </div>
          </template>
        </D1CarouselMultiple>
      </DemoBox>
    </D1Section>

    <!-- 4b. Dynamic Collection Mutations -->
    <D1Section label="4b. Dynamic Collection Mutations (Add / Remove / Reverse / Clear)">
      <DemoBox label="Live list mutations testing --peek threshold, selected clamping, and hideArrowsIfFit">
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Button size="sm" label="+ Add Slide" data-testid="cm-dyn-add" @click="addDynamicSlide"/>
          <D1Button size="sm" secondary label="- Remove Last" data-testid="cm-dyn-remove" @click="removeDynamicSlide"/>
          <D1Button size="sm" outline label="Reverse" data-testid="cm-dyn-reverse" @click="reverseDynamicSlides"/>
          <D1Button size="sm" outline label="Clear (0)" data-testid="cm-dyn-clear" @click="clearDynamicSlides"/>
          <D1Button size="sm" outline label="Reset (8)" data-testid="cm-dyn-reset" @click="resetDynamicSlides"/>
        </DemoFlex>
        <div class="demo-carousel-multiple-page__readout" data-testid="cm-dyn-readout">
          <DemoValue label="items" :value="dynamicSlides.length"/>
          <DemoValue label="selected" :value="selectedDynamic"/>
        </div>
        <D1CarouselMultiple
          data-testid="cm-dynamic-list"
          v-model:selected="selectedDynamic"
          :list="dynamicSlides"
          :columns="3"
          peek
          class="demo-carousel-multiple-page__frame--sm"
        />
      </DemoBox>
    </D1Section>

    <!-- 5. Controls Visibility, Placement, Pagination Types & Custom Config -->
    <D1Section label="5. Controls Visibility, Placement, Pagination Types & Custom Config">
      <DemoBox label="Interactive positions & visibility toggles">
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Button
            v-for="pos in arrowsPositions"
            :key="`ap-${pos}`"
            :data-testid="`cm-arrows-pos-${pos}`"
            size="sm"
            :primary="arrowsPosition === pos"
            :secondary="arrowsPosition !== pos"
            :label="`arrows: ${pos}`"
            @click="arrowsPosition = pos"
          />
          <D1Button
            v-for="pos in paginationPositions"
            :key="`pp-${pos}`"
            :data-testid="`cm-pagination-pos-${pos}`"
            size="sm"
            outline
            :label="`pagination: ${pos}`"
            @click="paginationPosition = pos"
          />
        </DemoFlex>
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Switch v-model="showArrows" label="showArrows" data-testid="cm-toggle-arrows"/>
          <D1Switch v-model="hideDisabledArrows" label="hideDisabledArrows" data-testid="cm-toggle-hide-disabled"/>
          <D1Switch v-model="hideArrowsIfFit" label="hideArrowsIfFit" data-testid="cm-toggle-hide-fit"/>
          <D1Switch v-model="showPagination" label="showPagination" data-testid="cm-toggle-pagination"/>
          <D1Switch v-model="showAutoplayControl" label="showAutoplayControl" data-testid="cm-toggle-autoplay-control"/>
          <D1Switch v-model="controlsAutoplay" label="autoplay" data-testid="cm-toggle-controls-autoplay"/>
          <D1Switch v-model="controlsLoop" label="loop" data-testid="cm-toggle-loop"/>
        </DemoFlex>
        <D1CarouselMultiple
          data-testid="cm-controls"
          :list="eightSlides"
          :columns="3"
          :arrows-position="arrowsPosition"
          :pagination-position="paginationPosition"
          :show-arrows="showArrows"
          :hide-disabled-arrows="hideDisabledArrows"
          :hide-arrows-if-fit="hideArrowsIfFit"
          :show-pagination="showPagination"
          :show-autoplay-control="showAutoplayControl"
          :autoplay="controlsAutoplay ? 3500 : false"
          :loop="controlsLoop"
          class="demo-carousel-multiple-page__frame--md"
        />
      </DemoBox>

      <DemoBox label="Pagination Types (carouselPaginationAttrs: bullet, dot, line, fraction, progressbar, dynamic)">
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Button
            v-for="type in paginationTypes"
            :key="type"
            :data-testid="`cm-pag-type-${type}`"
            size="sm"
            :primary="selectedPaginationType === type"
            :secondary="selectedPaginationType !== type"
            :label="type"
            @click="selectedPaginationType = type"
          />
          <D1Switch v-model="paginationDynamicMode" label="dynamic (visible=5)" data-testid="cm-pag-dynamic"/>
        </DemoFlex>
        <D1CarouselMultiple
          data-testid="cm-pagination-types"
          :list="twelveSlides"
          :columns="3"
          :carousel-pagination-attrs="{ type: selectedPaginationType, dynamic: paginationDynamicMode, visible: 5 }"
          class="demo-carousel-multiple-page__frame--sm"
        />
      </DemoBox>

      <DemoBox label="Custom Icons, Forwarded Attrs, Localized Texts & Semantic tag='section'">
        <D1CarouselMultiple
          data-testid="cm-custom-config"
          :list="eightSlides"
          :columns="3"
          tag="section"
          aria-label="Featured showcase gallery"
          text-carousel="Featured gallery"
          text-previous="Backward"
          text-next="Forward"
          text-play="Resume"
          text-pause="Hold"
          text-pagination="Gallery pages"
          text-slide="Gallery item [index]"
          icon-arrow-left="arrow_back"
          icon-arrow-right="arrow_forward"
          icon-play="play_circle"
          icon-pause="pause_circle"
          :autoplay="6000"
          loop
          :button-previous-attrs="{ 'data-custom': 'prev-btn' }"
          :button-next-attrs="{ 'data-custom': 'next-btn' }"
          :button-autoplay-attrs="{ 'data-custom': 'autoplay-btn' }"
          :carousel-item-attrs="{ 'data-custom-item': 'yes' }"
          class="demo-carousel-multiple-page__frame--sm"
        />
      </DemoBox>
    </D1Section>

    <!-- 6. Snap, Align, Bleed & Smooth -->
    <D1Section label="6. Snap, Align, Bleed & Smooth">
      <DemoBox label="CSS Scroll Snap controls & variable-height alignment">
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Button v-for="mode in snapModes" :key="mode" size="sm" :primary="selectedSnap === mode" :secondary="selectedSnap !== mode" :label="`snap: ${mode}`" @click="selectedSnap = mode"/>
          <D1Button v-for="mode in snapAlignModes" :key="`sa-${mode}`" size="sm" outline :label="`snapAlign: ${mode}`" @click="selectedSnapAlign = mode"/>
          <D1Button v-for="mode in alignModes" :key="`al-${mode}`" size="sm" outline :label="`align: ${mode}`" @click="selectedAlign = mode"/>
          <D1Switch v-model="isBleed" label="bleed"/>
          <D1Switch v-model="isSmooth" label="smooth"/>
          <D1Button size="sm" outline :label="`snapStop: ${selectedSnapStop}`" @click="selectedSnapStop = selectedSnapStop === 'normal' ? 'always' : 'normal'"/>
        </DemoFlex>
        <D1CarouselMultiple
          data-testid="cm-snap"
          :columns="3"
          :snap="selectedSnap"
          :snap-align="selectedSnapAlign"
          :snap-stop="selectedSnapStop"
          :align="selectedAlign"
          :bleed="isBleed"
          :smooth="isSmooth"
          class="demo-carousel-multiple-page__frame--auto"
        >
          <D1CarouselItem v-for="(heightValue, index) in alignHeights" :key="index" :slide="index + 1" :total="alignHeights.length">
            <div
              class="demo-carousel-multiple-page__card demo-carousel-multiple-page__card--padded"
              :style="{ minHeight: `${heightValue}px`, backgroundColor: index % 2 === 0 ? '#1e40af' : '#0f766e' }"
            >
              <strong>Slide {{ index + 1 }}</strong>
              <span>{{ heightValue }}px</span>
            </div>
          </D1CarouselItem>
        </D1CarouselMultiple>
      </DemoBox>
    </D1Section>

    <!-- 7. Vertical Multi-Slide -->
    <D1Section label="7. Vertical Multi-Slide">
      <DemoBox label="vertical + columns=2 + peek">
        <D1CarouselMultiple
          data-testid="cm-vertical"
          :list="sixSlides"
          :columns="2"
          vertical
          peek
          pagination-position="inside"
          class="demo-carousel-multiple-page__frame--vertical"
        />
      </DemoBox>
    </D1Section>

    <!-- 8. Autoplay & Loop -->
    <D1Section label="8. Autoplay & Loop">
      <DemoBox label="Autoplay with pauseOnHover / pauseOnFocus / pauseOnInteraction">
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Switch v-model="autoplayEnabled" label="autoplay (2500ms)" data-testid="cm-autoplay-switch"/>
          <D1Switch v-model="autoplayOnHover" label="autoplayOnHover" data-testid="cm-autoplay-hover-switch"/>
          <D1Switch v-model="pauseOnHover" label="pauseOnHover"/>
          <D1Switch v-model="pauseOnFocus" label="pauseOnFocus"/>
          <D1Switch v-model="pauseOnInteraction" label="pauseOnInteraction"/>
          <D1Button size="sm" outline :label="`direction: ${autoplayDirection}`" @click="autoplayDirection = autoplayDirection === 'next' ? 'previous' : 'next'"/>
          <DemoValue label="isPlaying" :value="autoplayPlaying"/>
        </DemoFlex>
        <D1CarouselMultiple
          data-testid="cm-autoplay"
          :list="eightSlides"
          :columns="3"
          :autoplay="autoplayEnabled ? 2500 : false"
          :autoplay-delay="1200"
          :autoplay-on-hover="autoplayOnHover"
          :autoplay-direction="autoplayDirection"
          :pause-on-hover="pauseOnHover"
          :pause-on-focus="pauseOnFocus"
          :pause-on-interaction="pauseOnInteraction"
          loop
          show-autoplay-control
          class="demo-carousel-multiple-page__frame--md"
          @autoplay-change="handleAutoplayChange"
        />
      </DemoBox>
    </D1Section>

    <!-- 9. Desktop Drag & Horizontal Wheel -->
    <D1Section label="9. Desktop Drag & Horizontal Wheel">
      <DemoBox label="drag + wheel enabled">
        <D1CarouselMultiple
          data-testid="cm-drag-wheel"
          :list="eightSlides"
          :columns="3"
          drag
          wheel
          peek
          class="demo-carousel-multiple-page__frame--md"
        />
      </DemoBox>
    </D1Section>

    <!-- 10. Custom Slots -->
    <D1Section label="10. Custom Slots (#default, #item, #[item.index], #previous, #next, #autoplay, #pagination)">
      <DemoBox label="#default scoped slot exposing selected / total / visible / isStart / isEnd / set / next / previous">
        <D1CarouselMultiple
          data-testid="cm-default-slot"
          v-model:selected="selectedDefaultSlot"
          :columns="3"
          arrows-position="outside"
          class="demo-carousel-multiple-page__frame--auto"
        >
          <template #default="{ selected, total, visible, isStart, isEnd }">
            <D1CarouselItem
              v-for="slideNumber in 6"
              :key="slideNumber"
              :slide="slideNumber"
              :total="total"
              :selected="selected === slideNumber"
            >
              <div class="demo-carousel-multiple-page__card" style="width: 100%; background-color: #334155;">
                <strong>#default Slide {{ slideNumber }}</strong>
                <span>sel={{ selected }} / {{ total }} (vis={{ visible }})</span>
                <span>start={{ isStart }} end={{ isEnd }}</span>
              </div>
            </D1CarouselItem>
          </template>
        </D1CarouselMultiple>
      </DemoBox>

      <DemoBox label="#item, #previous, #next, #autoplay, #pagination">
        <D1CarouselMultiple
          data-testid="cm-slots"
          :list="sixSlides"
          :columns="3"
          arrows-position="bottom"
          :autoplay="6000"
          loop
        >
          <template #item="{ index, selected }">
            <div class="demo-carousel-multiple-page__card" style="width: 100%; background-color: #1e40af;">
              <strong>Custom Card {{ index + 1 }}</strong>
              <span>{{ selected ? 'Active anchor' : 'Visible/idle' }}</span>
            </div>
          </template>
          <template #previous="{ disabled, onClick }">
            <D1Button size="sm" outline :disabled="disabled" label="Prev batch" data-testid="cm-slot-prev" @click="onClick"/>
          </template>
          <template #autoplay="{ playing, onClick }">
            <D1Button size="sm" secondary :label="playing ? 'Stop Auto' : 'Start Auto'" data-testid="cm-slot-autoplay" @click="onClick"/>
          </template>
          <template #next="{ disabled, onClick }">
            <D1Button size="sm" outline :disabled="disabled" label="Next batch" data-testid="cm-slot-next" @click="onClick"/>
          </template>
          <template #pagination="{ selected, count, set }">
            <DemoFlex data-testid="cm-slot-pagination">
              <span>Stop {{ selected }} / {{ count }}</span>
              <D1Button
                v-for="page in count"
                :key="page"
                size="xs"
                :primary="page === selected"
                :secondary="page !== selected"
                :label="String(page)"
                @click="set(page)"
              />
            </DemoFlex>
          </template>
        </D1CarouselMultiple>
      </DemoBox>

      <DemoBox label="Named slide slots by list item.index (#promo, #cta) with default photo fallback">
        <D1CarouselMultiple
          data-testid="cm-named-slots"
          :list="namedSlotSlides"
          :columns="3"
          peek
          class="demo-carousel-multiple-page__frame--sm"
        >
          <template #promo="{ index, selected }">
            <div class="demo-carousel-multiple-page__card demo-carousel-multiple-page__card--padded" style="width: 100%; background-color: #6d28d9;">
              <strong>Named slot #promo</strong>
              <span>index: {{ index }}, active: {{ selected }}</span>
            </div>
          </template>
          <template #cta="{ index }">
            <div class="demo-carousel-multiple-page__card demo-carousel-multiple-page__card--padded" style="width: 100%; background-color: #0f766e;">
              <strong>Named slot #cta</strong>
              <span>index: {{ index }}</span>
            </div>
          </template>
        </D1CarouselMultiple>
      </DemoBox>
    </D1Section>

    <!-- 11. Imperative Expose API & Live Event Log -->
    <D1Section label="11. Imperative Expose API & Event Log">
      <DemoBox label="All expose methods (previous/next/first/last/set/play/pause/toggleAutoplay/update) & live events">
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Button size="sm" label="previous()" data-testid="cm-expose-prev" @click="callExpose(() => exposeReference?.previous())"/>
          <D1Button size="sm" label="next()" data-testid="cm-expose-next" @click="callExpose(() => exposeReference?.next())"/>
          <D1Button size="sm" label="first()" data-testid="cm-expose-first" @click="callExpose(() => exposeReference?.first())"/>
          <D1Button size="sm" label="last()" data-testid="cm-expose-last" @click="callExpose(() => exposeReference?.last())"/>
          <D1Button size="sm" label="set(4)" data-testid="cm-expose-set4" @click="callExpose(() => exposeReference?.set(4))"/>
          <D1Button size="sm" secondary label="set(4, 'instant')" data-testid="cm-expose-set4-instant" @click="callExpose(() => exposeReference?.set(4, 'instant'))"/>
          <D1Button size="sm" outline label="play()" data-testid="cm-expose-play" @click="callExpose(() => exposeReference?.play())"/>
          <D1Button size="sm" outline label="pause()" data-testid="cm-expose-pause" @click="callExpose(() => exposeReference?.pause())"/>
          <D1Button size="sm" outline label="toggleAutoplay()" data-testid="cm-expose-toggle" @click="callExpose(() => exposeReference?.toggleAutoplay())"/>
          <D1Button size="sm" outline label="update()" @click="callExpose(() => exposeReference?.update())"/>
          <D1Button size="sm" outline label="Clear log" @click="clearLog"/>
        </DemoFlex>
        <div class="demo-carousel-multiple-page__readout">
          <DemoValue label="expose" :value="exposeStatus"/>
          <DemoValue label="last event" :value="eventName || 'none'"/>
        </div>
        <D1CarouselMultiple
          ref="exposeReference"
          data-testid="cm-expose"
          v-model:selected="selectedExpose"
          :list="clickableExposeSlides"
          :columns="3"
          step="page"
          :autoplay="5000"
          class="demo-carousel-multiple-page__frame--md"
          @change="handleChange"
          @scroll="handleScroll"
          @reach-start="handleReachStart"
          @reach-end="handleReachEnd"
          @autoplay-change="handleAutoplayChange"
          @click="handleItemClick"
          @click-lite="handleItemClickLite"
        />
        <div class="demo-carousel-multiple-page__log" tabindex="0" aria-label="CarouselMultiple event log" data-testid="cm-event-log">
          <div v-if="eventLog.length === 0" class="demo-carousel-multiple-page__log-empty">
            No events recorded yet. Interact with any carousel above.
          </div>
          <div v-for="(entry, index) in eventLog" :key="index" class="demo-carousel-multiple-page__log-row">
            {{ entry }}
          </div>
        </div>
      </DemoBox>
    </D1Section>

    <!-- 12. Accessibility -->
    <D1Section label="12. Accessibility (hideUnselected & control=false)">
      <DemoBox label="Keyboard & ARIA controls">
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Switch v-model="a11yHideUnselected" label="hideUnselected" data-testid="cm-a11y-hide"/>
          <D1Switch v-model="a11yControl" label="control (keyboard)" data-testid="cm-a11y-control"/>
        </DemoFlex>
        <D1CarouselMultiple
          data-testid="cm-a11y"
          :columns="3"
          :hide-unselected="a11yHideUnselected"
          :control="a11yControl"
          aria-label="Accessible product carousel"
          class="demo-carousel-multiple-page__frame--auto"
        >
          <D1CarouselItem
            v-for="index in 6"
            :key="index"
            :slide="index"
            :total="6"
            :selected="index === 1"
            :hide-unselected="a11yHideUnselected"
          >
            <div class="demo-carousel-multiple-page__card demo-carousel-multiple-page__card--padded" style="background-color: #334155;">
              <strong>Item {{ index }}</strong>
              <span>ARIA slide {{ index }} of 6</span>
            </div>
          </D1CarouselItem>
        </D1CarouselMultiple>
      </DemoBox>
    </D1Section>

    <!-- 13. D1 Palettes, Dark Mode & RTL -->
    <D1Section label="13. D1 Palettes, Dark Mode & RTL">
      <DemoBox label="Theme & direction switching">
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Button
            v-for="palette in paletteList"
            :key="palette"
            size="sm"
            :primary="selectedPalette === palette"
            :secondary="selectedPalette !== palette"
            :label="palette"
            @click="selectedPalette = palette"
          />
          <D1Switch v-model="isDark" label="Dark mode" data-testid="cm-toggle-dark"/>
          <D1Switch v-model="isRtl" label="RTL (dir='rtl')" data-testid="cm-toggle-rtl"/>
        </DemoFlex>
        <div
          :class="['demo-carousel-multiple-page__theme-scope', { 'd1-dark': isDark }]"
          :dir="isRtl ? 'rtl' : 'ltr'"
          data-testid="cm-theme-scope"
        >
          <D1CarouselMultiple
            data-testid="cm-themed"
            :list="eightSlides"
            :columns="3"
            :palette="selectedPalette"
            peek
            class="demo-carousel-multiple-page__frame--md"
          />
        </div>
      </DemoBox>
    </D1Section>

    <!-- 14. Boundaries, XSS/Unicode & Lifecycle -->
    <D1Section label="14. Boundaries, XSS/Unicode & Lifecycle">
      <DemoBox label="Empty (0), fitting (2 / 3 cols), 12 slides, XSS/Unicode, mount toggle">
        <div class="demo-carousel-multiple-page__grid">
          <div>
            <p class="demo-carousel-multiple-page__caption">Empty list (0 slides)</p>
            <D1CarouselMultiple data-testid="cm-empty" :list="emptySlides" :columns="3"/>
          </div>
          <div>
            <p class="demo-carousel-multiple-page__caption">Fitting (2 slides, columns=3, peek=true)</p>
            <D1CarouselMultiple data-testid="cm-fit" :list="twoSlides" :columns="3" peek class="demo-carousel-multiple-page__frame--sm"/>
          </div>
        </div>
        <p class="demo-carousel-multiple-page__caption">Stress (12 slides, columns=4, step="page")</p>
        <D1CarouselMultiple data-testid="cm-stress" :list="twelveSlides" :columns="4" step="page" class="demo-carousel-multiple-page__frame--sm"/>
        <p class="demo-carousel-multiple-page__caption">XSS escaping, Unicode, emoji &amp; long unbroken text</p>
        <D1CarouselMultiple data-testid="cm-security" :list="securitySlides" :columns="2" arrows-position="outside" class="demo-carousel-multiple-page__frame--auto">
          <template #item="{ item }">
            <div class="demo-carousel-multiple-page__card demo-carousel-multiple-page__card--padded" :style="{ backgroundColor: String(item.detail?.background ?? '#334155') }">
              <span class="demo-carousel-multiple-page__wrap">{{ item.detail?.title }}</span>
            </div>
          </template>
        </D1CarouselMultiple>
        <DemoFlex class="demo-carousel-multiple-page__toolbar">
          <D1Switch v-model="isLifecycleMounted" label="Mount lifecycle fixture" data-testid="cm-toggle-lifecycle"/>
        </DemoFlex>
        <D1CarouselMultiple
          v-if="isLifecycleMounted"
          data-testid="cm-lifecycle"
          :list="eightSlides"
          :columns="3"
          autoplay
          class="demo-carousel-multiple-page__frame--sm"
        />
      </DemoBox>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-carousel-multiple-page {
  &__toolbar {
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 12px;
  }

  &__readout {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    margin-bottom: 12px;
  }

  &__caption {
    margin: 12px 0 8px;
    font-size: 13px;
    font-weight: 500;
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 16px;
  }

  &__frame {
    width: 100%;
    height: 320px;

    &--md {
      width: 100%;
      height: 260px;
    }

    &--sm {
      width: 100%;
      height: 200px;
    }

    &--auto {
      width: 100%;
      min-height: 120px;
    }

    &--vertical {
      width: 100%;
      height: 460px;
    }
  }

  &__card {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
    gap: 6px;
    min-height: 120px;
    height: 100%;
    padding: 16px;
    border-radius: 12px;
    color: #ffffff;

    &--padded {
      padding: 16px 64px;
    }
  }

  &__product {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
    border-radius: 14px;
    border: 1px solid rgba(15, 23, 42, 0.12);
    background: #ffffff;
    overflow: hidden;
    box-sizing: border-box;
  }

  &__product-media {
    position: relative;
    width: 100%;
    height: 170px;
    overflow: hidden;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }

  &__product-badge {
    position: absolute;
    top: 10px;
    left: 10px;
    padding: 3px 8px;
    border-radius: 999px;
    background: rgba(15, 23, 42, 0.84);
    color: #ffffff;
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.06em;
  }

  &__product-body {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 14px;
    flex: 1;
  }

  &__product-cat {
    font-size: 11px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #475569;
  }

  &__product-title {
    margin: 0;
    font-size: 16px;
    line-height: 1.3;
    font-weight: 700;
    color: #0f172a;
  }

  &__product-rating {
    font-size: 12px;
    color: #334155;
  }

  &__product-price-row {
    display: flex;
    align-items: baseline;
    gap: 8px;
    font-size: 18px;
    color: #0f172a;
  }

  &__product-old {
    font-size: 13px;
    text-decoration: line-through;
    color: #64748b;
  }

  &__product-actions {
    margin-top: auto;
    padding-top: 6px;
    gap: 8px;
    flex-wrap: wrap;
  }

  &__promo-tile {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 8px;
    width: 100%;
    height: 100%;
    padding: 20px 64px;
    border-radius: 12px;
    color: #ffffff;

    h3 {
      margin: 0;
      font-size: 20px;
      line-height: 1.2;
      font-weight: 700;
    }

    p {
      margin: 0;
      font-size: 13px;
      line-height: 1.4;
      color: rgba(248, 250, 252, 0.92);
    }

    &--blue {
      background: linear-gradient(135deg, #1d4ed8 0%, #1e3a8a 100%);
    }

    &--violet {
      background: linear-gradient(135deg, #6d28d9 0%, #4c1d95 100%);
    }
  }

  &__promo-pill {
    display: inline-flex;
    padding: 3px 8px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.18);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: 0.08em;
  }

  &__wrap {
    overflow-wrap: anywhere;
  }

  &__log {
    margin-top: 12px;
    max-height: 180px;
    overflow: auto;
    padding: 10px 12px;
    border-radius: 8px;
    background-color: #0f172a;
    color: #f8fafc;
    font-family: monospace;
    font-size: 12px;

    &-empty {
      color: #cbd5e1;
    }

    &-row {
      padding: 2px 0;
      border-bottom: 1px solid #1e293b;
    }
  }

  &__theme-scope {
    padding: 16px;
    border-radius: 12px;
    background-color: var(--d1-sys-palette-surface);
  }
}
</style>
