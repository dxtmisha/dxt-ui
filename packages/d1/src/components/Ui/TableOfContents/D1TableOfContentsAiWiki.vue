<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1TableOfContents } from './index'
import { TableOfContentsWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1TableOfContentsAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="TableOfContentsWikiStorybook"
    :component="D1TableOfContents"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
