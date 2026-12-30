<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1MapMarker } from './index'
import { MapMarkerWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1MapMarkerAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="MapMarkerWikiStorybook"
    :component="D1MapMarker"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1MapMarker id="office" :coordinates="{ latitude: 16.0544, longitude: 108.2022 }" title="Office" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
