<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CardMedia } from './index'
import { CardMediaWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CardMediaAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CardMediaWikiStorybook"
    :component="D1CardMedia"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
