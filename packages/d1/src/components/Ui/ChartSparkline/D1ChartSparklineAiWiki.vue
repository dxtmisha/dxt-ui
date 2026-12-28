<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartSparkline } from './index'
import { ChartSparklineWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartSparklineAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartSparklineWikiStorybook"
    :component="D1ChartSparkline"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1ChartSparkline v-bind="args" aria-label="Trend" variant="area" :data="[12, 18, 15, 26, 22, 34]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
