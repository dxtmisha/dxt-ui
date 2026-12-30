<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Map } from './index'
import { MapWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1MapAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="MapWikiStorybook"
    :component="D1Map"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Map :center="{ latitude: 16.0544, longitude: 108.2022 }" :zoom="13" show-zoom show-scale />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
