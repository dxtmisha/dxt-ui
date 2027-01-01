<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Ticker } from './index'
import { TickerWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1TickerAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="TickerWikiStorybook"
    :component="D1Ticker"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
