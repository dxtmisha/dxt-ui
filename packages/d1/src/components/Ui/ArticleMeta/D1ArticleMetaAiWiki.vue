<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ArticleMeta } from './index'
import { ArticleMetaWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ArticleMetaAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ArticleMetaWikiStorybook"
    :component="D1ArticleMeta"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
