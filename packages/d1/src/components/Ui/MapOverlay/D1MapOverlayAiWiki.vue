<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1MapOverlay } from './index'
import { MapOverlayWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1MapOverlayAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="MapOverlayWikiStorybook"
    :component="D1MapOverlay"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1MapOverlay id="zone" type="circle" :center="{ latitude: 16.0544, longitude: 108.2022 }" :radius="1000" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
