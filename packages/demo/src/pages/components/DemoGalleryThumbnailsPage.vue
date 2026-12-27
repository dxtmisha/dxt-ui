<script setup lang="ts">
import { ref } from 'vue'
import type { GalleryThumbnailsExpose } from '@dxtmisha/constructor/GalleryThumbnails'
import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoGallery } from '../../composables/useDemoPictures'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const list = toDemoGallery(6)
const longList = toDemoGallery(30)

const { eventName, onEvent } = useDemoEvent()
const selected = ref(1)
const selectedLong = ref(20)
const element = ref<GalleryThumbnailsExpose>()
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="GalleryThumbnails">
    <D1Section description="Strip of image previews with a selected item, arrows, Home and End on the keyboard, and automatic scrolling to the selection.">
      <D1Group label="Basic & v-model:selected">
        <D1GalleryThumbnails
          ref="element"
          v-model:selected="selected"
          :list="list"
          data-testid="demo-thumbnails-basic"
          @change="(value: number) => onEvent(`change ${value}`)"
        />
        <DemoFlex>
          <D1Button label="Select 4" size="sm" secondary data-testid="demo-thumbnails-set" @click="selected = 4"/>
          <D1Button label="setSelected(6)" size="sm" outline @click="element?.setSelected(6)"/>
          <DemoValue label="Selected" :value="selected" data-testid="demo-thumbnails-value"/>
          <DemoValue label="Last event" :value="eventName"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Overflow: 30 images, starts at 20">
        <div class="demo-thumbnails-page__narrow">
          <D1GalleryThumbnails v-model:selected="selectedLong" :list="longList" data-testid="demo-thumbnails-long"/>
        </div>
        <DemoValue label="Selected" :value="selectedLong"/>
      </D1Group>

      <D1Group label="Scoped #item slot">
        <D1GalleryThumbnails :list="list" data-testid="demo-thumbnails-slot">
          <template #item="{ index, selected: active }">
            <b>{{ index }}{{ active ? '✓' : '' }}</b>
          </template>
        </D1GalleryThumbnails>
      </D1Group>

      <D1Group label="Without keyboard control (control: false)">
        <D1GalleryThumbnails :list="list" :control="false" data-testid="demo-thumbnails-no-control"/>
      </D1Group>

      <D1Group label="Single and empty lists">
        <D1GalleryThumbnails :list="list.slice(0, 1)" aria-label="Single image"/>
        <D1GalleryThumbnails :list="[]" aria-label="No images"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-thumbnails-page {
  &__narrow {
    max-width: 320px;
  }
}
</style>
