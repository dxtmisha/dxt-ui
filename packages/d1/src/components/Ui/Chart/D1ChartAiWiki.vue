<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Chart } from './index'
import { ChartWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartWikiStorybook"
    :component="D1Chart"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
