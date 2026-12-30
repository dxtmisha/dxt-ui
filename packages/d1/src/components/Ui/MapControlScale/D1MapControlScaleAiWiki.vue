<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1MapControlScale } from './index'
import { MapControlScaleWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1MapControlScaleAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="MapControlScaleWikiStorybook"
    :component="D1MapControlScale"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1MapControlScale :latitude="16.0544" :zoom="13" unit="metric" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
