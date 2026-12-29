<script setup lang="ts">
import { nextTick, ref } from 'vue'
import type { EventClickValue } from '@dxtmisha/constructor'
import type {
  CarouselChangeDetail,
  CarouselExpose,
  CarouselScrollDetail
} from '@dxtmisha/constructor/Carousel'
import type { CarouselItemListItem } from '@dxtmisha/constructor/CarouselItem'
import type { CarouselProps } from '@dxtmisha/d1/D1Carousel'
import { useDemoEvent } from '../../composables/useDemoEvent'
import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const createSlides = (count: number, prefix: string = 'Slide', seedOffset: number = 0): CarouselItemListItem[] => {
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

const basicSlides = createSlides(8, 'Slide', 100)
const threeSlides = createSlides(5, 'Card', 120)
const singleSlide = createSlides(1, 'Single', 140)
const twelveSlides = createSlides(12, 'Banner', 160)
const tenSlides = createSlides(10, 'Page', 180)
const emptySlides: CarouselItemListItem[] = []

const arrowsPositions: NonNullable<CarouselProps['arrowsPosition']>[] = ['inside', 'outside', 'top', 'bottom']
const paginationPositions: NonNullable<CarouselProps['paginationPosition']>[] = ['outside', 'inside', 'top']
const paginationTypes = ['bullet', 'dot', 'line', 'fraction', 'progressbar'] as const
const snapModes: NonNullable<CarouselProps['snap']>[] = ['mandatory', 'proximity', 'none']
const snapAlignModes: NonNullable<CarouselProps['snapAlign']>[] = ['start', 'center', 'end', 'none']
const alignModes: NonNullable<CarouselProps['align']>[] = ['stretch', 'start', 'center', 'end']
const paletteList: NonNullable<CarouselProps['palette']>[] = ['blue', 'emerald', 'rose', 'violet', 'amber']

const { eventName, onEvent } = useDemoEvent()
const eventLog = ref<string[]>([])
const lastEventPayload = ref<string>('No events yet')

const appendLog = (name: string, payload: unknown): void => {
  const serialized = JSON.stringify(payload)
  onEvent(name, payload)
  lastEventPayload.value = serialized
  eventLog.value = [`${name}: ${serialized}`, ...eventLog.value].slice(0, 12)
}

const clearLog = (): void => {
  eventLog.value = []
  lastEventPayload.value = 'No events yet'
}

// 1. Basic & v-model:selected
const selectedBasic = ref<number>(1)

// 1b. Real-world Banner Scenarios (named #[item.index] slots + default fallback + scoped #item)
const selectedHeroBanner = ref<number>(1)
const selectedPromoBanner = ref<number>(1)
const bannerLastAction = ref<string>('Click any CTA button inside the banners')
const copiedPromoCode = ref<string>('')

const triggerBannerAction = (action: string): void => {
  bannerLastAction.value = action
  appendLog('bannerAction', { action })
}

const copyPromoCode = (code: string): void => {
  copiedPromoCode.value = code
  triggerBannerAction(`Copied promo code: ${code}`)
}

const heroBannerSlides: CarouselItemListItem[] = [
  { key: 'hero-overlay', value: 'hero-overlay', index: 'hero-overlay' },
  { key: 'split-product', value: 'split-product', index: 'split-product' },
  { key: 'glass-card', value: 'glass-card', index: 'glass-card' },
  { key: 'centered-campaign', value: 'centered-campaign', index: 'centered-campaign' },
  { key: 'feature-grid', value: 'feature-grid', index: 'feature-grid' },
  {
    key: 'plain-photo',
    value: 'plain-photo',
    image: 'https://picsum.photos/1200/700?random=306',
    imageAttrs: { alt: 'Default image slide fallback' }
  }
]

interface PromoBannerDetail {
  badge: string
  title: string
  subtitle: string
  code: string
  cta: string
  theme: 'blue' | 'slate' | 'teal' | 'violet'
}

const promoBannerItems: (CarouselItemListItem & { detail: PromoBannerDetail })[] = [
  {
    key: 'promo-1',
    value: 'summer-deal',
    image: 'https://picsum.photos/1200/700?random=311',
    detail: {
      badge: 'FLASH SALE',
      title: 'Up to 40% off Outdoor Gear',
      subtitle: 'Free express shipping on orders over $99. Valid through Sunday.',
      code: 'TRAIL40',
      cta: 'Shop Outdoor',
      theme: 'blue'
    }
  },
  {
    key: 'promo-2',
    value: 'new-arrival',
    image: 'https://picsum.photos/1200/700?random=312',
    detail: {
      badge: 'NEW DROP',
      title: 'Minimalist Workspace Essentials',
      subtitle: 'Precision-crafted desk accessories in anodized aluminum & walnut.',
      code: 'DESK20',
      cta: 'View Collection',
      theme: 'slate'
    }
  },
  {
    key: 'promo-3',
    value: 'member-perk',
    image: 'https://picsum.photos/1200/700?random=313',
    detail: {
      badge: 'MEMBERS ONLY',
      title: 'Double Rewards Weekend',
      subtitle: 'Earn 2× points on every purchase plus early access to limited releases.',
      code: 'VIP2X',
      cta: 'Join Free',
      theme: 'teal'
    }
  },
  {
    key: 'promo-4',
    value: 'bundle-offer',
    image: 'https://picsum.photos/1200/700?random=314',
    detail: {
      badge: 'BUNDLE & SAVE',
      title: 'Creator Studio Kit — Save $150',
      subtitle: 'Combine camera rig, LED key light, and condenser mic in one bundle.',
      code: 'STUDIO150',
      cta: 'Configure Kit',
      theme: 'violet'
    }
  }
]

// 2. Custom #item & default slot
const selectedSlotDefault = ref<number>(2)
const selectedSlotItem = ref<number>(1)

// 2b. Controls visibility toggles
const controlsShowArrows = ref<boolean>(false)
const controlsHideDisabledArrows = ref<boolean>(false)
const controlsShowPagination = ref<boolean>(true)
const controlsShowAutoplayControl = ref<boolean>(false)
const controlsAutoplayEnabled = ref<boolean>(true)
const selectedControlsVisibility = ref<number>(1)

// 3. Autoplay & loop
const autoplayEnabled = ref<boolean>(false)
const autoplayOnHover = ref<boolean>(false)
const autoplayDirection = ref<'next' | 'previous'>('next')
const pauseOnHover = ref<boolean>(true)
const pauseOnFocus = ref<boolean>(true)
const pauseOnInteraction = ref<boolean>(false)
const autoplayPlayingState = ref<boolean>(false)
const selectedAutoplay = ref<number>(1)

// 4. Drag & wheel
const selectedDrag = ref<number>(1)
const selectedWheel = ref<number>(1)

// 5. Expose & events
const exposeReference = ref<CarouselExpose | null>(null)
const selectedExpose = ref<number>(1)
const exposeStatus = ref<string>('Click any control to inspect exposed API')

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

const handleChange = (selected: number, detail: CarouselChangeDetail): void => {
  appendLog('change', { ...detail, selected })
}

const handleScroll = (detail: CarouselScrollDetail): void => {
  onEvent('scroll', detail)
}

const handleAutoplayChange = (playing: boolean): void => {
  autoplayPlayingState.value = playing
  appendLog('autoplayChange', { playing })
}

const handleClickLite = (value: EventClickValue): void => {
  appendLog('clickLite', value)
}

// 6. Accessibility & hideUnselected
const hideUnselected = ref<boolean>(true)
const nestedActionCount = ref<number>(0)

// 7. Palette & theme
const activePalette = ref<NonNullable<CarouselProps['palette']>>('blue')
const selectedRtl = ref<number>(1)
const selectedDark = ref<number>(1)
const selectedVertical = ref<number>(1)

// 8. Boundaries & XSS
const xssPayload = '<img src=x onerror="window.__xssExecuted=true">'
const longUnbroken = 'A'.repeat(48)
const isMountedLifecycle = ref<boolean>(true)

const alignHeights = [96, 170, 124]
</script>

<template>
  <D1Page label="Carousel">
    <D1Section description="Single-slide carousel powered by native CSS Scroll Snap with navigation arrows, pagination, autoplay, desktop drag, keyboard controls, and WAI-ARIA semantics.">
      <!-- 1. Basic & v-model:selected -->
      <D1Group label="Basic & v-model:selected (list mode)">
        <div class="demo-carousel-page__banner" data-testid="demo-carousel-basic">
          <D1Carousel
            v-model:selected="selectedBasic"
            :list="basicSlides"
            @change="handleChange"
            @reach-start="appendLog('reachStart', {})"
            @reach-end="appendLog('reachEnd', {})"
            @scroll="handleScroll"
          />
        </div>
        <DemoFlex>
          <D1Button label="Slide 1" size="sm" secondary data-testid="demo-basic-go-1" @click="selectedBasic = 1"/>
          <D1Button label="Slide 3" size="sm" secondary data-testid="demo-basic-go-3" @click="selectedBasic = 3"/>
          <D1Button label="Slide 5" size="sm" secondary data-testid="demo-basic-go-5" @click="selectedBasic = 5"/>
          <D1Button label="Slide 8" size="sm" secondary data-testid="demo-basic-go-8" @click="selectedBasic = 8"/>
          <D1Button label="Reset" size="sm" outline data-testid="demo-basic-reset" @click="selectedBasic = 1"/>
          <DemoValue label="Selected" :value="selectedBasic" data-testid="demo-basic-value"/>
        </DemoFlex>
      </D1Group>

      <!-- 1b. Real-world Banner Scenarios (named #[item.index] slots + rich buttons & overlays) -->
      <D1Group label="Banner Scenarios (Named #[item.index] Slots, Overlays, Split, Glass, CTAs & Default Fallback)">
        <div class="demo-carousel-page__hero-wrap" data-testid="demo-carousel-hero-banners">
          <D1Carousel
            v-model:selected="selectedHeroBanner"
            :list="heroBannerSlides"
            loop
            drag
            pagination-position="inside"
          >
            <!-- Slide 1: Full-bleed Photo + Gradient Overlay + Dual CTAs -->
            <template #hero-overlay>
              <div class="demo-carousel-page__hero-slide">
                <img
                  class="demo-carousel-page__hero-bg"
                  src="https://picsum.photos/1200/700?random=301"
                  alt="Alpine collection backdrop"
                >
                <div class="demo-carousel-page__hero-scrim demo-carousel-page__hero-scrim--left"/>
                <div class="demo-carousel-page__hero-content">
                  <span class="demo-carousel-page__pill">NEW COLLECTION 2027</span>
                  <h2 class="demo-carousel-page__hero-title">Built for Every Horizon</h2>
                  <p class="demo-carousel-page__hero-desc">
                    Ultralight technical outerwear engineered with breathable 3-layer membranes and sealed seams.
                  </p>
                  <DemoFlex class="demo-carousel-page__hero-actions">
                    <D1Button
                      label="Shop Collection"
                      primary
                      icon-trailing="arrow_forward"
                      @click.stop="triggerBannerAction('Hero Overlay → Shop Collection')"
                    />
                    <D1Button
                      label="Watch Lookbook"
                      palette="white"
                      outline
                      icon="play_arrow"
                      @click.stop="triggerBannerAction('Hero Overlay → Watch Lookbook')"
                    />
                  </DemoFlex>
                </div>
              </div>
            </template>

            <!-- Slide 2: 50/50 Split E-Commerce Product Banner -->
            <template #split-product>
              <div class="demo-carousel-page__split-slide">
                <div class="demo-carousel-page__split-body">
                  <span class="demo-carousel-page__pill demo-carousel-page__pill--accent">-35% LIMITED OFFER</span>
                  <h2 class="demo-carousel-page__split-title">Studio ANC Headphones Pro</h2>
                  <p class="demo-carousel-page__split-desc">
                    60-hour battery life, spatial head tracking, and lossless USB-C audio in brushed titanium.
                  </p>
                  <div class="demo-carousel-page__price-row">
                    <span class="demo-carousel-page__price-now">$189</span>
                    <span class="demo-carousel-page__price-was">$290</span>
                  </div>
                  <DemoFlex class="demo-carousel-page__hero-actions">
                    <D1Button
                      label="Buy Now"
                      primary
                      icon="shopping_cart"
                      @click.stop="triggerBannerAction('Split Product → Buy Now ($189)')"
                    />
                    <D1Button
                      label="Save"
                      outline
                      icon="favorite_border"
                      @click.stop="triggerBannerAction('Split Product → Saved to Wishlist')"
                    />
                  </DemoFlex>
                </div>
                <div class="demo-carousel-page__split-media">
                  <img
                    class="demo-carousel-page__hero-bg"
                    src="https://picsum.photos/1200/700?random=302"
                    alt="Headphones showcase"
                  >
                </div>
              </div>
            </template>

            <!-- Slide 3: Floating Glassmorphism Card over Full Photo -->
            <template #glass-card>
              <div class="demo-carousel-page__hero-slide">
                <img
                  class="demo-carousel-page__hero-bg"
                  src="https://picsum.photos/1200/700?random=303"
                  alt="Coastal destination"
                >
                <div class="demo-carousel-page__glass-box">
                  <span class="demo-carousel-page__pill">EDITOR'S PICK · 4.9 ★</span>
                  <h2 class="demo-carousel-page__glass-title">Amalfi Coast Escape</h2>
                  <p class="demo-carousel-page__glass-desc">
                    5 nights boutique cliffside stay with private boat excursion and breakfast included.
                  </p>
                  <DemoFlex class="demo-carousel-page__hero-actions">
                    <D1Button
                      label="Explore Dates"
                      primary
                      size="sm"
                      @click.stop="triggerBannerAction('Glass Card → Explore Dates')"
                    />
                    <D1Button
                      label="View Itinerary"
                      palette="white"
                      outline
                      size="sm"
                      @click.stop="triggerBannerAction('Glass Card → View Itinerary')"
                    />
                  </DemoFlex>
                </div>
              </div>
            </template>

            <!-- Slide 4: Centered Campaign Announcement -->
            <template #centered-campaign>
              <div class="demo-carousel-page__hero-slide demo-carousel-page__hero-slide--center">
                <img
                  class="demo-carousel-page__hero-bg"
                  src="https://picsum.photos/1200/700?random=304"
                  alt="Campaign backdrop"
                >
                <div class="demo-carousel-page__hero-scrim demo-carousel-page__hero-scrim--full"/>
                <div class="demo-carousel-page__hero-center">
                  <span class="demo-carousel-page__pill">SPRING EVENT · 48 HOURS LEFT</span>
                  <h2 class="demo-carousel-page__hero-title">Design Systems Summit 2027</h2>
                  <p class="demo-carousel-page__hero-desc">
                    Live workshops on CSS Scroll Snap, design tokens, accessibility, and multi-brand architecture.
                  </p>
                  <DemoFlex class="demo-carousel-page__hero-actions demo-carousel-page__hero-actions--center">
                    <D1Button
                      label="Reserve Free Seat"
                      primary
                      @click.stop="triggerBannerAction('Centered Campaign → Reserve Free Seat')"
                    />
                    <D1Button
                      label="See Schedule"
                      palette="white"
                      outline
                      @click.stop="triggerBannerAction('Centered Campaign → See Schedule')"
                    />
                  </DemoFlex>
                </div>
              </div>
            </template>

            <!-- Slide 5: Product Features / Multi-Card Dark Banner -->
            <template #feature-grid>
              <div class="demo-carousel-page__feature-slide">
                <div class="demo-carousel-page__feature-head">
                  <span class="demo-carousel-page__pill">PLATFORM V3</span>
                  <h2 class="demo-carousel-page__hero-title">Ship Faster Across Every Device</h2>
                  <p class="demo-carousel-page__hero-desc">
                    One component contract powering Web, SSR, Dark Mode, and RTL with zero runtime layout hacks.
                  </p>
                  <DemoFlex class="demo-carousel-page__hero-actions">
                    <D1Button
                      label="Get Started Free"
                      primary
                      @click.stop="triggerBannerAction('Feature Banner → Get Started Free')"
                    />
                    <D1Button
                      label="Book Live Demo"
                      palette="white"
                      outline
                      @click.stop="triggerBannerAction('Feature Banner → Book Live Demo')"
                    />
                  </DemoFlex>
                </div>
                <div class="demo-carousel-page__feature-cards">
                  <div class="demo-carousel-page__mini-card">
                    <strong>CSS Scroll Snap</strong>
                    <span>Native 60fps physics</span>
                  </div>
                  <div class="demo-carousel-page__mini-card">
                    <strong>WCAG 2.2 AA</strong>
                    <span>Keyboard &amp; ARIA ready</span>
                  </div>
                  <div class="demo-carousel-page__mini-card">
                    <strong>SSR Isomorphic</strong>
                    <span>Zero hydration mismatch</span>
                  </div>
                </div>
              </div>
            </template>
          </D1Carousel>
        </div>

        <DemoFlex>
          <D1Button label="1. Hero Overlay" size="sm" :primary="selectedHeroBanner === 1" :secondary="selectedHeroBanner !== 1" @click="selectedHeroBanner = 1"/>
          <D1Button label="2. Split Product" size="sm" :primary="selectedHeroBanner === 2" :secondary="selectedHeroBanner !== 2" @click="selectedHeroBanner = 2"/>
          <D1Button label="3. Glass Card" size="sm" :primary="selectedHeroBanner === 3" :secondary="selectedHeroBanner !== 3" @click="selectedHeroBanner = 3"/>
          <D1Button label="4. Centered Event" size="sm" :primary="selectedHeroBanner === 4" :secondary="selectedHeroBanner !== 4" @click="selectedHeroBanner = 4"/>
          <D1Button label="5. Feature Grid" size="sm" :primary="selectedHeroBanner === 5" :secondary="selectedHeroBanner !== 5" @click="selectedHeroBanner = 5"/>
          <D1Button label="6. Plain Photo Fallback" size="sm" :primary="selectedHeroBanner === 6" :secondary="selectedHeroBanner !== 6" @click="selectedHeroBanner = 6"/>
          <DemoValue label="Last CTA" :value="bannerLastAction"/>
        </DemoFlex>

        <!-- Compact Promo Banners using scoped #item slot -->
        <div class="demo-carousel-page__promo-wrap" data-testid="demo-carousel-promo-banners">
          <D1Carousel
            v-model:selected="selectedPromoBanner"
            :list="promoBannerItems"
            arrows-position="outside"
            loop
            drag
          >
            <template #item="{ item }">
              <div :class="['demo-carousel-page__promo-card', `demo-carousel-page__promo-card--${String(item.detail?.theme ?? 'blue')}`]">
                <div class="demo-carousel-page__promo-info">
                  <span class="demo-carousel-page__pill">{{ item.detail?.badge }}</span>
                  <h3 class="demo-carousel-page__promo-title">{{ item.detail?.title }}</h3>
                  <p class="demo-carousel-page__promo-desc">{{ item.detail?.subtitle }}</p>
                  <DemoFlex class="demo-carousel-page__hero-actions">
                    <D1Button
                      :label="String(item.detail?.cta ?? 'Explore')"
                      primary
                      size="sm"
                      @click.stop="triggerBannerAction(`Promo Banner → ${String(item.detail?.cta ?? 'Explore')}`)"
                    />
                    <D1Button
                      :label="copiedPromoCode === item.detail?.code ? `Copied: ${String(item.detail?.code)}` : `Code: ${String(item.detail?.code)}`"
                      palette="white"
                      outline
                      size="sm"
                      icon="content_copy"
                      @click.stop="copyPromoCode(String(item.detail?.code ?? ''))"
                    />
                  </DemoFlex>
                </div>
                <div class="demo-carousel-page__promo-thumb">
                  <img :src="String(item.image)" :alt="String(item.detail?.title ?? '')">
                </div>
              </div>
            </template>
          </D1Carousel>
        </div>
      </D1Group>

      <!-- 2. Default slot & scoped #item slot -->
      <D1Group label="Slots: #default and scoped #item">
        <DemoFlex>
          <DemoBox class="demo-carousel-page__half" label="#default with D1CarouselItem" data-testid="demo-carousel-default-slot">
            <D1Carousel v-model:selected="selectedSlotDefault">
              <template #default="{ selected, total, isStart, isEnd }">
                <D1CarouselItem :slide="1" :total="total" :selected="selected === 1">
                  <div class="demo-carousel-page__card demo-carousel-page__card--blue">
                    <strong>Default Slide 1</strong>
                    <span>active={{ selected }} / {{ total }} | start={{ isStart }} end={{ isEnd }}</span>
                  </div>
                </D1CarouselItem>
                <D1CarouselItem :slide="2" :total="total" :selected="selected === 2">
                  <div class="demo-carousel-page__card demo-carousel-page__card--teal">
                    <strong>Default Slide 2</strong>
                    <span>active={{ selected }} / {{ total }} | start={{ isStart }} end={{ isEnd }}</span>
                  </div>
                </D1CarouselItem>
                <D1CarouselItem :slide="3" :total="total" :selected="selected === 3">
                  <div class="demo-carousel-page__card demo-carousel-page__card--violet">
                    <strong>Default Slide 3</strong>
                    <span>active={{ selected }} / {{ total }} | start={{ isStart }} end={{ isEnd }}</span>
                  </div>
                </D1CarouselItem>
              </template>
            </D1Carousel>
            <DemoValue label="Default Slot Selected" :value="selectedSlotDefault"/>
          </DemoBox>

          <DemoBox class="demo-carousel-page__half" label="Scoped #item slot" data-testid="demo-carousel-item-slot">
            <D1Carousel v-model:selected="selectedSlotItem" :list="threeSlides">
              <template #item="{ item, index, selected }">
                <div class="demo-carousel-page__card demo-carousel-page__card--surface">
                  <strong>#item {{ index + 1 }} ({{ item.value }})</strong>
                  <span>{{ selected ? 'Selected slide' : 'Inactive slide' }}</span>
                </div>
              </template>
            </D1Carousel>
            <DemoValue label="#item Selected" :value="selectedSlotItem"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <!-- 3. Arrows & pagination positions -->
      <D1Group label="Arrows & Pagination Positions">
        <div class="demo-carousel-page__grid-2">
          <DemoBox
            v-for="position in arrowsPositions"
            :key="position"
            :label="`arrowsPosition='${position}'`"
            :data-testid="`demo-carousel-arrows-${position}`"
          >
            <D1Carousel
              :list="threeSlides"
              :arrows-position="position"
              :pagination-position="position === 'inside' ? 'outside' : 'inside'"
              class="demo-carousel-page__compact"
            />
          </DemoBox>
        </div>
        <div class="demo-carousel-page__grid-3">
          <DemoBox
            v-for="position in paginationPositions"
            :key="position"
            :label="`paginationPosition='${position}'`"
            :data-testid="`demo-carousel-pagination-pos-${position}`"
          >
            <D1Carousel
              :list="threeSlides"
              :pagination-position="position"
              class="demo-carousel-page__compact"
            />
          </DemoBox>
        </div>
        <div class="demo-carousel-page__grid-3">
          <DemoBox label="showArrows=false, showPagination=false" data-testid="demo-carousel-hidden-controls">
            <D1Carousel
              :list="threeSlides"
              :show-arrows="false"
              :show-pagination="false"
              class="demo-carousel-page__compact"
            />
          </DemoBox>
          <DemoBox label="hideDisabledArrows=true" data-testid="demo-carousel-hide-disabled">
            <D1Carousel
              :list="threeSlides"
              hide-disabled-arrows
              class="demo-carousel-page__compact"
            />
          </DemoBox>
          <DemoBox label="hideArrowsIfFit=true (1 slide)" data-testid="demo-carousel-single-fit">
            <D1Carousel
              :list="singleSlide"
              hide-arrows-if-fit
              class="demo-carousel-page__compact"
            />
          </DemoBox>
        </div>
      </D1Group>

      <!-- 3b. Controls visibility (hide buttons) -->
      <D1Group label="Controls Visibility (Hide Arrows / Pagination / Autoplay Button)">
        <div class="demo-carousel-page__banner" data-testid="demo-carousel-controls-toggle">
          <D1Carousel
            v-model:selected="selectedControlsVisibility"
            :list="basicSlides"
            :show-arrows="controlsShowArrows"
            :hide-disabled-arrows="controlsHideDisabledArrows"
            :show-pagination="controlsShowPagination"
            :show-autoplay-control="controlsShowAutoplayControl"
            :autoplay="controlsAutoplayEnabled ? 3000 : false"
            drag
            loop
          />
        </div>
        <DemoFlex>
          <D1Button
            :label="`showArrows: ${controlsShowArrows}`"
            size="sm"
            :secondary="!controlsShowArrows"
            data-testid="demo-controls-toggle-arrows"
            @click="controlsShowArrows = !controlsShowArrows"
          />
          <D1Button
            :label="`hideDisabledArrows: ${controlsHideDisabledArrows}`"
            size="sm"
            :secondary="!controlsHideDisabledArrows"
            data-testid="demo-controls-toggle-hide-disabled"
            @click="controlsHideDisabledArrows = !controlsHideDisabledArrows"
          />
          <D1Button
            :label="`showPagination: ${controlsShowPagination}`"
            size="sm"
            :secondary="!controlsShowPagination"
            data-testid="demo-controls-toggle-pagination"
            @click="controlsShowPagination = !controlsShowPagination"
          />
          <D1Button
            :label="`showAutoplayControl: ${controlsShowAutoplayControl}`"
            size="sm"
            :secondary="!controlsShowAutoplayControl"
            data-testid="demo-controls-toggle-autoplay-btn"
            @click="controlsShowAutoplayControl = !controlsShowAutoplayControl"
          />
          <D1Button
            :label="`autoplay: ${controlsAutoplayEnabled}`"
            size="sm"
            outline
            data-testid="demo-controls-toggle-autoplay"
            @click="controlsAutoplayEnabled = !controlsAutoplayEnabled"
          />
          <DemoValue label="Selected" :value="selectedControlsVisibility"/>
        </DemoFlex>
        <div class="demo-carousel-page__grid-2">
          <DemoBox label="showArrows=false (pagination + drag only)" data-testid="demo-carousel-no-arrows">
            <D1Carousel
              :list="threeSlides"
              :show-arrows="false"
              drag
              class="demo-carousel-page__compact"
            />
          </DemoBox>
          <DemoBox label="showAutoplayControl=false (autoplay without pause button)" data-testid="demo-carousel-no-autoplay-btn">
            <D1Carousel
              :list="threeSlides"
              :autoplay="3500"
              :show-autoplay-control="false"
              loop
              class="demo-carousel-page__compact"
            />
          </DemoBox>
        </div>
      </D1Group>

      <!-- 4. Pagination types -->
      <D1Group label="Pagination Types (carouselPaginationAttrs)">
        <div class="demo-carousel-page__grid-3">
          <DemoBox
            v-for="type in paginationTypes"
            :key="type"
            :label="`type='${type}'`"
            :data-testid="`demo-carousel-pag-type-${type}`"
          >
            <D1Carousel
              :list="basicSlides"
              :carousel-pagination-attrs="{ type }"
              class="demo-carousel-page__compact"
            />
          </DemoBox>
          <DemoBox label="dynamic (10 slides)" data-testid="demo-carousel-pag-dynamic">
            <D1Carousel
              :list="tenSlides"
              :carousel-pagination-attrs="{ dynamic: true, visible: 5 }"
              class="demo-carousel-page__compact"
            />
          </DemoBox>
        </div>
      </D1Group>

      <!-- 5. Snap, Align, Bleed & Smooth -->
      <D1Group label="Snap Modes, Alignment, Bleed & Smooth">
        <div class="demo-carousel-page__grid-3">
          <DemoBox
            v-for="snapMode in snapModes"
            :key="snapMode"
            :label="`snap='${snapMode}'`"
            :data-testid="`demo-carousel-snap-${snapMode}`"
          >
            <D1Carousel :list="threeSlides" :snap="snapMode" class="demo-carousel-page__compact"/>
          </DemoBox>
        </div>
        <div class="demo-carousel-page__grid-4">
          <DemoBox
            v-for="snapAlign in snapAlignModes"
            :key="snapAlign"
            :label="`snapAlign='${snapAlign}'`"
          >
            <D1Carousel :list="threeSlides" :snap-align="snapAlign" class="demo-carousel-page__compact"/>
          </DemoBox>
        </div>
        <div class="demo-carousel-page__grid-4">
          <DemoBox
            v-for="alignMode in alignModes"
            :key="alignMode"
            :label="`align='${alignMode}'`"
            :data-testid="`demo-carousel-align-${alignMode}`"
          >
            <D1Carousel :align="alignMode" arrows-position="outside" :show-pagination="false">
              <div
                v-for="(heightValue, index) in alignHeights"
                :key="index"
                class="demo-carousel-page__align-slide"
                :style="{ minHeight: `${heightValue}px` }"
              >
                Slide {{ index + 1 }} ({{ heightValue }}px)
              </div>
            </D1Carousel>
          </DemoBox>
        </div>
        <div class="demo-carousel-page__grid-2">
          <DemoBox label="bleed=true, snapStop='always'" data-testid="demo-carousel-bleed">
            <D1Carousel :list="threeSlides" bleed snap-stop="always" class="demo-carousel-page__compact"/>
          </DemoBox>
          <DemoBox label="smooth=false (instant jump)" data-testid="demo-carousel-instant">
            <D1Carousel :list="threeSlides" :smooth="false" class="demo-carousel-page__compact"/>
          </DemoBox>
        </div>
      </D1Group>

      <!-- 6. Vertical orientation -->
      <D1Group label="Vertical Orientation">
        <div class="demo-carousel-page__vertical-wrap" data-testid="demo-carousel-vertical">
          <D1Carousel
            v-model:selected="selectedVertical"
            :list="basicSlides"
            vertical
            pagination-position="inside"
          />
        </div>
        <DemoValue label="Vertical Selected" :value="selectedVertical"/>
      </D1Group>

      <!-- 7. Loop & Autoplay -->
      <D1Group label="Loop & Autoplay">
        <div class="demo-carousel-page__banner" data-testid="demo-carousel-autoplay">
          <D1Carousel
            v-model:selected="selectedAutoplay"
            :list="basicSlides"
            :autoplay="autoplayEnabled ? 1200 : false"
            :autoplay-delay="1200"
            :autoplay-on-hover="autoplayOnHover"
            :autoplay-direction="autoplayDirection"
            :pause-on-hover="pauseOnHover"
            :pause-on-focus="pauseOnFocus"
            :pause-on-interaction="pauseOnInteraction"
            loop
            show-autoplay-control
            @autoplay-change="handleAutoplayChange"
          />
        </div>
        <DemoFlex>
          <D1Button
            :label="autoplayEnabled ? 'Disable Autoplay Prop' : 'Enable Autoplay (1200ms)'"
            size="sm"
            data-testid="demo-autoplay-toggle-prop"
            @click="autoplayEnabled = !autoplayEnabled"
          />
          <D1Button
            :label="`autoplayOnHover: ${autoplayOnHover}`"
            size="sm"
            :primary="autoplayOnHover"
            :outline="!autoplayOnHover"
            data-testid="demo-autoplay-hover-toggle"
            @click="autoplayOnHover = !autoplayOnHover"
          />
          <D1Button
            :label="`Direction: ${autoplayDirection}`"
            size="sm"
            secondary
            data-testid="demo-autoplay-direction"
            @click="autoplayDirection = autoplayDirection === 'next' ? 'previous' : 'next'"
          />
          <D1Button
            :label="`pauseOnHover: ${pauseOnHover}`"
            size="sm"
            outline
            @click="pauseOnHover = !pauseOnHover"
          />
          <D1Button
            :label="`pauseOnFocus: ${pauseOnFocus}`"
            size="sm"
            outline
            @click="pauseOnFocus = !pauseOnFocus"
          />
          <D1Button
            :label="`pauseOnInteraction: ${pauseOnInteraction}`"
            size="sm"
            outline
            @click="pauseOnInteraction = !pauseOnInteraction"
          />
          <DemoValue label="Playing" :value="String(autoplayPlayingState)" data-testid="demo-autoplay-playing"/>
          <DemoValue label="Slide" :value="selectedAutoplay"/>
        </DemoFlex>
      </D1Group>

      <!-- 8. Drag & Wheel -->
      <D1Group label="Desktop Drag & Mouse Wheel">
        <div class="demo-carousel-page__grid-2">
          <DemoBox label="drag=true (mouse drag)" data-testid="demo-carousel-drag">
            <D1Carousel v-model:selected="selectedDrag" :list="basicSlides" drag class="demo-carousel-page__compact"/>
            <DemoValue label="Drag Selected" :value="selectedDrag"/>
          </DemoBox>
          <DemoBox label="wheel=true (snap='proximity')" data-testid="demo-carousel-wheel">
            <D1Carousel v-model:selected="selectedWheel" :list="basicSlides" wheel snap="proximity" class="demo-carousel-page__compact"/>
            <DemoValue label="Wheel Selected" :value="selectedWheel"/>
          </DemoBox>
        </div>
      </D1Group>

      <!-- 9. Custom Slots & Icons -->
      <D1Group label="Custom Slots (#previous, #next, #autoplay, #pagination) & Icons">
        <div data-testid="demo-carousel-custom-slots">
          <D1Carousel
            :list="threeSlides"
            arrows-position="bottom"
            :autoplay="5000"
            loop
            class="demo-carousel-page__compact"
          >
            <template #previous="{ disabled, onClick }">
              <D1Button label="Prev Slide" size="sm" outline :disabled="disabled" data-testid="demo-slot-prev" @click="onClick"/>
            </template>
            <template #next="{ disabled, onClick }">
              <D1Button label="Next Slide" size="sm" outline :disabled="disabled" data-testid="demo-slot-next" @click="onClick"/>
            </template>
            <template #autoplay="{ playing, onClick }">
              <D1Button :label="playing ? 'Stop Auto' : 'Start Auto'" size="sm" secondary data-testid="demo-slot-autoplay" @click="onClick"/>
            </template>
            <template #pagination="{ selected, count, set }">
              <DemoFlex>
                <span data-testid="demo-slot-pagination-label">{{ selected }} / {{ count }}</span>
                <D1Button
                  v-for="page in count"
                  :key="page"
                  :label="String(page)"
                  size="sm"
                  :secondary="selected !== page"
                  @click="set(page)"
                />
              </DemoFlex>
            </template>
          </D1Carousel>
        </div>
      </D1Group>

      <!-- 10. Expose API & Event Log -->
      <D1Group label="Imperative Expose API & Live Event Log">
        <div class="demo-carousel-page__banner" data-testid="demo-carousel-expose">
          <D1Carousel
            ref="exposeReference"
            v-model:selected="selectedExpose"
            :list="basicSlides"
            :autoplay="4000"
            loop
            @change="handleChange"
            @reach-start="appendLog('reachStart', {})"
            @reach-end="appendLog('reachEnd', {})"
            @autoplay-change="handleAutoplayChange"
            @click-lite="handleClickLite"
          />
        </div>
        <DemoFlex>
          <D1Button label="prev()" size="sm" secondary data-testid="demo-expose-prev" @click="callExpose(() => exposeReference?.previous())"/>
          <D1Button label="next()" size="sm" secondary data-testid="demo-expose-next" @click="callExpose(() => exposeReference?.next())"/>
          <D1Button label="first()" size="sm" secondary data-testid="demo-expose-first" @click="callExpose(() => exposeReference?.first())"/>
          <D1Button label="last()" size="sm" secondary data-testid="demo-expose-last" @click="callExpose(() => exposeReference?.last())"/>
          <D1Button label="set(3)" size="sm" secondary data-testid="demo-expose-set3" @click="callExpose(() => exposeReference?.set(3))"/>
          <D1Button label="play()" size="sm" outline data-testid="demo-expose-play" @click="callExpose(() => exposeReference?.play())"/>
          <D1Button label="pause()" size="sm" outline data-testid="demo-expose-pause" @click="callExpose(() => exposeReference?.pause())"/>
          <D1Button label="toggleAutoplay()" size="sm" outline data-testid="demo-expose-toggle" @click="callExpose(() => exposeReference?.toggleAutoplay())"/>
          <D1Button label="update()" size="sm" outline @click="callExpose(() => exposeReference?.update())"/>
          <D1Button label="readStatus()" size="sm" data-testid="demo-expose-read" @click="readExposeStatus"/>
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="Expose Status" :value="exposeStatus" data-testid="demo-expose-status"/>
          <DemoValue label="Last Event" :value="eventName" data-testid="demo-event-name"/>
          <D1Button label="Clear Log" size="sm" outline @click="clearLog"/>
        </DemoFlex>
        <div class="demo-carousel-page__log" data-testid="demo-event-log">
          <div v-if="eventLog.length === 0">{{ lastEventPayload }}</div>
          <div v-for="(entry, index) in eventLog" :key="index">{{ entry }}</div>
        </div>
      </D1Group>

      <!-- 11. Accessibility, hideUnselected & control=false -->
      <D1Group label="Accessibility, hideUnselected & control=false">
        <div class="demo-carousel-page__grid-2">
          <DemoBox label="hideUnselected + nested button" data-testid="demo-carousel-hide-unselected">
            <D1Carousel
              :hide-unselected="hideUnselected"
              tag="section"
              aria-label="Accessible promo carousel"
              text-previous="Go backward"
              text-next="Go forward"
            >
              <D1CarouselItem :slide="1" :total="2" selected :hide-unselected="hideUnselected">
                <div class="demo-carousel-page__card demo-carousel-page__card--blue">
                  <strong>Visible slide 1</strong>
                  <D1Button label="Action 1" size="sm" secondary @click="nestedActionCount++"/>
                </div>
              </D1CarouselItem>
              <D1CarouselItem :slide="2" :total="2" :hide-unselected="hideUnselected">
                <div class="demo-carousel-page__card demo-carousel-page__card--teal">
                  <strong>Slide 2 (inert when hidden)</strong>
                  <D1Button label="Action 2" size="sm" secondary data-testid="demo-nested-hidden-btn" @click="nestedActionCount++"/>
                </div>
              </D1CarouselItem>
            </D1Carousel>
            <DemoFlex>
              <D1Button
                :label="`hideUnselected: ${hideUnselected}`"
                size="sm"
                outline
                @click="hideUnselected = !hideUnselected"
              />
              <DemoValue label="Nested Clicks" :value="nestedActionCount"/>
            </DemoFlex>
          </DemoBox>

          <DemoBox label="control=false (keyboard disabled)" data-testid="demo-carousel-no-control">
            <D1Carousel :list="threeSlides" :control="false" class="demo-carousel-page__compact"/>
          </DemoBox>
        </div>
      </D1Group>

      <!-- 12. Palette, Dark Mode & RTL -->
      <D1Group label="D1 Palette, Dark Mode & RTL">
        <DemoFlex>
          <D1Button
            v-for="palette in paletteList"
            :key="palette"
            :label="palette"
            size="sm"
            :secondary="activePalette !== palette"
            @click="activePalette = palette"
          />
        </DemoFlex>
        <div class="demo-carousel-page__grid-2">
          <div class="d1-dark demo-carousel-page__dark" data-testid="demo-carousel-dark">
            <div class="demo-carousel-page__theme-label">Dark Mode (.d1-dark) — palette={{ activePalette }}</div>
            <D1Carousel
              v-model:selected="selectedDark"
              :list="basicSlides"
              :palette="activePalette"
              class="demo-carousel-page__compact"
            />
          </div>
          <div dir="rtl" class="demo-carousel-page__rtl" data-testid="demo-carousel-rtl">
            <div class="demo-carousel-page__theme-label">RTL (dir="rtl") — palette={{ activePalette }}</div>
            <D1Carousel
              v-model:selected="selectedRtl"
              :list="basicSlides"
              :palette="activePalette"
              class="demo-carousel-page__compact"
            />
          </div>
        </div>
      </D1Group>

      <!-- 13. Boundaries, Security & Lifecycle -->
      <D1Group label="Boundaries, Security (XSS / Unicode) & Lifecycle">
        <div class="demo-carousel-page__grid-3">
          <DemoBox label="Empty list ([])" data-testid="demo-carousel-empty">
            <D1Carousel :list="emptySlides"/>
          </DemoBox>
          <DemoBox label="12 slides" data-testid="demo-carousel-twelve">
            <D1Carousel :list="twelveSlides" :carousel-pagination-attrs="{ dynamic: true, visible: 5 }" class="demo-carousel-page__compact"/>
          </DemoBox>
          <DemoBox label="Unicode, long unbroken & XSS" data-testid="demo-carousel-security">
            <D1Carousel :show-pagination="false">
              <div class="demo-carousel-page__text-slide">
                <strong>{{ xssPayload }}</strong>
                <p>Tiếng Việt: Chào mừng bạn! Привет мир! 🚀🎉</p>
                <p class="demo-carousel-page__unbroken">{{ longUnbroken }}</p>
              </div>
              <div class="demo-carousel-page__text-slide">
                <p>Second boundary slide with multiline content.<br/>Line 2.<br/>Line 3.</p>
              </div>
            </D1Carousel>
          </DemoBox>
        </div>
        <DemoFlex>
          <D1Button
            :label="isMountedLifecycle ? 'Unmount Carousel' : 'Mount Carousel'"
            size="sm"
            secondary
            data-testid="demo-lifecycle-toggle"
            @click="isMountedLifecycle = !isMountedLifecycle"
          />
          <DemoValue label="Mounted" :value="String(isMountedLifecycle)"/>
        </DemoFlex>
        <div v-if="isMountedLifecycle" data-testid="demo-carousel-lifecycle">
          <D1Carousel :list="threeSlides" :autoplay="3000" loop drag class="demo-carousel-page__compact"/>
        </div>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-carousel-page {
  &__banner {
    width: 100%;
    max-width: 1080px;

    .d1-carousel__track {
      height: 380px;
      border-radius: 12px;
    }
  }

  &__compact {
    .d1-carousel__track {
      height: 220px;
      border-radius: 10px;
    }
  }

  &__hero-wrap {
    width: 100%;
    max-width: 1080px;

    .d1-carousel__track {
      height: 440px;
      border-radius: 16px;
    }
  }

  &__hero-slide {
    position: relative;
    display: flex;
    align-items: flex-end;
    width: 100%;
    height: 100%;
    overflow: hidden;
    color: #ffffff;

    &--center {
      align-items: center;
      justify-content: center;
      text-align: center;
    }
  }

  &__hero-bg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__hero-scrim {
    position: absolute;
    inset: 0;

    &--left {
      background: linear-gradient(90deg, rgba(15, 23, 42, 0.88) 0%, rgba(15, 23, 42, 0.56) 52%, rgba(15, 23, 42, 0.12) 100%);
    }

    &--full {
      background: rgba(15, 23, 42, 0.68);
    }
  }

  &__hero-content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    max-width: 560px;
    padding: 36px 68px 56px;

    @media (max-width: 640px) {
      gap: 8px;
      padding: 20px 52px 44px;
    }
  }

  &__hero-center {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    max-width: 640px;
    padding: 32px 64px 52px;

    @media (max-width: 640px) {
      gap: 8px;
      padding: 20px 52px 44px;
    }
  }

  &__hero-title {
    margin: 0;
    font-size: 32px;
    line-height: 1.15;
    font-weight: 700;
    color: #ffffff;

    @media (max-width: 640px) {
      font-size: 22px;
    }
  }

  &__hero-desc {
    margin: 0;
    font-size: 15px;
    line-height: 1.5;
    color: rgba(248, 250, 252, 0.92);

    @media (max-width: 640px) {
      font-size: 13px;
      line-height: 1.4;
    }
  }

  &__hero-actions {
    margin-top: 6px;
    gap: 10px;
    flex-wrap: wrap;

    &--center {
      justify-content: center;
    }
  }

  &__pill {
    display: inline-flex;
    align-items: center;
    padding: 4px 10px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.18);
    color: #ffffff;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;

    &--accent {
      background: #1e40af;
      color: #ffffff;
    }
  }

  &__split-slide {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    width: 100%;
    height: 100%;
    background: #f8fafc;
    color: #0f172a;

    @media (max-width: 720px) {
      grid-template-columns: 1fr;
    }
  }

  &__split-body {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 12px;
    padding: 32px 48px 52px 68px;
  }

  &__split-title {
    margin: 0;
    font-size: 28px;
    line-height: 1.2;
    font-weight: 700;
    color: #0f172a;
  }

  &__split-desc {
    margin: 0;
    font-size: 14px;
    line-height: 1.55;
    color: #334155;
  }

  &__split-media {
    position: relative;
    width: 100%;
    height: 100%;
    min-height: 180px;
  }

  &__price-row {
    display: flex;
    align-items: baseline;
    gap: 10px;
  }

  &__price-now {
    font-size: 28px;
    font-weight: 800;
    color: #0f172a;
  }

  &__price-was {
    font-size: 16px;
    text-decoration: line-through;
    color: #64748b;
  }

  &__glass-box {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 10px;
    max-width: 440px;
    margin: 28px 68px 56px;
    padding: 22px 24px;
    border-radius: 16px;
    background: rgba(15, 23, 42, 0.72);
    backdrop-filter: blur(14px);
    border: 1px solid rgba(255, 255, 255, 0.22);
    color: #ffffff;
  }

  &__glass-title {
    margin: 0;
    font-size: 24px;
    line-height: 1.2;
    font-weight: 700;
  }

  &__glass-desc {
    margin: 0;
    font-size: 14px;
    line-height: 1.5;
    color: rgba(248, 250, 252, 0.9);
  }

  &__feature-slide {
    display: grid;
    grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
    align-items: center;
    gap: 24px;
    width: 100%;
    height: 100%;
    padding: 36px 68px 56px;
    background: linear-gradient(135deg, #0f172a 0%, #1e293b 55%, #1e3a8a 100%);
    color: #ffffff;
    box-sizing: border-box;

    @media (max-width: 780px) {
      grid-template-columns: 1fr;
    }
  }

  &__feature-head {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  &__feature-cards {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  &__mini-card {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 12px 16px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.16);
    font-size: 13px;

    strong {
      font-size: 14px;
      color: #ffffff;
    }

    span {
      color: rgba(226, 232, 240, 0.9);
    }
  }

  &__promo-wrap {
    width: 100%;
    max-width: 1080px;
    margin-top: 16px;

    .d1-carousel__track {
      height: 220px;
      border-radius: 14px;

      @media (max-width: 640px) {
        height: auto;
      }
    }
  }

  &__promo-card {
    display: grid;
    grid-template-columns: minmax(0, 1.5fr) minmax(180px, 1fr);
    width: 100%;
    height: 100%;
    color: #ffffff;
    overflow: hidden;

    @media (max-width: 640px) {
      grid-template-columns: 1fr;
    }

    &--blue {
      background: linear-gradient(120deg, #1d4ed8 0%, #1e3a8a 100%);
    }

    &--slate {
      background: linear-gradient(120deg, #1e293b 0%, #0f172a 100%);
    }

    &--teal {
      background: linear-gradient(120deg, #0f766e 0%, #115e59 100%);
    }

    &--violet {
      background: linear-gradient(120deg, #6d28d9 0%, #4c1d95 100%);
    }
  }

  &__promo-info {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    gap: 8px;
    padding: 20px 28px;
  }

  &__promo-title {
    margin: 0;
    font-size: 22px;
    line-height: 1.2;
    font-weight: 700;
  }

  &__promo-desc {
    margin: 0;
    font-size: 13px;
    line-height: 1.45;
    color: rgba(248, 250, 252, 0.9);
  }

  &__promo-thumb {
    position: relative;
    width: 100%;
    height: 100%;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }
  }

  &__vertical-wrap {
    width: 100%;
    max-width: 760px;
    height: 380px;
  }

  &__half {
    flex: 1 1 320px;
    min-width: 0;
  }

  &__grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 16px;
    width: 100%;
  }

  &__grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 16px;
    width: 100%;
  }

  &__grid-4 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 16px;
    width: 100%;
  }

  &__card {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    min-height: 160px;
    padding: 20px;
    border-radius: 10px;
    color: #ffffff;
    text-align: center;

    &--blue {
      background: #2563eb;
    }

    &--teal {
      background: #0f766e;
    }

    &--violet {
      background: #7c3aed;
    }

    &--surface {
      background: #334155;
    }
  }

  &__align-slide {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    padding: 12px;
    border-radius: 10px;
    background: #1e40af;
    color: #ffffff;
    font-weight: 600;
  }

  &__text-slide {
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
    padding: 12px 52px;
    border-radius: 10px;
    background: rgba(148, 163, 184, 0.16);
    word-break: break-word;
  }

  &__unbroken {
    overflow-wrap: anywhere;
  }

  &__dark {
    padding: 16px;
    border-radius: 12px;
    background: #0f172a;
    color: #f8fafc;
  }

  &__rtl {
    padding: 16px;
    border-radius: 12px;
    border: 1px solid rgba(148, 163, 184, 0.3);
  }

  &__theme-label {
    margin-bottom: 10px;
    font-size: 13px;
    font-weight: 600;
  }

  &__log {
    max-height: 160px;
    overflow-y: auto;
    padding: 10px 12px;
    border-radius: 8px;
    background: rgba(15, 23, 42, 0.06);
    font-family: monospace;
    font-size: 12px;
    line-height: 1.5;
  }
}
</style>
