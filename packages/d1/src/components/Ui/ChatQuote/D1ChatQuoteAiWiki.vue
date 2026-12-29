<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChatQuote } from './index'
import { ChatQuoteWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChatQuoteAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChatQuoteWikiStorybook"
    :component="D1ChatQuote"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1ChatQuote text="Selected excerpt from reply" inline removable/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
