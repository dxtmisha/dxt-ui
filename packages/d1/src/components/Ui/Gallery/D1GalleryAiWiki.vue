<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Gallery } from './index'
import { GalleryWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
import { DxtTestButton } from '@dxtmisha/test'
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1GalleryAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="GalleryWikiStorybook"
    :component="D1Gallery"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1Gallery v-bind="args" :list="[{ image: 'https://picsum.photos/id/10/1200/800' }, { image: 'https://picsum.photos/id/11/1200/800' }]">
    <template #control="{ binds, openAt }">
      <DxtTestButton v-bind="binds" @click="openAt(1)">Open</DxtTestButton>
    </template>
  </D1Gallery>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
