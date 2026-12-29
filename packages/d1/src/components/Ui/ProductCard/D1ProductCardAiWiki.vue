<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ProductCard } from './index'
import { ProductCardWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ProductCardAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ProductCardWikiStorybook"
    :component="D1ProductCard"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
