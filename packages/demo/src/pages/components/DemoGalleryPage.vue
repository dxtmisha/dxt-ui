<script setup lang="ts">
import { ref } from 'vue'
import type { GalleryExpose } from '@dxtmisha/constructor/Gallery'
import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoGallery } from '../../composables/useDemoPictures'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const list = toDemoGallery(6)

const { eventName, onEvent } = useDemoEvent()
const open = ref(false)
const selected = ref(1)
const element = ref<GalleryExpose>()
const events = ref<string[]>([])

const log = (event: string): void => {
  onEvent(event)
  events.value = [event, ...events.value].slice(0, 8)
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="Gallery">
    <D1Section description="Full-screen image viewer: swipe or arrows between images, zoom by buttons, wheel, pinch and double click, thumbnails, captions. Keyboard: arrows, +, -, 0, Escape.">
      <D1Group label="Previews as triggers, v-model:open and v-model:selected">
        <D1Gallery
          ref="element"
          v-model:open="open"
          v-model:selected="selected"
          :list="list"
          @change="(value: number) => log(`change ${value}`)"
          @zoom="(value: number) => log(`zoom ${value}`)"
          @window="({ open: value }: { open: boolean }) => log(`window ${value}`)"
        >
          <template #control="{ openAt }">
            <div class="demo-gallery-page__grid" data-testid="demo-gallery-basic">
              <button
                v-for="(item, index) in list"
                :key="item.key"
                type="button"
                class="demo-gallery-page__preview"
                :data-testid="`demo-gallery-preview-${index + 1}`"
                @click="openAt(index + 1)"
              >
                <img :src="item.thumbnail" :alt="item.alt">
              </button>
            </div>
          </template>
        </D1Gallery>
        <DemoFlex>
          <D1Button label="open = true" size="sm" secondary data-testid="demo-gallery-model" @click="open = true"/>
          <D1Button label="toOpen(3)" size="sm" outline data-testid="demo-gallery-method" @click="element?.toOpen(3)"/>
          <DemoValue label="Open" :value="open" data-testid="demo-gallery-open"/>
          <DemoValue label="Selected" :value="selected" data-testid="demo-gallery-selected"/>
          <DemoValue label="Last event" :value="eventName"/>
          <DemoValue label="Events" :value="events.join(' | ')"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Loop and caption slot">
        <D1Gallery :list="list" loop>
          <template #control="{ openAt }">
            <D1Button label="Open with loop" data-testid="demo-gallery-loop" @click="openAt(6)"/>
          </template>
          <template #caption="{ item, index }">
            <b>{{ index }}.</b> {{ item.alt }}
          </template>
        </D1Gallery>
      </D1Group>

      <D1Group label="Minimal: no thumbnails, counter, arrows or zoom buttons">
        <D1Gallery :list="list" :show-thumbnails="false" :show-counter="false" :show-arrows="false" :show-zoom-controls="false">
          <template #control="{ openAt }">
            <D1Button label="Open minimal" secondary data-testid="demo-gallery-minimal" @click="openAt(1)"/>
          </template>
        </D1Gallery>
      </D1Group>

      <D1Group label="Single image">
        <D1Gallery :list="list.slice(0, 1)">
          <template #control="{ openAt }">
            <D1Button label="Open single" secondary data-testid="demo-gallery-single" @click="openAt(1)"/>
          </template>
        </D1Gallery>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-gallery-page {
  &__grid {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  &__preview {
    width: 120px;
    height: 120px;
    padding: 0;
    cursor: zoom-in;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }
}
</style>
