<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ArticleCard } from './index'
import { ArticleCardWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ArticleCardAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ArticleCardWikiStorybook"
    :component="D1ArticleCard"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
