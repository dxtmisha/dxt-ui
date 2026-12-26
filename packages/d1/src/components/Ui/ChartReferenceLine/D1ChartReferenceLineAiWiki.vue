<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartReferenceLine } from './index'
import { ChartReferenceLineWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartReferenceLineAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartReferenceLineWikiStorybook"
    :component="D1ChartReferenceLine"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
