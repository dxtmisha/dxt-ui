<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1MapControlSearch } from './index'
import { MapControlSearchWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1MapControlSearchAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="MapControlSearchWikiStorybook"
    :component="D1MapControlSearch"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1MapControlSearch placeholder="Search on map" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
