<script setup lang="ts">
import { ref } from 'vue'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const isVisible = ref<boolean>(true)
const contentWidth = ref<number>(1200)
const lifecycleMounted = ref<boolean>(true)

const toggleWidth = (): void => {
  contentWidth.value = contentWidth.value === 1200 ? 1800 : 1200
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="ScrollSticky">
    <D1Section class="demo-scroll-sticky-page" description="Helper component for horizontal scroll synchronization with sticky positioning">
      <D1Group label="Sticky Horizontal Scroll Synchronization">
        <p>Scroll the page vertically to observe the synchronized horizontal scrollbar sticking to the bottom of the viewport.</p>
        <DemoFlex>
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
        </DemoFlex>
        <DemoValue label="state" :value="{ visible: isVisible, contentWidth }"/>

        <div class="demo-scroll-sticky-page__spacer-top">
          Scroll down to inspect sticky scrollbar behavior
        </div>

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
              <h3>Synchronized Horizontal Scroll ({{ contentWidth }}px)</h3>
              <p>This area exceeds the 480px container width to trigger synchronized horizontal scrolling.</p>
              <D1Button label="Recalculate Width (onResize)" size="sm" @click="onResize"/>
              <div class="demo-scroll-sticky-page__banner">
                Inner scrollable area
              </div>
            </div>
          </template>
        </D1ScrollSticky>

        <div class="demo-scroll-sticky-page__spacer-bottom">
          Scroll up to inspect sticky pinning again
        </div>
      </D1Group>

      <D1Group label="Custom Replacement Slots (#context & #scroll)">
        <D1ScrollSticky
          data-testid="demo-scroll-sticky-slots"
          class="demo-scroll-sticky-page__container"
        >
          <template #context="{ bindsContext }">
            <div v-bind="bindsContext" data-testid="demo-ss-custom-context">
              <div class="demo-scroll-sticky-page__wide-content">
                Custom #context slot content (1200px wide)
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
                Focus this scrollable region with Tab and press ArrowLeft / ArrowRight to scroll horizontally.
              </div>
            </div>
          </template>
        </D1ScrollSticky>
      </D1Group>

      <D1Group label="Boundary Cases (Empty, Special Content, No Overflow & Narrow Container)">
        <DemoFlex>
          <DemoBox class="demo-scroll-sticky-page__narrow">
            <D1ScrollSticky data-testid="demo-scroll-sticky-narrow">
              <div class="demo-scroll-sticky-page__wide-content">
                Wide content inside a 260px narrow container (0 | Tiếng Việt / Кириллица 🚀 | &lt;img src=x onerror=alert(1)&gt; | AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA)
              </div>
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
            <div class="demo-scroll-sticky-page__wide-content">
              Mounted and unmounted cleanly via v-if.
            </div>
          </D1ScrollSticky>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-scroll-sticky-page {
  &__spacer-top {
    height: 40vh;
    display: flex;
    align-items: flex-end;
    padding-bottom: ui.v('?ref.spacing.4');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }

  &__spacer-bottom {
    height: 40vh;
    padding-top: ui.v('?ref.spacing.4');
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));
  }

  &__container {
    max-width: 480px;
    border-style: solid;
    border-width: ui.v('?sys.spacing.outline');
    @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.outline'));
    border-radius: ui.v('?sys.rounded.lg');
    padding: ui.v('?ref.spacing.4');
  }

  &__wide-content {
    width: 1200px;

    &--xl {
      width: 1800px;
    }
  }

  &__banner {
    height: 220px;
    @include ui.backgroundColor(ui.v('?sys.palette.primary'), ui.v('?sys.opacity.overlay'));
    margin-top: ui.v('?ref.spacing.4');
    border-radius: ui.v('?sys.rounded.md');
    display: flex;
    align-items: center;
    justify-content: center;
    @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.high'));
  }

  &__narrow {
    max-width: 260px;
    width: 100%;
  }
}
</style>
