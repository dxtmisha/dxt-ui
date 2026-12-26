<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartGrid } from './index'
import { ChartGridWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartGridAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartGridWikiStorybook"
    :component="D1ChartGrid"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item" style="position: relative; width: 240px; height: 140px;">
  <D1ChartGrid v-bind="args" :tick-count-x="4" :tick-count-y="4"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
