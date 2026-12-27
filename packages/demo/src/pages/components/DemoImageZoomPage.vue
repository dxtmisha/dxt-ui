<script setup lang="ts">
import { ref } from 'vue'
import type { ImageZoomDetail, ImageZoomExpose } from '@dxtmisha/constructor/ImageZoom'
import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoPicture } from '../../composables/useDemoPictures'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const picture = toDemoPicture(1)
const vertical = toDemoPicture(2, 900, 1400)

const { eventName, onEvent } = useDemoEvent()
const zoom = ref(1)
const source = ref(picture)
const eventCount = ref(0)
const element = ref<ImageZoomExpose>()

const handleZoom = (detail: ImageZoomDetail): void => {
  eventCount.value += 1
  onEvent(`zoom ${JSON.stringify(detail)}`)
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="ImageZoom">
    <D1Section description="Zoomable image: buttons, mouse wheel, trackpad and touch pinch, double click, drag panning, and keyboard (+, -, 0, Enter, arrows).">
      <D1Group label="Basic & v-model:zoom">
        <D1ImageZoom
          ref="element"
          v-model:zoom="zoom"
          class="demo-image-zoom-page__box"
          :image="source"
          alt="Numbered grid"
          data-testid="demo-zoom-basic"
          @zoom="handleZoom"
        />
        <DemoFlex>
          <D1Button label="Zoom 3" size="sm" secondary data-testid="demo-zoom-set" @click="zoom = 3"/>
          <D1Button label="toggle source" size="sm" secondary data-testid="demo-zoom-source" @click="source = source === picture ? vertical : picture"/>
          <D1Button label="zoomIn()" size="sm" outline @click="element?.zoomIn()"/>
          <D1Button label="zoomOut()" size="sm" outline @click="element?.zoomOut()"/>
          <D1Button label="reset()" size="sm" outline @click="element?.reset()"/>
          <DemoValue label="Zoom" :value="zoom" data-testid="demo-zoom-value"/>
          <DemoValue label="Zoom events" :value="eventCount"/>
          <DemoValue label="Last event" :value="eventName"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Limits: maxZoom 8, zoomStep 1, doubleClickZoom 4">
        <D1ImageZoom
          class="demo-image-zoom-page__box"
          :image="vertical"
          alt="Vertical grid"
          :max-zoom="8"
          :zoom-step="1"
          :double-click-zoom="4"
          data-testid="demo-zoom-limits"
        />
      </D1Group>

      <D1Group label="Disabled">
        <D1ImageZoom class="demo-image-zoom-page__box" :image="picture" alt="Disabled grid" disabled data-testid="demo-zoom-disabled"/>
      </D1Group>

      <D1Group label="Without buttons and wheel">
        <D1ImageZoom class="demo-image-zoom-page__box" :image="picture" alt="Gestures only" :show-controls="false" :wheel="false" data-testid="demo-zoom-bare"/>
      </D1Group>

      <D1Group label="Slots: default and controls">
        <D1ImageZoom class="demo-image-zoom-page__box" aria-label="Zoomable card" data-testid="demo-zoom-slots">
          <template #default="{ zoom: scale }">
            <div class="demo-image-zoom-page__card">Custom content, scale {{ scale }}</div>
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

  &__card {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
  }
}
</style>
