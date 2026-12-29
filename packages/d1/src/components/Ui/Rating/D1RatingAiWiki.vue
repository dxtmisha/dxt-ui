<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Rating } from './index'
import { RatingWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1RatingAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="RatingWikiStorybook"
    :component="D1Rating"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
