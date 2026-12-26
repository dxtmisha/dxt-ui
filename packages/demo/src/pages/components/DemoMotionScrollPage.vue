<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import type { MotionScrollEvent, MotionScrollExpose } from '@dxtmisha/constructor/MotionScroll'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

type MotionScrollTagOption = 'div' | 'section' | 'article'
type VolumeRenderMode = 'windowed' | 'all'
type MixedSlideKind =
  | 'compact-stat'
  | 'article-excerpt'
  | 'metrics-grid'
  | 'media-card'
  | 'data-table'
  | 'chips-tags'
  | 'code-quote'
  | 'interactive-expandable'
type MixedSlideSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
type MixedBadgePalette = 'blue' | 'green' | 'amber' | 'violet' | 'teal' | 'rose' | 'indigo' | 'slate'

interface MixedSlideMetric {
  label: string
  value: string
}

interface MixedSlideRow {
  code: string
  status: string
  amount: string
  region: string
}

interface MixedSlideItem {
  id: number
  pageIndex: number
  kind: MixedSlideKind
  size: MixedSlideSize
  title: string
  subtitle: string
  badgeLabel: string
  badgePalette: MixedBadgePalette
  paragraphs: readonly string[]
  metrics: readonly MixedSlideMetric[]
  rows: readonly MixedSlideRow[]
  tags: readonly string[]
  codeSnippet: string
  quote: string
  multilingual: string
}

interface EventLogEntry {
  index: number
  name: string
  payload: string
}

const tagOptions: readonly MotionScrollTagOption[] = ['div', 'section', 'article']
const thresholdOptions: readonly string[] = ['128px 0px', '32px 0px', '0px']
const stepOptions: readonly number[] = [1, 2]
const slideTotalOptions: readonly number[] = [1000, 2500, 5000]
const SLIDES_PER_PAGE = 25
const MIXED_TOTAL_SLIDES = 100
const MIXED_SLIDES_PER_PAGE = 5
const mixedJumpTargets: readonly number[] = [1, 25, 50, 75, 100]
const mixedKinds: readonly MixedSlideKind[] = [
  'compact-stat',
  'chips-tags',
  'metrics-grid',
  'code-quote',
  'article-excerpt',
  'data-table',
  'media-card',
  'interactive-expandable'
]
const mixedSizes: readonly MixedSlideSize[] = ['xs', 'sm', 'md', 'md', 'lg', 'lg', 'xl', 'sm']
const mixedPalettes: readonly MixedBadgePalette[] = ['blue', 'teal', 'green', 'indigo', 'amber', 'slate', 'violet', 'rose']
const mixedRegions: readonly string[] = ['APAC · Vietnam', 'EMEA · Germany', 'AMER · Canada', 'APAC · Japan', 'EMEA · Poland']
const mixedStatuses: readonly string[] = ['Active', 'Verified', 'Pending', 'Synced']
const mixedTagPool: readonly string[] = [
  'IntersectionObserver',
  'ScrollAnchor',
  'SSR-Safe',
  'Zero-Leak',
  'Touch-Ready',
  'RTL/LTR',
  'WCAG-AA',
  'Tokenized'
]
const mixedParagraphPool: readonly string[] = [
  'MotionScroll observes top and bottom sentinel nodes inside its scroll container and avoids layout thrashing by reading geometry once per frame.',
  'Variable slide heights are supported natively without pre-calculated row heights, keeping mixed articles, tables, and media blocks fluid.',
  'When content is prepended above the viewport, preserveScroll compensates scrollTop by the measured height delta on the next animation frame.',
  'Each slide combines distinct payload types and deterministic data so browser testing can verify clipping, wrapping, and dynamic height mutations.',
  'Bold color-coded slide dividers help visually confirm where each slide begins and ends during rapid wheel, trackpad, or touch scrolling.',
  'Large cards up to ~1000px stress IntersectionObserver thresholds and smooth scroll anchoring across Chromium, Firefox, and Safari.',
  'Structured data tables, syntax blocks, hero SVG panels, and multilingual blocks ensure typography and layout remain crisp at every height tier.',
  'Responsive grids adapt seamlessly down to 375px mobile viewports without introducing horizontal scroll inside the container.'
]

const xssPayload = '<img src=x onerror=alert(1)>'
const unicodePayload = 'Tiếng Việt / Кириллица / العربية / 🚀✨'
const unbrokenText = 'SuperLongUnbrokenMotionScrollTokenWithoutAnySpacesOrHyphens1234567890ABCDEFGHIJKLMNOPQRSTUVWXYZ'

const { eventName, onEvent } = useDemoEvent()

// 1. Basic bidirectional infinite scroll
const basicPage = ref<number>(0)
const basicPages = ref<number[]>([-1, 0, 1, 2])
const basicRef = ref<MotionScrollExpose | undefined>(undefined)

const handleBasicReachTop = (event: MotionScrollEvent): void => {
  if (!basicPages.value.includes(event.page)) {
    basicPages.value = [event.page, ...basicPages.value]
  }
  logEvent('reachTop', event)
}

const handleBasicReachBottom = (event: MotionScrollEvent): void => {
  if (!basicPages.value.includes(event.page)) {
    basicPages.value = [...basicPages.value, event.page]
  }
  logEvent('reachBottom', event)
}

const resetBasic = async (): Promise<void> => {
  basicPage.value = 0
  basicPages.value = [-1, 0, 1, 2]
  await nextTick()
  basicRef.value?.scrollToPage(0)
}

// 1b. High-volume slides (1 000 - 5 000)
const volumeTotalSlides = ref<number>(5000)
const volumeMode = ref<VolumeRenderMode>('windowed')
const volumePage = ref<number>(0)
const volumeRef = ref<MotionScrollExpose | undefined>(undefined)

const volumeTotalPages = computed<number>(() => {
  return Math.ceil(volumeTotalSlides.value / SLIDES_PER_PAGE)
})

const volumeMaxPage = computed<number>(() => {
  return Math.max(0, volumeTotalPages.value - 1)
})

const volumeVisiblePages = computed<number[]>(() => {
  if (volumeMode.value === 'all') {
    return Array.from({ length: volumeTotalPages.value }, (_, index) => index)
  }

  const startPage = Math.max(0, volumePage.value - 1)
  const endPage = Math.min(volumeMaxPage.value, volumePage.value + 1)
  const pages: number[] = []

  for (let currentPage = startPage; currentPage <= endPage; currentPage += 1) {
    pages.push(currentPage)
  }

  return pages
})

const getSlidesForPage = (pageIndex: number): number[] => {
  const startSlide = pageIndex * SLIDES_PER_PAGE + 1
  const endSlide = Math.min(volumeTotalSlides.value, startSlide + SLIDES_PER_PAGE - 1)
  const slides: number[] = []

  for (let slideNumber = startSlide; slideNumber <= endSlide; slideNumber += 1) {
    slides.push(slideNumber)
  }

  return slides
}

const volumeRenderedCount = computed<number>(() => {
  return volumeVisiblePages.value.reduce((total, pageIndex) => {
    return total + getSlidesForPage(pageIndex).length
  }, 0)
})

const volumeMiddleSlide = computed<number>(() => {
  return Math.ceil(volumeTotalSlides.value / 2)
})

const setVolumeTotal = async (total: number): Promise<void> => {
  volumeTotalSlides.value = total
  volumePage.value = 0
  await nextTick()
  volumeRef.value?.scrollToTop()
}

const jumpToVolumeSlide = async (slideNumber: number): Promise<void> => {
  const clampedSlide = Math.max(1, Math.min(volumeTotalSlides.value, slideNumber))
  const targetPage = Math.floor((clampedSlide - 1) / SLIDES_PER_PAGE)
  volumeRef.value?.setPage(targetPage)
  await nextTick()
  volumeRef.value?.scrollToPage(targetPage)
}

// 1c. 100 Mixed-Data & Variable-Size Slides
const mixedSlides: readonly MixedSlideItem[] = Array.from({ length: MIXED_TOTAL_SLIDES }, (_, index) => {
  const id = index + 1
  const kindIndex = index % mixedKinds.length
  const kind = mixedKinds[kindIndex]
  const size = mixedSizes[kindIndex]
  const palette = mixedPalettes[kindIndex]
  const region = mixedRegions[index % mixedRegions.length]
  const pageIndex = Math.floor(index / MIXED_SLIDES_PER_PAGE)
  const paragraphCount = kind === 'article-excerpt'
    ? (index % 2 === 0 ? 10 : 8)
    : kind === 'media-card'
      ? 4
      : kind === 'interactive-expandable'
        ? 4
        : 2
  const rowCount = index % 2 === 0 ? 16 : 12

  return {
    id,
    pageIndex,
    kind,
    size,
    title: `Slide #${id} — ${kind}`,
    subtitle: `${region} · size tier ${size.toUpperCase()} · page ${pageIndex + 1}`,
    badgeLabel: `${size.toUpperCase()} · ${kind}`,
    badgePalette: palette,
    paragraphs: Array.from({ length: paragraphCount }, (_, paragraphIndex) => {
      return mixedParagraphPool[(index + paragraphIndex) % mixedParagraphPool.length]
    }),
    metrics: [
      { label: 'Views', value: `${(id * 147).toLocaleString('en-US')}` },
      { label: 'Latency', value: `${12 + (id % 37)} ms` },
      { label: 'Delta', value: `${id % 3 === 0 ? '-' : '+'}${(id % 19) + 1}.${id % 9}%` }
    ],
    rows: Array.from({ length: rowCount }, (_, rowIndex) => ({
      code: `MS-${String(id).padStart(3, '0')}-${rowIndex + 1}`,
      status: mixedStatuses[(index + rowIndex) % mixedStatuses.length],
      amount: `${((id * 23) + (rowIndex * 185)).toLocaleString('en-US')} USD`,
      region: mixedRegions[(index + rowIndex) % mixedRegions.length]
    })),
    tags: Array.from({ length: 3 + (index % 4) }, (_, tagIndex) => {
      return mixedTagPool[(index + tagIndex) % mixedTagPool.length]
    }),
    codeSnippet: JSON.stringify({
      slide: id,
      page: pageIndex + 1,
      size,
      kind,
      preserveScroll: true,
      threshold: '160px 0px'
    }, null, 2),
    quote: `Deterministic snapshot #${id}: consistent typography and height variance across ${region}.`,
    multilingual: 'Tiếng Việt (Chào) · Кириллица (Привет) · العربية (مرحبا)'
  }
})

const mixedMode = ref<VolumeRenderMode>('windowed')
const mixedPage = ref<number>(0)
const mixedRef = ref<MotionScrollExpose | undefined>(undefined)
const expandedMixedIds = ref<number[]>([])
const mixedDomAddedCount = ref<number>(0)
const mixedDomRemovedCount = ref<number>(0)
const mixedLastTransition = ref<string>('initial mount')

const mixedTotalPages = computed<number>(() => Math.ceil(MIXED_TOTAL_SLIDES / MIXED_SLIDES_PER_PAGE))
const mixedMaxPage = computed<number>(() => Math.max(0, mixedTotalPages.value - 1))

const mixedVisiblePages = computed<number[]>(() => {
  if (mixedMode.value === 'all') {
    return Array.from({ length: mixedTotalPages.value }, (_, index) => index)
  }

  const startPage = Math.max(0, mixedPage.value - 1)
  const endPage = Math.min(mixedMaxPage.value, mixedPage.value + 1)
  const pages: number[] = []

  for (let currentPage = startPage; currentPage <= endPage; currentPage += 1) {
    pages.push(currentPage)
  }

  return pages
})

const getMixedSlidesForPage = (pageIndex: number): MixedSlideItem[] => {
  const startIndex = pageIndex * MIXED_SLIDES_PER_PAGE
  return mixedSlides.slice(startIndex, startIndex + MIXED_SLIDES_PER_PAGE)
}

const mixedRenderedCount = computed<number>(() => {
  return mixedVisiblePages.value.reduce((total, pageIndex) => {
    return total + getMixedSlidesForPage(pageIndex).length
  }, 0)
})

const mixedMountedIds = computed<number[]>(() => {
  const ids: number[] = []
  for (const pageIndex of mixedVisiblePages.value) {
    for (const slide of getMixedSlidesForPage(pageIndex)) {
      ids.push(slide.id)
    }
  }
  return ids
})

const mixedMountedRange = computed<string>(() => {
  const ids = mixedMountedIds.value
  if (ids.length === 0) {
    return 'none'
  }
  return `#${ids[0]}–#${ids[ids.length - 1]} (${ids.length} / ${MIXED_TOTAL_SLIDES})`
})

watch(mixedMountedIds, (nextIds, previousIds) => {
  const previousSet = new Set(previousIds)
  const nextSet = new Set(nextIds)
  const addedIds = nextIds.filter(id => !previousSet.has(id))
  const removedIds = previousIds.filter(id => !nextSet.has(id))

  if (addedIds.length > 0 || removedIds.length > 0) {
    mixedDomAddedCount.value += addedIds.length
    mixedDomRemovedCount.value += removedIds.length
    mixedLastTransition.value = `+${addedIds.length} mounted / -${removedIds.length} unmounted`
  }
})

const isMixedExpanded = (id: number): boolean => {
  return expandedMixedIds.value.includes(id)
}

const toggleMixedExpanded = (id: number): void => {
  if (isMixedExpanded(id)) {
    expandedMixedIds.value = expandedMixedIds.value.filter(item => item !== id)
    return
  }

  expandedMixedIds.value = [...expandedMixedIds.value, id]
}

const interactiveMixedIds: readonly number[] = mixedSlides
  .filter(slide => slide.kind === 'interactive-expandable')
  .map(slide => slide.id)

const allInteractiveExpanded = computed<boolean>(() => {
  return interactiveMixedIds.every(id => expandedMixedIds.value.includes(id))
})

const toggleAllMixedExpanded = (): void => {
  if (allInteractiveExpanded.value) {
    expandedMixedIds.value = []
    return
  }

  expandedMixedIds.value = [...interactiveMixedIds]
}

const jumpToMixedSlide = async (slideNumber: number): Promise<void> => {
  const clampedSlide = Math.max(1, Math.min(MIXED_TOTAL_SLIDES, slideNumber))
  const targetPage = Math.floor((clampedSlide - 1) / MIXED_SLIDES_PER_PAGE)
  mixedRef.value?.setPage(targetPage)
  await nextTick()
  mixedRef.value?.scrollToPage(targetPage)
}

// 2. Bounded minPage / maxPage / step
const boundedPage = ref<number>(0)
const boundedStep = ref<number>(1)
const boundedRef = ref<MotionScrollExpose | undefined>(undefined)

const shiftBounded = (delta: number): void => {
  boundedRef.value?.setPage(boundedPage.value + delta * boundedStep.value)
}

// 3. preserveScroll & threshold telemetry
const preserveEnabled = ref<boolean>(true)
const preserveThreshold = ref<string>('32px 0px')
const preservePage = ref<number>(0)
const preservePages = ref<number[]>([0, 1, 2, 3])
const preserveRef = ref<MotionScrollExpose | undefined>(undefined)
const telemetryBefore = ref<string>('scrollTop=0 / scrollHeight=0')
const telemetryAfter = ref<string>('scrollTop=0 / scrollHeight=0')
const prependCount = ref<number>(0)

const captureTelemetry = (): string => {
  const element = preserveRef.value?.elementHtml
  if (!element) {
    return 'scrollTop=0 / scrollHeight=0'
  }
  return `scrollTop=${Math.round(element.scrollTop)} / scrollHeight=${element.scrollHeight}`
}

const prependPageWithTelemetry = async (targetPage: number): Promise<void> => {
  if (preservePages.value.includes(targetPage)) {
    return
  }

  telemetryBefore.value = captureTelemetry()
  preservePages.value = [targetPage, ...preservePages.value]
  prependCount.value += 1

  await nextTick()
  requestAnimationFrame(() => {
    telemetryAfter.value = captureTelemetry()
  })
}

const handlePreserveReachTop = (event: MotionScrollEvent): void => {
  void prependPageWithTelemetry(event.page)
  logEvent('reachTop', event)
}

const triggerManualPrepend = (): void => {
  const minLoaded = Math.min(...preservePages.value)
  const previousPage = minLoaded - 1
  preserveRef.value?.setPage(previousPage)
  void prependPageWithTelemetry(previousPage)
}

const resetPreserve = async (): Promise<void> => {
  preservePage.value = 0
  preservePages.value = [0, 1, 2, 3]
  prependCount.value = 0
  telemetryBefore.value = 'scrollTop=0 / scrollHeight=0'
  await nextTick()
  if (preserveRef.value?.elementHtml) {
    preserveRef.value.elementHtml.scrollTop = 180
  }
  telemetryAfter.value = captureTelemetry()
}

// 4. Disabled state
const isDisabled = ref<boolean>(false)
const disabledPage = ref<number>(0)
const disabledEventsCount = ref<number>(0)
const disabledRef = ref<MotionScrollExpose | undefined>(undefined)

const handleDisabledPageChange = (event: MotionScrollEvent): void => {
  disabledEventsCount.value += 1
  logEvent('pageChange', event)
}

// 5. Polymorphic tag & modelPage precedence
const activeTag = ref<MotionScrollTagOption>('section')
const precedenceModelPage = ref<number>(3)
const precedencePage = ref<number>(0)
const tagRef = ref<MotionScrollExpose | undefined>(undefined)

// 6. Exposed methods panel
const exposePage = ref<number>(0)
const exposeRef = ref<MotionScrollExpose | undefined>(undefined)
const exposeReadout = ref<string>('page=0 | min=false | max=false | element=HTMLDivElement')

const refreshExposeReadout = (): void => {
  const instance = exposeRef.value
  if (!instance) {
    exposeReadout.value = 'unmounted'
    return
  }

  const tagName = instance.elementHtml?.tagName ?? 'undefined'
  exposeReadout.value = `page=${instance.getPage()} | min=${instance.isAtMin()} | max=${instance.isAtMax()} | element=${tagName}`
}

const callExposeSetPage = (page: number): void => {
  exposeRef.value?.setPage(page)
  refreshExposeReadout()
}

const callExposeScrollToPage = (page: number): void => {
  exposeRef.value?.scrollToPage(page)
  refreshExposeReadout()
}

const callExposeScrollTop = (): void => {
  exposeRef.value?.scrollToTop()
  refreshExposeReadout()
}

const callExposeScrollBottom = (): void => {
  exposeRef.value?.scrollToBottom()
  refreshExposeReadout()
}

// 7. Live Event Log
const eventLog = ref<EventLogEntry[]>([])
const eventCounter = ref<number>(0)
const eventCounts = ref<Record<string, number>>({
  'pageChange': 0,
  'reachTop': 0,
  'reachBottom': 0,
  'update:page': 0,
  'update:modelPage': 0
})

const logEvent = (name: string, payload: unknown): void => {
  eventCounter.value += 1
  eventCounts.value = {
    ...eventCounts.value,
    [name]: (eventCounts.value[name] ?? 0) + 1
  }
  eventLog.value = [
    {
      index: eventCounter.value,
      name,
      payload: JSON.stringify(payload)
    },
    ...eventLog.value
  ].slice(0, 12)
  onEvent(name, payload)
}

const clearEventLog = (): void => {
  eventLog.value = []
  eventCounter.value = 0
  eventCounts.value = {
    'pageChange': 0,
    'reachTop': 0,
    'reachBottom': 0,
    'update:page': 0,
    'update:modelPage': 0
  }
}

// 8. Boundaries & Lifecycle
const isLifecycleMounted = ref<boolean>(true)
const lifecyclePage = ref<number>(0)
const a11yPage = ref<number>(0)
const a11yRef = ref<MotionScrollExpose | undefined>(undefined)
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="MotionScroll">
    <D1Section
      class="demo-motion-scroll-page"
      description="Bidirectional infinite scroll container with sentinel edge detection, bounded page state, and scroll-offset preservation."
    >
      <!-- 1. Basic Bidirectional Infinite Scroll -->
      <D1Group label="Basic Bidirectional Infinite Scroll (v-model:page)">
        <DemoFlex>
          <D1Button
            data-testid="btn-basic-top"
            label="Scroll Top"
            size="sm"
            @click="basicRef?.scrollToTop()"
          />
          <D1Button
            data-testid="btn-basic-center"
            label="Scroll Page 0"
            size="sm"
            outline
            @click="basicRef?.scrollToPage(0)"
          />
          <D1Button
            data-testid="btn-basic-bottom"
            label="Scroll Bottom"
            size="sm"
            outline
            @click="basicRef?.scrollToBottom()"
          />
          <D1Button
            data-testid="btn-basic-reset"
            label="Reset"
            size="sm"
            outline
            @click="resetBasic"
          />
        </DemoFlex>

        <D1MotionScroll
          ref="basicRef"
          v-model:page="basicPage"
          class="demo-motion-scroll-page__scroller"
          data-testid="motion-scroll-basic"
          :max-page="6"
          :min-page="-6"
          threshold="48px 0px"
          @page-change="logEvent('pageChange', $event)"
          @reach-bottom="handleBasicReachBottom"
          @reach-top="handleBasicReachTop"
          @update:model-page="logEvent('update:modelPage', $event)"
          @update:page="logEvent('update:page', $event)"
        >
          <template #default="{ page, isAtMin, isAtMax }">
            <div class="demo-motion-scroll-page__status">
              <span>Slot page: {{ page }}</span>
              <D1Badge
                :label="isAtMin ? 'At min' : isAtMax ? 'At max' : 'Scrolling'"
                overlap="static"
                :palette="isAtMin || isAtMax ? 'warning' : 'primary'"
              />
            </div>
            <div
              v-for="item in basicPages"
              :key="`basic-${item}`"
              class="demo-motion-scroll-page__item"
              :data-motion-scroll-page="item"
            >
              <strong>Page {{ item }}</strong>
              <span>Bidirectional timeline block #{{ item }}</span>
            </div>
          </template>
        </D1MotionScroll>

        <DemoValue data-testid="value-basic-page" label="Active v-model:page" :value="basicPage"/>
        <DemoValue data-testid="value-basic-pages" label="Loaded Pages" :value="basicPages.join(', ')"/>
      </D1Group>

      <!-- 1b. High-Volume Slides (1 000 - 5 000) -->
      <D1Group label="High-Volume Slides (1 000 – 5 000)">
        <DemoFlex>
          <D1Button
            v-for="totalOption in slideTotalOptions"
            :key="`volume-total-${totalOption}`"
            :data-testid="`btn-volume-${totalOption}`"
            :label="`${totalOption.toLocaleString('en-US')} slides`"
            :outline="volumeTotalSlides !== totalOption"
            size="sm"
            @click="setVolumeTotal(totalOption)"
          />
          <D1Button
            data-testid="btn-volume-mode-windowed"
            label="Windowed (3 pages)"
            :outline="volumeMode !== 'windowed'"
            size="sm"
            @click="volumeMode = 'windowed'"
          />
          <D1Button
            data-testid="btn-volume-mode-all"
            label="All DOM"
            :outline="volumeMode !== 'all'"
            size="sm"
            @click="volumeMode = 'all'"
          />
        </DemoFlex>

        <DemoFlex>
          <D1Button
            data-testid="btn-volume-jump-first"
            label="Slide #1"
            size="sm"
            outline
            @click="jumpToVolumeSlide(1)"
          />
          <D1Button
            data-testid="btn-volume-jump-mid"
            :label="`Slide #${volumeMiddleSlide}`"
            size="sm"
            outline
            @click="jumpToVolumeSlide(volumeMiddleSlide)"
          />
          <D1Button
            data-testid="btn-volume-jump-last"
            :label="`Last Slide (#${volumeTotalSlides})`"
            size="sm"
            outline
            @click="jumpToVolumeSlide(volumeTotalSlides)"
          />
        </DemoFlex>

        <D1MotionScroll
          ref="volumeRef"
          v-model:page="volumePage"
          class="demo-motion-scroll-page__scroller demo-motion-scroll-page__scroller--tall"
          data-testid="motion-scroll-volume"
          :max-page="volumeMaxPage"
          :min-page="0"
          threshold="160px 0px"
          @page-change="logEvent('pageChange', $event)"
        >
          <template #default="{ page, isAtMin, isAtMax }">
            <div class="demo-motion-scroll-page__status" data-testid="volume-slot-readout">
              <span>Page {{ page + 1 }} / {{ volumeTotalPages }} ({{ volumeMode }})</span>
              <D1Badge
                :label="isAtMin ? 'Start' : isAtMax ? 'End' : `${volumeRenderedCount} DOM slides`"
                overlap="static"
                :palette="isAtMin || isAtMax ? 'warning' : 'primary'"
              />
            </div>

            <div
              v-for="pageIndex in volumeVisiblePages"
              :key="`volume-page-${volumeTotalSlides}-${volumeMode}-${pageIndex}`"
              class="demo-motion-scroll-page__volume-page"
              :data-motion-scroll-page="pageIndex"
            >
              <div class="demo-motion-scroll-page__volume-header">
                Page {{ pageIndex + 1 }} (slides {{ pageIndex * SLIDES_PER_PAGE + 1 }}–{{ Math.min(volumeTotalSlides, (pageIndex + 1) * SLIDES_PER_PAGE) }})
              </div>
              <div
                v-for="slideNumber in getSlidesForPage(pageIndex)"
                :key="`volume-slide-${slideNumber}`"
                class="demo-motion-scroll-page__slide"
                data-testid="volume-slide-item"
              >
                <strong>Slide #{{ slideNumber }}</strong>
                <span class="demo-motion-scroll-page__slide-meta">
                  Page {{ pageIndex + 1 }} / {{ volumeTotalPages }}
                </span>
              </div>
            </div>
          </template>
        </D1MotionScroll>

        <DemoValue data-testid="value-volume-total" label="Total Slides" :value="volumeTotalSlides"/>
        <DemoValue data-testid="value-volume-page" label="Active Page" :value="`${volumePage + 1} / ${volumeTotalPages}`"/>
        <DemoValue data-testid="value-volume-rendered" label="Rendered DOM Slides" :value="volumeRenderedCount"/>
      </D1Group>

      <!-- 1c. 100 Mixed-Data & Variable-Size Slides -->
      <D1Group label="100 Mixed-Data & Variable-Size Slides">
        <DemoFlex>
          <D1Button
            data-testid="btn-mixed-mode-windowed"
            label="Windowed (3 pages · dynamic DOM)"
            :outline="mixedMode !== 'windowed'"
            size="sm"
            @click="mixedMode = 'windowed'"
          />
          <D1Button
            data-testid="btn-mixed-mode-all"
            label="All 100 DOM"
            :outline="mixedMode !== 'all'"
            size="sm"
            @click="mixedMode = 'all'"
          />
          <D1Button
            data-testid="btn-mixed-expand-toggle"
            :label="allInteractiveExpanded ? 'Collapse All Interactive' : 'Expand All Interactive'"
            size="sm"
            outline
            @click="toggleAllMixedExpanded"
          />
        </DemoFlex>

        <DemoFlex>
          <D1Button
            v-for="target in mixedJumpTargets"
            :key="`mixed-jump-${target}`"
            :data-testid="`btn-mixed-jump-${target}`"
            :label="`Slide #${target}`"
            size="sm"
            outline
            @click="jumpToMixedSlide(target)"
          />
        </DemoFlex>

        <D1MotionScroll
          ref="mixedRef"
          v-model:page="mixedPage"
          class="demo-motion-scroll-page__scroller demo-motion-scroll-page__scroller--mixed"
          data-testid="motion-scroll-mixed"
          :max-page="mixedMaxPage"
          :min-page="0"
          threshold="160px 0px"
          @page-change="logEvent('pageChange', $event)"
        >
          <template #default="{ page }">
            <div class="demo-motion-scroll-page__status" data-testid="mixed-slot-readout">
              <span>Page {{ page + 1 }} / {{ mixedTotalPages }} ({{ mixedMode }})</span>
              <D1Badge
                :label="`${mixedRenderedCount} DOM slides`"
                overlap="static"
                palette="indigo"
              />
            </div>

            <div
              v-for="pageIndex in mixedVisiblePages"
              :key="`mixed-page-${mixedMode}-${pageIndex}`"
              class="demo-motion-scroll-page__volume-page"
              :data-motion-scroll-page="pageIndex"
            >
              <div class="demo-motion-scroll-page__volume-header">
                Page {{ pageIndex + 1 }} / {{ mixedTotalPages }} (slides {{ pageIndex * MIXED_SLIDES_PER_PAGE + 1 }}–{{ Math.min(MIXED_TOTAL_SLIDES, (pageIndex + 1) * MIXED_SLIDES_PER_PAGE) }})
              </div>

              <article
                v-for="slide in getMixedSlidesForPage(pageIndex)"
                :key="`mixed-slide-${slide.id}`"
                class="demo-motion-scroll-page__mixed-card"
                :class="[
                  `demo-motion-scroll-page__mixed-card--${slide.size}`,
                  `d1-palette--${slide.badgePalette}`
                ]"
                :data-slide-kind="slide.kind"
                :data-slide-size="slide.size"
                data-testid="mixed-slide-item"
              >
                <div
                  class="demo-motion-scroll-page__slide-divider"
                  data-testid="mixed-slide-divider"
                >
                  <span>SLIDE #{{ slide.id }}</span>
                  <span>{{ slide.size.toUpperCase() }} · {{ slide.kind }}</span>
                </div>

                <div class="demo-motion-scroll-page__mixed-body">
                  <header class="demo-motion-scroll-page__mixed-header">
                    <div>
                      <strong>{{ slide.title }}</strong>
                      <div class="demo-motion-scroll-page__slide-meta">{{ slide.subtitle }}</div>
                    </div>
                    <D1Badge
                      :label="slide.badgeLabel"
                      overlap="static"
                      :palette="slide.badgePalette"
                    />
                  </header>

                  <!-- 1. compact-stat (xs) -->
                  <div v-if="slide.kind === 'compact-stat'" class="demo-motion-scroll-page__compact-row">
                    <span>{{ slide.metrics[0].label }}:</span>
                    <strong>{{ slide.metrics[0].value }}</strong>
                    <span class="demo-motion-scroll-page__slide-meta">({{ slide.metrics[2].value }})</span>
                  </div>

                  <!-- 2. chips-tags (sm) -->
                  <div v-else-if="slide.kind === 'chips-tags'" class="demo-motion-scroll-page__chips">
                    <D1Chip
                      v-for="tag in slide.tags"
                      :key="`chip-${slide.id}-${tag}`"
                      :label="tag"
                      size="sm"
                    />
                  </div>

                  <!-- 3. metrics-grid (md) -->
                  <div v-else-if="slide.kind === 'metrics-grid'" class="demo-motion-scroll-page__stack">
                    <div class="demo-motion-scroll-page__metrics-grid">
                      <div
                        v-for="metric in slide.metrics"
                        :key="`metric-${slide.id}-${metric.label}`"
                        class="demo-motion-scroll-page__metric-tile"
                      >
                        <span class="demo-motion-scroll-page__slide-meta">{{ metric.label }}</span>
                        <strong>{{ metric.value }}</strong>
                      </div>
                    </div>
                    <p
                      v-for="(paragraph, paragraphIndex) in slide.paragraphs"
                      :key="`metric-paragraph-${slide.id}-${paragraphIndex}`"
                      class="demo-motion-scroll-page__paragraph"
                    >
                      {{ paragraph }}
                    </p>
                    <div class="demo-motion-scroll-page__chips">
                      <D1Chip
                        v-for="tag in slide.tags"
                        :key="`metric-chip-${slide.id}-${tag}`"
                        :label="tag"
                        size="sm"
                      />
                    </div>
                  </div>

                  <!-- 4. code-quote (md) -->
                  <div v-else-if="slide.kind === 'code-quote'" class="demo-motion-scroll-page__stack">
                    <blockquote class="demo-motion-scroll-page__quote">{{ slide.quote }}</blockquote>
                    <pre class="demo-motion-scroll-page__code"><code>{{ slide.codeSnippet }}</code></pre>
                    <p class="demo-motion-scroll-page__paragraph">{{ slide.paragraphs[0] }}</p>
                    <div class="demo-motion-scroll-page__metrics-grid">
                      <div
                        v-for="metric in slide.metrics"
                        :key="`code-metric-${slide.id}-${metric.label}`"
                        class="demo-motion-scroll-page__metric-tile"
                      >
                        <span class="demo-motion-scroll-page__slide-meta">{{ metric.label }}</span>
                        <strong>{{ metric.value }}</strong>
                      </div>
                    </div>
                  </div>

                  <!-- 5. article-excerpt (lg) -->
                  <div v-else-if="slide.kind === 'article-excerpt'" class="demo-motion-scroll-page__stack">
                    <p
                      v-for="(paragraph, paragraphIndex) in slide.paragraphs"
                      :key="`paragraph-${slide.id}-${paragraphIndex}`"
                      class="demo-motion-scroll-page__paragraph"
                    >
                      {{ paragraph }}
                    </p>
                  </div>

                  <!-- 6. data-table (lg) -->
                  <table v-else-if="slide.kind === 'data-table'" class="demo-motion-scroll-page__table">
                    <thead>
                      <tr>
                        <th>Code</th>
                        <th>Status</th>
                        <th>Amount</th>
                        <th>Region</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr v-for="row in slide.rows" :key="row.code">
                        <td>{{ row.code }}</td>
                        <td>{{ row.status }}</td>
                        <td>{{ row.amount }}</td>
                        <td>{{ row.region }}</td>
                      </tr>
                    </tbody>
                  </table>

                  <!-- 7. media-card (xl) -->
                  <div v-else-if="slide.kind === 'media-card'" class="demo-motion-scroll-page__media">
                    <svg
                      aria-hidden="true"
                      class="demo-motion-scroll-page__media-svg"
                      viewBox="0 0 640 320"
                    >
                      <rect fill="currentColor" height="320" opacity="0.08" rx="12" width="640" x="0" y="0"/>
                      <circle cx="148" cy="160" fill="currentColor" opacity="0.22" r="82"/>
                      <rect fill="currentColor" height="34" opacity="0.28" rx="6" width="320" x="260" y="72"/>
                      <rect fill="currentColor" height="22" opacity="0.18" rx="5" width="260" x="260" y="126"/>
                      <rect fill="currentColor" height="18" opacity="0.14" rx="4" width="200" x="260" y="168"/>
                      <rect fill="currentColor" height="16" opacity="0.12" rx="4" width="240" x="260" y="204"/>
                      <rect fill="currentColor" height="14" opacity="0.1" rx="4" width="160" x="260" y="238"/>
                    </svg>
                    <p
                      v-for="(paragraph, paragraphIndex) in slide.paragraphs"
                      :key="`media-paragraph-${slide.id}-${paragraphIndex}`"
                      class="demo-motion-scroll-page__paragraph"
                    >
                      {{ paragraph }}
                    </p>
                    <pre class="demo-motion-scroll-page__code"><code>{{ slide.codeSnippet }}</code></pre>
                    <div class="demo-motion-scroll-page__metrics-grid">
                      <div
                        v-for="metric in slide.metrics"
                        :key="`media-metric-${slide.id}-${metric.label}`"
                        class="demo-motion-scroll-page__metric-tile"
                      >
                        <span class="demo-motion-scroll-page__slide-meta">{{ metric.label }}</span>
                        <strong>{{ metric.value }}</strong>
                      </div>
                    </div>
                    <div class="demo-motion-scroll-page__chips">
                      <D1Chip
                        v-for="tag in slide.tags"
                        :key="`media-chip-${slide.id}-${tag}`"
                        :label="tag"
                        size="sm"
                      />
                    </div>
                  </div>

                  <!-- 8. interactive-expandable (sm <-> xl) -->
                  <div v-else-if="slide.kind === 'interactive-expandable'" class="demo-motion-scroll-page__stack">
                    <DemoFlex>
                      <D1Button
                        :data-testid="`btn-mixed-expand-${slide.id}`"
                        :label="isMixedExpanded(slide.id) ? 'Collapse details' : 'Expand details'"
                        outline
                        size="sm"
                        @click="toggleMixedExpanded(slide.id)"
                      />
                    </DemoFlex>
                    <div v-if="isMixedExpanded(slide.id)" class="demo-motion-scroll-page__expanded">
                      <p
                        v-for="(paragraph, paragraphIndex) in slide.paragraphs"
                        :key="`exp-paragraph-${slide.id}-${paragraphIndex}`"
                        class="demo-motion-scroll-page__paragraph"
                      >
                        {{ paragraph }}
                      </p>
                      <p class="demo-motion-scroll-page__paragraph">{{ slide.multilingual }}</p>
                      <pre class="demo-motion-scroll-page__code"><code>{{ slide.codeSnippet }}</code></pre>
                      <div class="demo-motion-scroll-page__metrics-grid">
                        <div
                          v-for="metric in slide.metrics"
                          :key="`exp-metric-${slide.id}-${metric.label}`"
                          class="demo-motion-scroll-page__metric-tile"
                        >
                          <span class="demo-motion-scroll-page__slide-meta">{{ metric.label }}</span>
                          <strong>{{ metric.value }}</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </template>
        </D1MotionScroll>

        <DemoValue data-testid="value-mixed-total" label="Total Slides" :value="MIXED_TOTAL_SLIDES"/>
        <DemoValue data-testid="value-mixed-page" label="Active Page" :value="`${mixedPage + 1} / ${mixedTotalPages}`"/>
        <DemoValue data-testid="value-mixed-rendered" label="Rendered DOM Slides" :value="mixedRenderedCount"/>
        <DemoValue data-testid="value-mixed-range" label="Mounted Slide Range" :value="mixedMountedRange"/>
        <DemoValue
          data-testid="value-mixed-dom-transitions"
          label="DOM Transitions"
          :value="`${mixedLastTransition} (total +${mixedDomAddedCount} / -${mixedDomRemovedCount})`"
        />
      </D1Group>

      <!-- 2. Bounded minPage / maxPage / step -->
      <D1Group label="Bounded minPage / maxPage / step">
        <DemoFlex>
          <D1Button
            v-for="stepOption in stepOptions"
            :key="`step-${stepOption}`"
            :data-testid="`btn-bounded-step-${stepOption}`"
            :label="`step: ${stepOption}`"
            :outline="boundedStep !== stepOption"
            size="sm"
            @click="boundedStep = stepOption"
          />
          <D1Button
            data-testid="btn-bounded-prev"
            :label="`Prev (-${boundedStep})`"
            size="sm"
            @click="shiftBounded(-1)"
          />
          <D1Button
            data-testid="btn-bounded-next"
            :label="`Next (+${boundedStep})`"
            size="sm"
            @click="shiftBounded(1)"
          />
          <D1Button
            data-testid="btn-bounded-below"
            label="setPage(-99)"
            size="sm"
            outline
            @click="boundedRef?.setPage(-99)"
          />
          <D1Button
            data-testid="btn-bounded-above"
            label="setPage(99)"
            size="sm"
            outline
            @click="boundedRef?.setPage(99)"
          />
        </DemoFlex>

        <D1MotionScroll
          ref="boundedRef"
          v-model:page="boundedPage"
          class="demo-motion-scroll-page__scroller demo-motion-scroll-page__scroller--compact"
          data-testid="motion-scroll-bounded"
          :max-page="4"
          :min-page="-4"
          :step="boundedStep"
          @page-change="logEvent('pageChange', $event)"
        >
          <template #default="{ page, isAtMin, isAtMax }">
            <div class="demo-motion-scroll-page__status" data-testid="bounded-slot-readout">
              page={{ page }} | isAtMin={{ isAtMin }} | isAtMax={{ isAtMax }} | step={{ boundedStep }}
            </div>
            <div
              v-for="item in [-4, -3, -2, -1, 0, 1, 2, 3, 4]"
              :key="`bounded-${item}`"
              class="demo-motion-scroll-page__item"
              :data-motion-scroll-page="item"
            >
              Bounded page {{ item }}
            </div>
          </template>
        </D1MotionScroll>

        <DemoValue data-testid="value-bounded-page" label="Bounded Page" :value="boundedPage"/>
      </D1Group>

      <!-- 3. preserveScroll & threshold Telemetry -->
      <D1Group label="preserveScroll & threshold Telemetry">
        <DemoFlex>
          <D1Button
            data-testid="btn-preserve-toggle"
            :label="`preserveScroll: ${preserveEnabled}`"
            size="sm"
            @click="preserveEnabled = !preserveEnabled"
          />
          <D1Button
            v-for="option in thresholdOptions"
            :key="`threshold-${option}`"
            :data-testid="`btn-threshold-${option.replace(/\s+/g, '-')}`"
            :label="`threshold: ${option}`"
            :outline="preserveThreshold !== option"
            size="sm"
            @click="preserveThreshold = option"
          />
          <D1Button
            data-testid="btn-preserve-prepend"
            label="Prepend Page at Top"
            size="sm"
            outline
            @click="triggerManualPrepend"
          />
          <D1Button
            data-testid="btn-preserve-reset"
            label="Reset Telemetry"
            size="sm"
            outline
            @click="resetPreserve"
          />
        </DemoFlex>

        <D1MotionScroll
          ref="preserveRef"
          v-model:page="preservePage"
          class="demo-motion-scroll-page__scroller"
          data-testid="motion-scroll-preserve"
          :max-page="6"
          :min-page="-6"
          :preserve-scroll="preserveEnabled"
          :threshold="preserveThreshold"
          @reach-top="handlePreserveReachTop"
        >
          <div
            v-for="item in preservePages"
            :key="`preserve-${item}`"
            class="demo-motion-scroll-page__item demo-motion-scroll-page__item--tall"
            :data-motion-scroll-page="item"
          >
            <strong>Section {{ item }}</strong>
            <span>Height-compensated scroll block</span>
          </div>
        </D1MotionScroll>

        <DemoValue data-testid="value-preserve-page" label="Current Page" :value="preservePage"/>
        <DemoValue data-testid="value-preserve-prepends" label="Prepend Count" :value="prependCount"/>
        <DemoValue data-testid="value-preserve-before" label="Before Prepend" :value="telemetryBefore"/>
        <DemoValue data-testid="value-preserve-after" label="After Frame" :value="telemetryAfter"/>
      </D1Group>

      <!-- 4. Disabled State -->
      <D1Group label="Disabled State">
        <DemoFlex>
          <D1Button
            data-testid="btn-disabled-toggle"
            :label="isDisabled ? 'Enable MotionScroll' : 'Disable MotionScroll'"
            size="sm"
            @click="isDisabled = !isDisabled"
          />
          <D1Button
            data-testid="btn-disabled-scroll-bottom"
            label="Scroll Bottom"
            size="sm"
            outline
            @click="disabledRef?.scrollToBottom()"
          />
          <D1Button
            data-testid="btn-disabled-scroll-top"
            label="Scroll Top"
            size="sm"
            outline
            @click="disabledRef?.scrollToTop()"
          />
        </DemoFlex>

        <D1MotionScroll
          ref="disabledRef"
          v-model:page="disabledPage"
          class="demo-motion-scroll-page__scroller demo-motion-scroll-page__scroller--compact"
          data-testid="motion-scroll-disabled"
          :disabled="isDisabled"
          :max-page="5"
          :min-page="-5"
          @page-change="handleDisabledPageChange"
        >
          <div
            v-for="item in [0, 1, 2, 3, 4]"
            :key="`disabled-${item}`"
            class="demo-motion-scroll-page__item"
          >
            Disabled check item {{ item }}
          </div>
        </D1MotionScroll>

        <DemoValue data-testid="value-disabled-state" label="Disabled" :value="isDisabled"/>
        <DemoValue data-testid="value-disabled-page" label="Page" :value="disabledPage"/>
        <DemoValue data-testid="value-disabled-events" label="Edge Events Count" :value="disabledEventsCount"/>
      </D1Group>

      <!-- 5. Polymorphic Tag & modelPage Precedence -->
      <D1Group label="Polymorphic Tag & v-model:modelPage Precedence">
        <DemoFlex>
          <D1Button
            v-for="tagOption in tagOptions"
            :key="`tag-${tagOption}`"
            :data-testid="`btn-tag-${tagOption}`"
            :label="`tag: ${tagOption}`"
            :outline="activeTag !== tagOption"
            size="sm"
            @click="activeTag = tagOption"
          />
          <D1Button
            data-testid="btn-precedence-model"
            label="modelPage = 4"
            size="sm"
            outline
            @click="precedenceModelPage = 4"
          />
          <D1Button
            data-testid="btn-precedence-page"
            label="page = 1"
            size="sm"
            outline
            @click="precedencePage = 1"
          />
        </DemoFlex>

        <D1MotionScroll
          ref="tagRef"
          v-model:model-page="precedenceModelPage"
          v-model:page="precedencePage"
          class="demo-motion-scroll-page__scroller demo-motion-scroll-page__scroller--compact"
          data-testid="motion-scroll-tag"
          :max-page="5"
          :min-page="0"
          :tag="activeTag"
        >
          <template #default="{ page }">
            <div class="demo-motion-scroll-page__status" data-testid="tag-slot-readout">
              tag=&lt;{{ activeTag }}&gt; | active={{ page }} (modelPage={{ precedenceModelPage }}, page={{ precedencePage }})
            </div>
            <div
              v-for="item in [0, 1, 2]"
              :key="`tag-item-${item}`"
              class="demo-motion-scroll-page__item"
            >
              Semantic wrapper item {{ item }}
            </div>
          </template>
        </D1MotionScroll>
      </D1Group>

      <!-- 6. Exposed Methods Panel -->
      <D1Group label="Exposed Methods API">
        <DemoFlex>
          <D1Button data-testid="btn-expose-set-2" label="setPage(2)" size="sm" @click="callExposeSetPage(2)"/>
          <D1Button data-testid="btn-expose-set-neg2" label="setPage(-2)" size="sm" outline @click="callExposeSetPage(-2)"/>
          <D1Button data-testid="btn-expose-scroll-1" label="scrollToPage(1)" size="sm" outline @click="callExposeScrollToPage(1)"/>
          <D1Button data-testid="btn-expose-scroll-top" label="scrollToTop()" size="sm" outline @click="callExposeScrollTop"/>
          <D1Button data-testid="btn-expose-scroll-bottom" label="scrollToBottom()" size="sm" outline @click="callExposeScrollBottom"/>
          <D1Button data-testid="btn-expose-refresh" label="Read Expose" size="sm" outline @click="refreshExposeReadout"/>
        </DemoFlex>

        <D1MotionScroll
          ref="exposeRef"
          v-model:page="exposePage"
          class="demo-motion-scroll-page__scroller demo-motion-scroll-page__scroller--compact"
          data-testid="motion-scroll-expose"
          :max-page="2"
          :min-page="-2"
        >
          <div
            v-for="item in [-2, -1, 0, 1, 2]"
            :key="`expose-${item}`"
            class="demo-motion-scroll-page__item"
            :data-motion-scroll-page="item"
          >
            Marker page {{ item }}
          </div>
        </D1MotionScroll>

        <DemoValue data-testid="value-expose-readout" label="Expose Readout" :value="exposeReadout"/>
      </D1Group>

      <!-- 7. Live Event Log -->
      <D1Group label="Live Event Log">
        <DemoFlex>
          <D1Button data-testid="btn-log-clear" label="Clear Log" size="sm" outline @click="clearEventLog"/>
        </DemoFlex>
        <DemoValue data-testid="value-event-last" label="Last Event Name" :value="eventName || 'none'"/>
        <DemoValue
          data-testid="value-event-counts"
          label="Event Counts"
          :value="JSON.stringify(eventCounts)"
        />
        <DemoBox class="demo-motion-scroll-page__log" data-testid="motion-scroll-event-log">
          <div v-if="eventLog.length === 0" class="demo-motion-scroll-page__empty">
            No events recorded yet. Interact with any MotionScroll above.
          </div>
          <div
            v-for="entry in eventLog"
            :key="entry.index"
            class="demo-motion-scroll-page__log-row"
          >
            <strong>#{{ entry.index }} {{ entry.name }}</strong>
            <code>{{ entry.payload }}</code>
          </div>
        </DemoBox>
      </D1Group>

      <!-- 8. Accessibility (Keyboard & Region Semantics) -->
      <D1Group label="Accessibility (Region Landmark & Keyboard Scrolling)">
        <D1MotionScroll
          ref="a11yRef"
          v-model:page="a11yPage"
          aria-label="Keyboard scrollable timeline"
          class="demo-motion-scroll-page__scroller demo-motion-scroll-page__scroller--compact"
          data-testid="motion-scroll-a11y"
          :max-page="4"
          :min-page="-4"
          role="region"
          tabindex="0"
        >
          <div
            v-for="item in [0, 1, 2, 3, 4, 5]"
            :key="`a11y-${item}`"
            class="demo-motion-scroll-page__item"
            :data-motion-scroll-page="item"
          >
            Focusable row {{ item }} — use ArrowDown / PageDown
          </div>
        </D1MotionScroll>
        <DemoValue data-testid="value-a11y-page" label="Accessible Region Page" :value="a11yPage"/>
      </D1Group>

      <!-- 9. Boundary, Resilience, RTL & Lifecycle -->
      <D1Group label="Boundaries, RTL, XSS Safety & Lifecycle">
        <div class="demo-motion-scroll-page__grid">
          <DemoBox>
            <div class="demo-motion-scroll-page__caption">Empty Slot</div>
            <D1MotionScroll
              class="demo-motion-scroll-page__scroller demo-motion-scroll-page__scroller--mini"
              data-testid="motion-scroll-empty"
            />
          </DemoBox>

          <DemoBox class="demo-motion-scroll-page__narrow">
            <div class="demo-motion-scroll-page__caption">Narrow (240px) + Unbroken Token</div>
            <D1MotionScroll
              class="demo-motion-scroll-page__scroller demo-motion-scroll-page__scroller--mini"
              data-testid="motion-scroll-narrow"
            >
              <div class="demo-motion-scroll-page__wrap">{{ unbrokenText }}</div>
            </D1MotionScroll>
          </DemoBox>

          <DemoBox dir="rtl">
            <div class="demo-motion-scroll-page__caption">Unicode + RTL</div>
            <D1MotionScroll
              class="demo-motion-scroll-page__scroller demo-motion-scroll-page__scroller--mini"
              data-testid="motion-scroll-rtl"
            >
              <div class="demo-motion-scroll-page__item">{{ unicodePayload }}</div>
              <div class="demo-motion-scroll-page__item">الصفحة التالية — تمرير لانهائي</div>
              <div class="demo-motion-scroll-page__item">{{ unicodePayload }}</div>
            </D1MotionScroll>
          </DemoBox>

          <DemoBox>
            <div class="demo-motion-scroll-page__caption">XSS-Safe Slot Text</div>
            <D1MotionScroll
              class="demo-motion-scroll-page__scroller demo-motion-scroll-page__scroller--mini"
              data-testid="motion-scroll-xss"
            >
              <div class="demo-motion-scroll-page__item">{{ xssPayload }}</div>
            </D1MotionScroll>
          </DemoBox>
        </div>

        <DemoFlex>
          <D1Button
            data-testid="btn-lifecycle-toggle"
            :label="isLifecycleMounted ? 'Unmount (v-if=false)' : 'Mount (v-if=true)'"
            size="sm"
            outline
            @click="isLifecycleMounted = !isLifecycleMounted"
          />
        </DemoFlex>
        <D1MotionScroll
          v-if="isLifecycleMounted"
          v-model:page="lifecyclePage"
          class="demo-motion-scroll-page__scroller demo-motion-scroll-page__scroller--mini"
          data-testid="motion-scroll-lifecycle"
        >
          <div class="demo-motion-scroll-page__item">Lifecycle mounted (page={{ lifecyclePage }})</div>
          <div class="demo-motion-scroll-page__item">Observers clean up on unmount</div>
        </D1MotionScroll>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style scoped lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-motion-scroll-page {
  &__scroller {
    height: 240px;
    border-style: solid;
    border-width: 1px;
    @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.border'));
    border-radius: ui.v('?sys.rounded.md');
    @include ui.backgroundColor(ui.v('?sys.palette.surface'));
    @include ui.color(ui.v('?sys.palette.onSurface'));
    padding: ui.v('?sys.spacing.xs');

    &--tall {
      height: 360px;
    }

    &--mixed {
      height: 560px;
    }

    &--compact {
      height: 180px;
    }

    &--mini {
      height: 140px;
    }
  }

  &__volume-page {
    display: flex;
    flex-direction: column;
  }

  &__volume-header {
    padding: ui.v('?sys.spacing.xs') ui.v('?sys.spacing.sm');
    border-bottom-style: solid;
    border-bottom-width: 1px;
    @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.border'));
    @include ui.backgroundColor(ui.v('?sys.palette.primary'), 0.08);
    @include ui.color(ui.v('?sys.palette.primary'));
    font-size: ui.v('?sys.font.labelMd');
    font-weight: 600;
  }

  &__slide {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ui.v('?sys.spacing.xs');
    min-height: 44px;
    padding: ui.v('?sys.spacing.xs') ui.v('?sys.spacing.sm');
    border-bottom-style: solid;
    border-bottom-width: 1px;
    @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.border'));
  }

  &__slide-meta {
    font-size: ui.v('?sys.font.bodySm');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }

  &__mixed-card {
    display: flex;
    flex-direction: column;
    min-width: 0;
    border-top-style: solid;
    border-top-width: 6px;
    @include ui.borderColor(#{var(--d1-palette-basic600)});
    border-bottom-style: solid;
    border-bottom-width: 2px;
    @include ui.backgroundColor(ui.v('?sys.palette.surface'));
  }

  &__slide-divider {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: ui.v('?sys.spacing.xs');
    min-height: 30px;
    padding: ui.v('?sys.spacing.xs') ui.v('?sys.spacing.sm');
    @include ui.backgroundColor(#{var(--d1-palette-basic600)});
    @include ui.color(#{var(--d1-sys-palette-onPrimary)});
    font-size: ui.v('?sys.font.labelMd');
    font-weight: 700;
    letter-spacing: 0.04em;
  }

  &__mixed-body {
    display: flex;
    flex-direction: column;
    gap: ui.v('?sys.spacing.sm');
    padding: ui.v('?sys.spacing.sm');
  }

  &__mixed-header {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: ui.v('?sys.spacing.xs');
  }

  &__compact-row {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: ui.v('?sys.spacing.xs');
  }

  &__chips {
    display: flex;
    flex-wrap: wrap;
    gap: ui.v('?sys.spacing.xs');
  }

  &__metrics-grid {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: ui.v('?sys.spacing.xs');
  }

  &__metric-tile {
    display: flex;
    flex-direction: column;
    gap: ui.v('?sys.spacing.xs');
    padding: ui.v('?sys.spacing.xs') ui.v('?sys.spacing.sm');
    border-style: solid;
    border-width: 1px;
    border-radius: ui.v('?sys.rounded.sm');
    @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.border'));
    @include ui.backgroundColor(ui.v('?sys.palette.primary'), 0.04);
  }

  &__stack {
    display: flex;
    flex-direction: column;
    gap: ui.v('?sys.spacing.xs');
  }

  &__paragraph {
    margin: 0;
    line-height: 1.5;
  }

  &__quote {
    margin: 0;
    padding-inline-start: ui.v('?sys.spacing.sm');
    border-inline-start-style: solid;
    border-inline-start-width: 3px;
    @include ui.borderColor(ui.v('?sys.palette.primary'));
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
    font-style: italic;
  }

  &__code {
    margin: 0;
    padding: ui.v('?sys.spacing.xs') ui.v('?sys.spacing.sm');
    border-radius: ui.v('?sys.rounded.sm');
    @include ui.backgroundColor(ui.v('?sys.palette.onSurface'), 0.06);
    font-size: ui.v('?sys.font.bodySm');
    overflow-x: auto;
  }

  &__table {
    width: 100%;
    table-layout: fixed;
    border-collapse: collapse;
    font-size: ui.v('?sys.font.bodySm');

    th,
    td {
      padding: ui.v('?sys.spacing.xs');
      text-align: start;
      border-bottom-style: solid;
      border-bottom-width: 1px;
      @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.border'));
      overflow-wrap: anywhere;
    }

    th {
      font-weight: 600;
      @include ui.backgroundColor(ui.v('?sys.palette.primary'), 0.06);
    }
  }

  &__media {
    display: flex;
    flex-direction: column;
    gap: ui.v('?sys.spacing.xs');
  }

  &__media-svg {
    display: block;
    width: 100%;
    max-width: 640px;
    height: auto;
    @include ui.color(#{var(--d1-palette-basic600)});
  }

  &__expanded {
    display: flex;
    flex-direction: column;
    gap: ui.v('?sys.spacing.sm');
    padding: ui.v('?sys.spacing.md');
    border-radius: ui.v('?sys.rounded.sm');
    @include ui.backgroundColor(ui.v('?sys.palette.primary'), 0.05);
  }

  &__status {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: ui.v('?sys.spacing.xs');
    padding: ui.v('?sys.spacing.xs');
    border-bottom-style: solid;
    border-bottom-width: 1px;
    @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.border'));
    font-size: ui.v('?sys.font.bodySm');
  }

  &__item {
    display: flex;
    flex-direction: column;
    gap: ui.v('?sys.spacing.xs');
    min-height: 76px;
    padding: ui.v('?sys.spacing.sm');
    border-bottom-style: solid;
    border-bottom-width: 1px;
    @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.border'));

    &--tall {
      min-height: 120px;
    }
  }

  &__log {
    max-height: 220px;
    overflow-y: auto;
  }

  &__log-row {
    display: flex;
    flex-wrap: wrap;
    gap: ui.v('?sys.spacing.xs');
    padding: ui.v('?sys.spacing.xs') 0;
    border-bottom-style: solid;
    border-bottom-width: 1px;
    @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.border'));
    font-size: ui.v('?sys.font.bodySm');
  }

  &__empty {
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
    font-size: ui.v('?sys.font.bodySm');
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: ui.v('?sys.spacing.sm');
  }

  &__narrow {
    max-width: 240px;
  }

  &__caption {
    margin-bottom: ui.v('?sys.spacing.xs');
    font-size: ui.v('?sys.font.labelMd');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }

  &__wrap {
    overflow-wrap: anywhere;
    padding: ui.v('?sys.spacing.xs');
  }
}
</style>
