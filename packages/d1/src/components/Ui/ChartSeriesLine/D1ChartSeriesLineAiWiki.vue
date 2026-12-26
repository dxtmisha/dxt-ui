<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartSeriesLine } from './index'
import { ChartSeriesLineWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartSeriesLineAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartSeriesLineWikiStorybook"
    :component="D1ChartSeriesLine"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
