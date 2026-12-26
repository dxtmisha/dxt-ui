<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CarouselMultiple } from './index'
import { CarouselMultipleWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CarouselMultipleAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CarouselMultipleWikiStorybook"
    :component="D1CarouselMultiple"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
