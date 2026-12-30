<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1MapControlGeolocation } from './index'
import { MapControlGeolocationWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1MapControlGeolocationAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="MapControlGeolocationWikiStorybook"
    :component="D1MapControlGeolocation"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1MapControlGeolocation />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
