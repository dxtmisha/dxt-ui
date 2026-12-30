<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1MapControlZoom } from './index'
import { MapControlZoomWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1MapControlZoomAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="MapControlZoomWikiStorybook"
    :component="D1MapControlZoom"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1MapControlZoom :zoom="12" show-level />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
