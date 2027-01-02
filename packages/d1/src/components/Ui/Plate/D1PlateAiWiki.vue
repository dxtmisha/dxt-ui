<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Plate } from './index'
import { PlateWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1PlateAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="PlateWikiStorybook"
    :component="D1Plate"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1Plate v-bind="args">
    <span>Plate content</span>
  </D1Plate>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
