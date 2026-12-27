<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1GalleryThumbnails } from './index'
import { GalleryThumbnailsWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1GalleryThumbnailsAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="GalleryThumbnailsWikiStorybook"
    :component="D1GalleryThumbnails"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1GalleryThumbnails v-bind="args" :list="[{ image: 'https://picsum.photos/id/10/320/240' }, { image: 'https://picsum.photos/id/11/320/240' }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
