<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ImageZoom } from './index'
import { ImageZoomWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ImageZoomAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ImageZoomWikiStorybook"
    :component="D1ImageZoom"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1ImageZoom v-bind="args" :image="'https://picsum.photos/640/480'" alt="Example" style="width: 320px; height: 240px;"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
