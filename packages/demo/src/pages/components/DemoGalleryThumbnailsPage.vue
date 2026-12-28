<script setup lang="ts">
import { ref } from 'vue'
import type { GalleryThumbnailsExpose } from '@dxtmisha/constructor/GalleryThumbnails'
import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoGallery } from '../../composables/useDemoPictures'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const list = toDemoGallery(6)
const longList = toDemoGallery(30)

const { eventName, onEvent } = useDemoEvent()
const selected = ref(1)
const selectedLong = ref(20)
const element = ref<GalleryThumbnailsExpose>()
const read = ref('not read')
const changes = ref(0)

const dynamicList = ref(toDemoGallery(6))
const dynamicSelected = ref(6)

const previewList = toDemoGallery(3).map((item, index) => ({
  image: item.image,
  thumbnail: toDemoGallery(6)[index + 3]!.image
}))

const brokenList = [
  { image: '/demo-broken-image.jpg', alt: 'Broken photo' },
  { image: toDemoGallery(1)[0]!.image }
]

const handleChange = (value: number): void => {
  changes.value += 1
  onEvent(`change ${value}`)
}
</script>

<template>
  <D1Page label="GalleryThumbnails">
    <D1Section description="Strip of image previews with a selected item, arrows, Home and End on the keyboard, and automatic scrolling to the selection.">
      <D1Group label="Basic & v-model:selected">
        <D1GalleryThumbnails
          ref="element"
          v-model:selected="selected"
          :list="list"
          data-testid="demo-thumbnails-basic"
          @change="handleChange"
        />
        <DemoFlex>
          <D1Button label="Select 4" size="sm" secondary data-testid="demo-thumbnails-set" @click="selected = 4"/>
          <D1Button label="setSelected(6)" size="sm" outline @click="element?.setSelected(6)"/>
          <D1Button label="getSelected()" size="sm" outline data-testid="demo-thumbnails-read" @click="read = String(element?.getSelected())"/>
          <DemoValue label="Selected" :value="selected" data-testid="demo-thumbnails-value"/>
          <DemoValue label="getSelected" :value="read"/>
          <DemoValue label="Change events" :value="changes"/>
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

      <D1Group label="Changing list: selection stays inside it">
        <D1GalleryThumbnails v-model:selected="dynamicSelected" :list="dynamicList" data-testid="demo-thumbnails-dynamic"/>
        <DemoFlex>
          <D1Button label="remove last" size="sm" secondary data-testid="demo-thumbnails-remove" @click="dynamicList = dynamicList.slice(0, -1)"/>
          <D1Button label="add image" size="sm" secondary data-testid="demo-thumbnails-add" @click="dynamicList = toDemoGallery(dynamicList.length + 1)"/>
          <D1Button label="clear" size="sm" outline data-testid="demo-thumbnails-clear" @click="dynamicList = []"/>
          <DemoValue label="Images" :value="dynamicList.length"/>
          <DemoValue label="Selected" :value="dynamicSelected"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="One-way selected, given as a string">
        <D1GalleryThumbnails :list="list" selected="3" data-testid="demo-thumbnails-string"/>
      </D1Group>

      <D1Group label="Separate preview source (thumbnail) and imageAttrs">
        <D1GalleryThumbnails :list="previewList" :image-attrs="{ size: 'contain' }" data-testid="demo-thumbnails-preview"/>
      </D1Group>

      <D1Group label="Custom texts, broken image and no alt">
        <D1GalleryThumbnails :list="brokenList" text-thumbnails="Choose a photo" text-slide="Photo [index]" data-testid="demo-thumbnails-broken"/>
      </D1Group>

      <D1Group label="Right-to-left">
        <div class="demo-thumbnails-page__narrow" dir="rtl">
          <D1GalleryThumbnails :list="longList" :selected="20" data-testid="demo-thumbnails-rtl"/>
        </div>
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
