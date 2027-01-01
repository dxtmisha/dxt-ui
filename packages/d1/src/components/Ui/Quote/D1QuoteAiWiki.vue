<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Quote } from './index'
import { QuoteWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1QuoteAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="QuoteWikiStorybook"
    :component="D1Quote"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
