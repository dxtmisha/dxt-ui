<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ArticleContent } from './index'
import { ArticleContentWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ArticleContentAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ArticleContentWikiStorybook"
    :component="D1ArticleContent"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
