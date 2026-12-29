<script setup lang="ts">
import { onUnmounted, ref } from 'vue'
import type { GalleryExpose } from '@dxtmisha/constructor/Gallery'
import { useDemoEvent } from '../../composables/useDemoEvent'
import { toDemoGallery } from '../../composables/useDemoPictures'
import DemoFlex from '../../components/DemoFlex.vue'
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

const methods = ref<GalleryExpose>()
const methodsList = ref(toDemoGallery(6))
const methodsSelected = ref(2)
const methodsState = ref('not read')

const readState = (): void => {
  methodsState.value = `open ${methods.value?.getOpen()}, selected ${methods.value?.getSelected()}`
}

const addImage = (): void => {
  methodsList.value = toDemoGallery(methodsList.value.length + 1)
}

const removeImage = (): void => {
  methodsList.value = methodsList.value.slice(0, -1)
}

const alignments = ['left', 'center', 'right'] as const
const alignment = ref<typeof alignments[number]>('left')

const longList = toDemoGallery(30).map(item => ({
  ...item,
  caption: `${item.alt}. A long caption that has to wrap onto several lines without covering the whole photo. `.repeat(6)
    + 'Unbrokenwordunbrokenwordunbrokenwordunbrokenwordunbrokenword 📷 Tiếng Việt'
}))

const brokenList = [
  { image: '/demo-broken-image.jpg', alt: 'Broken photo', caption: 'This photo cannot be loaded' },
  { image: toDemoGallery(1)[0]!.image }
]

/** PNG images of an external source, only the items with `download` get the button / PNG-изображения из внешнего источника, кнопка есть только у элементов с `download` */
const pngList = [
  {
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/47/PNG_transparency_demonstration_1.png',
    alt: 'Transparent dice',
    caption: 'Transparent PNG, the file of this site is downloaded',
    download: '/image-demo.pdf'
  },
  {
    image: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/PNG_Test.png',
    alt: 'PNG test pattern',
    caption: 'A file of another site opens in a new tab',
    download: 'https://upload.wikimedia.org/wikipedia/commons/6/6a/PNG_Test.png'
  },
  {
    image: 'https://upload.wikimedia.org/wikipedia/commons/4/47/PNG_transparency_demonstration_1.png',
    alt: 'Dice without a file',
    caption: 'No download property, no button'
  }
]

/** Files of the demo site mixed with an image / Файлы демо-сайта вперемешку с изображением */
const fileList = [
  { image: '/image-demo.pdf', alt: 'PDF document', caption: 'PDF' },
  { image: '/demo-notes.txt', alt: 'Text notes', caption: 'Text file' },
  { image: '/demo-table.csv', alt: 'Table', caption: 'Table' },
  { image: '/demo-archive.zip', alt: 'Archive', caption: 'Archive' },
  { image: toDemoGallery(1)[0]!.image, alt: 'Photo among files', caption: 'A photo has no button without download' }
]

const rtl = ref(false)

const toggleDirection = (): void => {
  rtl.value = !rtl.value
  document.documentElement.dir = rtl.value ? 'rtl' : 'ltr'
}

onUnmounted(() => {
  if (rtl.value) {
    document.documentElement.dir = 'ltr'
  }
})
</script>

<template>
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
                <img :src="item.image" :alt="item.alt">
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

      <D1Group label="Minimal: no thumbnails, counter, arrows or zooming">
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

      <D1Group label="Exposed methods, maxZoom 8, zoomStep 1 and a changing list (controls are inside the viewer)">
        <D1Gallery
          ref="methods"
          v-model:selected="methodsSelected"
          :list="methodsList"
          :max-zoom="8"
          :zoom-step="1"
          @change="(value: number) => log(`change ${value}`)"
          @zoom="(value: number) => log(`zoom ${value}`)"
        >
          <template #control="{ openAt }">
            <D1Button label="Open with method controls" data-testid="demo-gallery-methods" @click="openAt(methodsSelected)"/>
          </template>
          <template #caption>
            <DemoFlex>
              <D1Button label="previous()" size="sm" secondary data-testid="demo-gallery-previous" @click="methods?.previous()"/>
              <D1Button label="next()" size="sm" secondary data-testid="demo-gallery-next" @click="methods?.next()"/>
              <D1Button label="setSelected(5)" size="sm" secondary data-testid="demo-gallery-set" @click="methods?.setSelected(5)"/>
              <D1Button label="zoomIn()" size="sm" secondary data-testid="demo-gallery-zoom-in" @click="methods?.zoomIn()"/>
              <D1Button label="zoomOut()" size="sm" secondary data-testid="demo-gallery-zoom-out" @click="methods?.zoomOut()"/>
              <D1Button label="resetZoom()" size="sm" secondary data-testid="demo-gallery-zoom-reset" @click="methods?.resetZoom()"/>
              <D1Button label="add image" size="sm" outline data-testid="demo-gallery-add" @click="addImage"/>
              <D1Button label="remove last" size="sm" outline data-testid="demo-gallery-remove" @click="removeImage"/>
              <D1Button label="read state" size="sm" outline data-testid="demo-gallery-read" @click="readState"/>
              <D1Button label="toClose()" size="sm" outline data-testid="demo-gallery-close" @click="methods?.toClose()"/>
              <D1Input label="Keys typed here stay in the field" data-testid="demo-gallery-input"/>
              <DemoValue label="State" :value="methodsState" data-testid="demo-gallery-state"/>
              <DemoValue label="Events" :value="events.join(' | ')"/>
            </DemoFlex>
          </template>
        </D1Gallery>
        <DemoValue label="Selected" :value="methodsSelected"/>
      </D1Group>

      <D1Group label="Caption alignment (collageBarAttrs.textAlign)">
        <DemoFlex>
          <D1Button
            v-for="value in alignments"
            :key="value"
            :label="value"
            size="sm"
            :secondary="alignment !== value"
            :aria-pressed="alignment === value"
            :data-testid="`demo-gallery-align-${value}`"
            @click="alignment = value"
          />
        </DemoFlex>
        <D1Gallery :list="list" :collage-bar-attrs="{ textAlign: alignment }">
          <template #control="{ openAt }">
            <D1Button label="Open aligned caption" data-testid="demo-gallery-aligned" @click="openAt(1)"/>
          </template>
        </D1Gallery>
      </D1Group>

      <D1Group label="30 images with long captions">
        <D1Gallery :list="longList" :selected="20">
          <template #control="{ openAt }">
            <D1Button label="Open long captions" data-testid="demo-gallery-long" @click="openAt(20)"/>
          </template>
        </D1Gallery>
      </D1Group>

      <D1Group label="Broken image, no alt and caption, empty list">
        <D1Gallery :list="brokenList">
          <template #control="{ openAt }">
            <D1Button label="Open broken" secondary data-testid="demo-gallery-broken" @click="openAt(1)"/>
          </template>
        </D1Gallery>
        <D1Gallery :list="[]">
          <template #control="{ openAt }">
            <D1Button label="Open empty" secondary data-testid="demo-gallery-empty" @click="openAt(1)"/>
          </template>
        </D1Gallery>
      </D1Group>

      <D1Group label="Custom texts, close icon and thumbnail attributes">
        <D1Gallery
          :list="list"
          aria-label="Holiday photos"
          icon-close="arrow_back"
          text-gallery-counter="[index] of [count]"
          text-slide="Photo [index]"
          text-zoom-in="Closer"
          text-zoom-out="Farther"
          text-zoom-reset="Fit"
          :gallery-thumbnails-attrs="{ ariaLabel: 'Choose a photo' }"
        >
          <template #control="{ openAt }">
            <D1Button label="Open custom texts" secondary data-testid="demo-gallery-texts" @click="openAt(1)"/>
          </template>
        </D1Gallery>
      </D1Group>

      <D1Group label="PNG images and the download button (item.download)">
        <D1Gallery :list="pngList">
          <template #control="{ openAt }">
            <D1Button label="Open PNG" data-testid="demo-gallery-png" @click="openAt(1)"/>
          </template>
        </D1Gallery>
      </D1Group>

      <D1Group label="PDF and other files: icon in the middle and automatic download button">
        <D1Gallery :list="fileList">
          <template #control="{ openAt }">
            <D1Button label="Open files" data-testid="demo-gallery-files" @click="openAt(1)"/>
          </template>
        </D1Gallery>
      </D1Group>

      <D1Group label="Interface hides after 1.5 s without actions, the download button is always shown">
        <D1Gallery :list="list" :hide-delay="1500" show-download>
          <template #control="{ openAt }">
            <D1Button label="Open auto hide" data-testid="demo-gallery-hide" @click="openAt(1)"/>
          </template>
        </D1Gallery>
      </D1Group>

      <D1Group label="No auto hide and no hide button">
        <D1Gallery :list="list" :hide-delay="0" :show-hide-button="false">
          <template #control="{ openAt }">
            <D1Button label="Open static" secondary data-testid="demo-gallery-static" @click="openAt(1)"/>
          </template>
        </D1Gallery>
      </D1Group>

      <D1Group label="Right-to-left page">
        <DemoFlex>
          <D1Button label="toggle page direction" size="sm" secondary data-testid="demo-gallery-direction" @click="toggleDirection"/>
          <DemoValue label="Direction" :value="rtl ? 'rtl' : 'ltr'"/>
        </DemoFlex>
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
