<script setup lang="ts">
import { ref } from 'vue'
import type { ConstrExpose } from '@dxtmisha/functional'
import type { PageMainExpose } from '@dxtmisha/constructor/PageMain'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const tags = ['main', 'section', 'article', 'div'] as const

const dynamicTag = ref<string>('main')
const dynamicArea = ref<string | undefined>('page')
const isMounted = ref<boolean>(true)
const clickCount = ref<number>(0)

const pageMainReference = ref<ConstrExpose<HTMLElement, PageMainExpose>>()
const elementInfo = ref<string>('Click button to inspect elementHtml')

const inspectElement = (): void => {
  const element = pageMainReference.value?.elementHtml
  if (element instanceof HTMLElement) {
    elementInfo.value = `<${element.tagName.toLowerCase()} class="${element.className}">`
  } else {
    elementInfo.value = 'undefined'
  }
}
</script>

<template>
  <D1Page label="PageMain" tag="div" tag-header="h1">
    <D1Section
      class="demo-page-main-page"
      description="A lightweight semantic <main> layout container with global adaptive paddings (--d1-layout-paddingX, --d1-layout-paddingY), vertical gap (--d1-layout-gapY), default slot, and area context propagation."
    >
      <D1Group label="Basic Usage (Default Global Paddings & Gap)">
        <DemoBox>
          <D1PageMain class="demo-page-main-page__frame" data-testid="demo-page-main-default">
            <div class="demo-page-main-page__sample">
              First block inside D1PageMain (tag="main", area="page")
            </div>
            <div class="demo-page-main-page__sample">
              Second block — separated by --d1-pageMain-gap (var(--d1-layout-gapY))
            </div>
          </D1PageMain>
        </DemoBox>
      </D1Group>

      <D1Group label="Spacing Token Overrides (--d1-pageMain-paddingX, --d1-pageMain-paddingY, --d1-pageMain-gap)">
        <DemoBox>
          <D1PageMain class="demo-page-main-page__frame demo-page-main-page__padding-none" tag="div">
            <div class="demo-page-main-page__sample">--d1-pageMain-paddingX: 0px; --d1-pageMain-paddingY: 0px</div>
            <div class="demo-page-main-page__sample">Zero padding, default vertical gap</div>
          </D1PageMain>
        </DemoBox>
        <DemoBox>
          <D1PageMain class="demo-page-main-page__frame demo-page-main-page__spacing-large" tag="div">
            <div class="demo-page-main-page__sample">--d1-pageMain-paddingX: 48px; --d1-pageMain-paddingY: 32px</div>
            <div class="demo-page-main-page__sample">--d1-pageMain-gap: 24px</div>
          </D1PageMain>
        </DemoBox>
      </D1Group>

      <D1Group label="Interactive Tag & Area Context (Integration with D1Area)">
        <DemoFlex>
          <D1Button
            v-for="tagOption in tags"
            :key="tagOption"
            size="sm"
            :primary="dynamicTag === tagOption"
            :label="`tag: ${tagOption}`"
            @click="dynamicTag = tagOption"
          />
        </DemoFlex>
        <DemoFlex>
          <D1Button size="sm" :primary="dynamicArea === 'page'" label="area: page" @click="dynamicArea = 'page'"/>
          <D1Button size="sm" :primary="dynamicArea === 'section'" label="area: section" @click="dynamicArea = 'section'"/>
          <D1Button size="sm" :primary="dynamicArea === 'content'" label="area: content" @click="dynamicArea = 'content'"/>
          <D1Button size="sm" outline label="area: unknown" @click="dynamicArea = 'unknown'"/>
          <D1Button size="sm" outline label="area: undefined" @click="dynamicArea = undefined"/>
        </DemoFlex>
        <DemoValue label="Active Tag & Area" :value="`tag=${dynamicTag} | area=${String(dynamicArea)}`"/>
        <DemoBox>
          <D1PageMain
            class="demo-page-main-page__frame"
            data-testid="demo-page-main-interactive"
            :tag="dynamicTag"
            :area="dynamicArea"
          >
            <div class="demo-page-main-page__sample">
              <D1Area area-default="fallback">
                <template #page>
                  <span>Resolved D1Area slot: #page</span>
                </template>
                <template #section>
                  <span>Resolved D1Area slot: #section</span>
                </template>
                <template #content>
                  <span>Resolved D1Area slot: #content</span>
                </template>
                <template #fallback>
                  <span>Resolved D1Area slot: #fallback (areaDefault)</span>
                </template>
                <template #default>
                  <span>Resolved D1Area slot: #default</span>
                </template>
              </D1Area>
            </div>
          </D1PageMain>
        </DemoBox>
      </D1Group>

      <D1Group label="Expose & Fallthrough Attributes / Events">
        <DemoFlex align="center">
          <D1Button label="Inspect elementHtml" size="sm" @click="inspectElement"/>
          <DemoValue label="Click count" :value="clickCount"/>
        </DemoFlex>
        <DemoBox>
          <D1PageMain
            ref="pageMainReference"
            class="demo-page-main-page__frame"
            tag="section"
            data-testid="demo-page-main-exposed"
            aria-label="Exposed page main region"
            @click="clickCount++"
          >
            <div class="demo-page-main-page__sample">
              Click anywhere in this D1PageMain to test fallthrough @click, aria-label, and expose().elementHtml
            </div>
          </D1PageMain>
        </DemoBox>
        <DemoValue label="Exposed elementHtml" :value="elementInfo"/>
      </D1Group>

      <D1Group label="Boundary & Multilingual Content">
        <DemoBox>
          <D1PageMain class="demo-page-main-page__frame" tag="div" data-testid="demo-page-main-empty"/>
        </DemoBox>
        <DemoBox>
          <D1PageMain class="demo-page-main-page__frame demo-page-main-page__narrow" tag="div">
            <div class="demo-page-main-page__sample">
              <div>0 | -5 | 12.5</div>
              <div>Tiếng Việt — Привет Мир — 🚀🔥</div>
              <div>&lt;img src=x onerror=alert(1)&gt;</div>
              <div>SupercalifragilisticexpialidociousPageMainBoundaryToken1234567890</div>
            </div>
          </D1PageMain>
        </DemoBox>
      </D1Group>

      <D1Group label="Lifecycle (Mount / Unmount)">
        <DemoFlex align="center">
          <D1Button
            size="sm"
            outline
            :label="isMounted ? 'Unmount PageMain' : 'Mount PageMain'"
            @click="isMounted = !isMounted"
          />
          <DemoValue label="Mounted" :value="isMounted"/>
        </DemoFlex>
        <DemoBox v-if="isMounted">
          <D1PageMain class="demo-page-main-page__frame" tag="div" area="lifecycle">
            <div class="demo-page-main-page__sample">
              <D1Area>
                <template #lifecycle>
                  <span>Lifecycle mounted PageMain area: #lifecycle</span>
                </template>
              </D1Area>
            </div>
          </D1PageMain>
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-page-main-page {
  &__frame {
    border: 1px dashed currentColor;
    border-radius: 8px;
  }

  &__padding-none {
    --d1-pageMain-paddingX: 0px;
    --d1-pageMain-paddingY: 0px;
  }

  &__spacing-large {
    --d1-pageMain-paddingX: 48px;
    --d1-pageMain-paddingY: 32px;
    --d1-pageMain-gap: 24px;
  }

  &__narrow {
    max-inline-size: 280px;
  }

  &__sample {
    padding: 12px 16px;
    border: 1px solid currentColor;
    border-radius: 6px;
    overflow-wrap: anywhere;
  }
}
</style>
