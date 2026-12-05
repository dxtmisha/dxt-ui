<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CarouselPaginationItem } from './index'
import { CarouselPaginationItemWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CarouselPaginationItemAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CarouselPaginationItemWikiStorybook"
    :component="D1CarouselPaginationItem"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
