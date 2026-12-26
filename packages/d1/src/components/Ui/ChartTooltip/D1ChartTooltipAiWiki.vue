<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartTooltip } from './index'
import { ChartTooltipWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartTooltipAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartTooltipWikiStorybook"
    :component="D1ChartTooltip"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
