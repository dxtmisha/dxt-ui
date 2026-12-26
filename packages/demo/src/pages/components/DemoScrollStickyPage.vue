<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from 'vue'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const isVisible = ref<boolean>(true)
const contentWidth = ref<number>(1200)
const lifecycleMounted = ref<boolean>(true)
const contextScrollLeft = ref<number>(0)
const stickyScrollLeft = ref<number>(0)
const mainWrapperRef = ref<HTMLElement | null>(null)

const columnCount = computed<number>(() => (contentWidth.value === 1800 ? 12 : 8))
const columns = computed<number[]>(() => Array.from({ length: columnCount.value }, (_, index) => index + 1))
const rows = Array.from({ length: 18 }, (_, index) => index + 1)

const getElements = (): { context: HTMLElement | null, scroll: HTMLElement | null } => {
  const root = mainWrapperRef.value
  if (!root) {
    return { context: null, scroll: null }
  }

  return {
    context: root.querySelector('.d1-scrollSticky__context'),
    scroll: root.querySelector('.d1-scrollSticky__scroll')
  }
}

const syncReadout = (): void => {
  const { context, scroll } = getElements()
  contextScrollLeft.value = Math.round(context?.scrollLeft ?? 0)
  stickyScrollLeft.value = Math.round(scroll?.scrollLeft ?? 0)
}

const toggleWidth = (): void => {
  contentWidth.value = contentWidth.value === 1200 ? 1800 : 1200
}

const scrollToX = (targetLeft: number): void => {
  const { context } = getElements()
  if (context) {
    context.scrollLeft = targetLeft
    syncReadout()
    requestAnimationFrame(syncReadout)
  }
}

const scrollToEnd = (): void => {
  const { context } = getElements()
  if (context) {
    context.scrollLeft = context.scrollWidth - context.clientWidth
    syncReadout()
    requestAnimationFrame(syncReadout)
  }
}

onMounted(() => {
  mainWrapperRef.value?.addEventListener('scroll', syncReadout, { passive: true, capture: true })
  syncReadout()
})

onBeforeUnmount(() => {
  mainWrapperRef.value?.removeEventListener('scroll', syncReadout, { capture: true })
})
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="ScrollSticky">
    <D1Section
      class="demo-scroll-sticky-page"
      description="Sticky horizontal scrollbar synchronized with a tall, wide scrollable container"
    >
      <D1Group label="Sticky Horizontal Scroll Synchronization">
        <p>
          Scroll the page vertically until this tall table fills the viewport — the horizontal scrollbar sticks to the
          bottom edge of the screen and stays synchronized with the table columns.
        </p>

        <DemoFlex align="center">
          <D1Button
            :label="isVisible ? 'Hide Sticky Scrollbar' : 'Show Sticky Scrollbar'"
            size="sm"
            outline
            @click="isVisible = !isVisible"
          />
          <D1Button
            label="Toggle Content Width (1200px / 1800px)"
            size="sm"
            outline
            @click="toggleWidth"
          />
          <D1Button label="Scroll Left (0)" size="sm" text @click="scrollToX(0)"/>
          <D1Button label="Scroll Middle (300)" size="sm" text @click="scrollToX(300)"/>
          <D1Button label="Scroll End" size="sm" text @click="scrollToEnd"/>
        </DemoFlex>

        <DemoValue
          label="state"
          :value="{
            visible: isVisible,
            contentWidth,
            contextScrollLeft,
            stickyScrollLeft
          }"
        />

        <div ref="mainWrapperRef">
          <D1ScrollSticky
            data-testid="demo-scroll-sticky-main"
            :visible="isVisible"
            class="demo-scroll-sticky-page__container"
          >
            <template #default="{ onResize }">
              <div
                class="demo-scroll-sticky-page__wide-content"
                :class="{ 'demo-scroll-sticky-page__wide-content--xl': contentWidth === 1800 }"
              >
                <div class="demo-scroll-sticky-page__toolbar">
                  <strong>Synchronized Tall Table ({{ contentWidth }}px, {{ columnCount }} columns × {{ rows.length }} rows)</strong>
                  <D1Button label="Recalculate Width (onResize)" size="sm" @click="onResize"/>
                </div>

                <div class="demo-scroll-sticky-page__table">
                  <div class="demo-scroll-sticky-page__row demo-scroll-sticky-page__row--header">
                    <div
                      v-for="column in columns"
                      :key="`head-${column}`"
                      class="demo-scroll-sticky-page__cell"
                    >
                      Column {{ column }}
                    </div>
                  </div>
                  <div
                    v-for="row in rows"
                    :key="`row-${row}`"
                    class="demo-scroll-sticky-page__row"
                  >
                    <div
                      v-for="column in columns"
                      :key="`cell-${row}-${column}`"
                      class="demo-scroll-sticky-page__cell"
                    >
                      R{{ row }} · C{{ column }}
                    </div>
                  </div>
                </div>
              </div>
            </template>
          </D1ScrollSticky>
        </div>
      </D1Group>

      <D1Group label="Custom Replacement Slots (#context & #scroll)">
        <D1ScrollSticky
          data-testid="demo-scroll-sticky-slots"
          class="demo-scroll-sticky-page__container"
        >
          <template #context="{ bindsContext }">
            <div
              v-bind="bindsContext"
              data-testid="demo-ss-custom-context"
              tabindex="0"
              role="region"
              aria-label="Custom slot scrollable content"
            >
              <div class="demo-scroll-sticky-page__wide-content">
                <div class="demo-scroll-sticky-page__row demo-scroll-sticky-page__row--header">
                  <div
                    v-for="column in 8"
                    :key="`slot-col-${column}`"
                    class="demo-scroll-sticky-page__cell"
                  >
                    Custom Slot Col {{ column }}
                  </div>
                </div>
              </div>
            </div>
          </template>
          <template #scroll="{ bindsScroll }">
            <div v-bind="bindsScroll" data-testid="demo-ss-custom-scroll"/>
          </template>
        </D1ScrollSticky>
      </D1Group>

      <D1Group label="Accessibility (Keyboard Scroll Region)">
        <D1ScrollSticky class="demo-scroll-sticky-page__container">
          <template #context="{ binds }">
            <div
              v-bind="binds"
              tabindex="0"
              role="region"
              aria-label="Horizontally scrollable release table"
            >
              <div class="demo-scroll-sticky-page__wide-content">
                Focus this scrollable region with Tab and press ArrowLeft / ArrowRight to scroll horizontally (1200px wide).
              </div>
            </div>
          </template>
        </D1ScrollSticky>
      </D1Group>

      <D1Group label="Boundary Cases (Empty, Special Content, No Overflow & Narrow Container)">
        <DemoFlex>
          <DemoBox class="demo-scroll-sticky-page__narrow">
            <D1ScrollSticky data-testid="demo-scroll-sticky-narrow">
              <template #context="{ binds }">
                <div
                  v-bind="binds"
                  tabindex="0"
                  role="region"
                  aria-label="Narrow boundary scrollable content"
                >
                  <div class="demo-scroll-sticky-page__wide-content">
                    Wide content inside a 260px narrow container (0 | Tiếng Việt / Кириллица 🚀 | &lt;img src=x onerror=alert(1)&gt; | AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA)
                  </div>
                </div>
              </template>
            </D1ScrollSticky>
          </DemoBox>
          <DemoBox class="demo-scroll-sticky-page__narrow">
            <D1ScrollSticky data-testid="demo-scroll-sticky-fit">
              <div>Fits within container without horizontal overflow.</div>
            </D1ScrollSticky>
          </DemoBox>
          <DemoBox class="demo-scroll-sticky-page__narrow">
            <D1ScrollSticky/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="SSR & Lifecycle">
        <DemoFlex align="center">
          <D1Button
            :label="lifecycleMounted ? 'Unmount ScrollSticky' : 'Mount ScrollSticky'"
            size="sm"
            outline
            @click="lifecycleMounted = !lifecycleMounted"
          />
          <DemoValue label="Mounted" :value="lifecycleMounted"/>
        </DemoFlex>
        <DemoBox v-if="lifecycleMounted" class="demo-scroll-sticky-page__narrow">
          <D1ScrollSticky>
            <template #context="{ binds }">
              <div
                v-bind="binds"
                tabindex="0"
                role="region"
                aria-label="Lifecycle scrollable content"
              >
                <div class="demo-scroll-sticky-page__wide-content">
                  Mounted and unmounted cleanly via v-if.
                </div>
              </div>
            </template>
          </D1ScrollSticky>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-scroll-sticky-page {
  &__container {
    --d1-scrollSticky-scrollHeight: 16px;

    max-width: 520px;
    border-style: solid;
    border-width: ui.v('?sys.spacing.outline');
    @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.border'));
    border-radius: ui.v('?sys.rounded.lg');
    padding: ui.v('?ref.spacing.4');
  }

  &__wide-content {
    width: 1200px;

    &--xl {
      width: 1800px;
    }
  }

  &__toolbar {
    display: flex;
    align-items: center;
    gap: ui.v('?ref.spacing.4');
    margin-bottom: ui.v('?ref.spacing.4');
  }

  &__table {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  &__row {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: 164px;
    gap: 6px;

    &--header {
      font-weight: 600;
    }
  }

  &__cell {
    padding: 10px 12px;
    border-radius: ui.v('?sys.rounded.sm');
    @include ui.backgroundColor(ui.v('?sys.palette.primary'), ui.v('?sys.opacity.overlay'));
    white-space: nowrap;
  }

  &__narrow {
    max-width: 260px;
    width: 100%;
  }
}
</style>
