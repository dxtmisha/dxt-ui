<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1MapControlMapType } from './index'
import { MapControlMapTypeWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1MapControlMapTypeAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="MapControlMapTypeWikiStorybook"
    :component="D1MapControlMapType"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1MapControlMapType mode="buttons" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
