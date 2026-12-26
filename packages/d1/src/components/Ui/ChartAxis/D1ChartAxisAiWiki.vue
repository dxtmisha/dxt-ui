<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChartAxis } from './index'
import { ChartAxisWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChartAxisAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChartAxisWikiStorybook"
    :component="D1ChartAxis"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
