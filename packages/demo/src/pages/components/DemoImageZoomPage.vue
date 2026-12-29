<script setup lang="ts">
import { ref } from 'vue'
import type { ImageZoomDetail, ImageZoomExpose } from '@dxtmisha/constructor/ImageZoom'
import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoPicture } from '../../composables/useDemoPictures'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const picture = toDemoPicture(1)
const vertical = toDemoPicture(2)

const { eventName, onEvent } = useDemoEvent()
const zoom = ref(1)
const source = ref(picture)
const eventCount = ref(0)
const element = ref<ImageZoomExpose>()
const read = ref('not read')
const updateCount = ref(0)

const readState = (): void => {
  read.value = `zoom ${element.value?.getZoom()}, zoomed ${element.value?.isZoomed()}`
}

const handleZoom = (detail: ImageZoomDetail): void => {
  eventCount.value += 1
  onEvent(`zoom ${JSON.stringify(detail)}`)
}
</script>

<template>
  <D1Page label="ImageZoom">
    <D1Section description="Zoomable image: buttons, mouse wheel, trackpad and touch pinch, double click, drag panning, and keyboard (+, -, 0, Enter, arrows).">
      <D1Group label="Basic & v-model:zoom">
        <D1ImageZoom
          ref="element"
          v-model:zoom="zoom"
          class="demo-image-zoom-page__box"
          :image="source"
          alt="Landscape photo"
          data-testid="demo-zoom-basic"
          @zoom="handleZoom"
          @update:zoom="updateCount += 1"
        />
        <DemoFlex>
          <D1Button label="Zoom 3" size="sm" secondary data-testid="demo-zoom-set" @click="zoom = 3"/>
          <D1Button label="toggle source" size="sm" secondary data-testid="demo-zoom-source" @click="source = source === picture ? vertical : picture"/>
          <D1Button label="zoomIn()" size="sm" outline @click="element?.zoomIn()"/>
          <D1Button label="zoomOut()" size="sm" outline @click="element?.zoomOut()"/>
          <D1Button label="reset()" size="sm" outline @click="element?.reset()"/>
          <D1Button label="setZoom(2.5)" size="sm" outline data-testid="demo-zoom-method" @click="element?.setZoom(2.5)"/>
          <D1Button label="getZoom() / isZoomed()" size="sm" outline data-testid="demo-zoom-read" @click="readState"/>
          <DemoValue label="Zoom" :value="zoom" data-testid="demo-zoom-value"/>
          <DemoValue label="Read" :value="read"/>
          <DemoValue label="update:zoom events" :value="updateCount"/>
          <DemoValue label="Zoom events" :value="eventCount"/>
          <DemoValue label="Last event" :value="eventName"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Limits: maxZoom 8, zoomStep 1, doubleClickZoom 4">
        <D1ImageZoom
          class="demo-image-zoom-page__box"
          :image="vertical"
          alt="Vertical photo"
          :max-zoom="8"
          :zoom-step="1"
          :double-click-zoom="4"
          data-testid="demo-zoom-limits"
        />
      </D1Group>

      <D1Group label="Disabled">
        <D1ImageZoom class="demo-image-zoom-page__box" :image="picture" alt="Disabled photo" disabled data-testid="demo-zoom-disabled"/>
      </D1Group>

      <D1Group label="Without buttons and wheel">
        <D1ImageZoom class="demo-image-zoom-page__box" :image="picture" alt="Gestures only" :show-controls="false" :wheel="false" data-testid="demo-zoom-bare"/>
      </D1Group>

      <D1Group label="Slots: default and controls">
        <D1ImageZoom class="demo-image-zoom-page__box" aria-label="Zoomable card" data-testid="demo-zoom-slots">
          <template #default="{ zoom: scale }">
            <div class="demo-image-zoom-page__card">
              Custom content, scale {{ scale }}
              <D1Input label="Keys typed here stay in the field" data-testid="demo-zoom-input"/>
            </div>
          </template>
          <template #controls="{ zoom: scale, zoomIn, reset }">
            <DemoFlex>
              <D1Button label="+" size="sm" aria-label="Zoom in custom content" @click="zoomIn"/>
              <D1Button label="1:1" size="sm" secondary aria-label="Reset custom content" @click="reset"/>
              <DemoValue label="Scale" :value="scale"/>
            </DemoFlex>
          </template>
        </D1ImageZoom>
      </D1Group>

      <D1Group label="minZoom 1.5 and one-way zoom 2">
        <D1ImageZoom class="demo-image-zoom-page__box" :image="picture" alt="Minimum 1.5" :min-zoom="1.5" data-testid="demo-zoom-min"/>
        <D1ImageZoom class="demo-image-zoom-page__box" :image="picture" alt="Starts at 2" :zoom="2" data-testid="demo-zoom-one-way"/>
      </D1Group>

      <D1Group label="Custom texts, icons and button attributes">
        <D1ImageZoom
          class="demo-image-zoom-page__box"
          :image="picture"
          alt="Custom buttons"
          text-zoom-area="Photo of a forest"
          text-zoom-in="Closer"
          text-zoom-out="Farther"
          text-zoom-reset="Fit"
          icon-zoom-in="add"
          icon-zoom-out="remove"
          icon-zoom-reset="close"
          :button-zoom-in-attrs="{ outline: true }"
          data-testid="demo-zoom-texts"
        />
      </D1Group>

      <D1Group label="Broken image, no image and a small box">
        <D1ImageZoom class="demo-image-zoom-page__box" image="/demo-broken-image.jpg" alt="Broken photo" data-testid="demo-zoom-broken"/>
        <D1ImageZoom class="demo-image-zoom-page__box" data-testid="demo-zoom-empty"/>
        <D1ImageZoom class="demo-image-zoom-page__small" :image="vertical" alt="Small box" data-testid="demo-zoom-small"/>
      </D1Group>

      <D1Group label="Right-to-left">
        <div dir="rtl">
          <D1ImageZoom class="demo-image-zoom-page__box" :image="picture" alt="Right-to-left photo" data-testid="demo-zoom-rtl"/>
        </div>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-image-zoom-page {
  &__box {
    width: 100%;
    max-width: 640px;
    height: 360px;
  }

  &__small {
    width: 180px;
    height: 140px;
  }

  &__card {
    display: flex;
    flex-direction: column;
    gap: 8px;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }
}
</style>
