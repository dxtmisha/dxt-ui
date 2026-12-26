<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartLegend } from './index'
import { ChartLegendWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartLegendAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartLegendWikiStorybook"
    :component="D1ChartLegend"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
