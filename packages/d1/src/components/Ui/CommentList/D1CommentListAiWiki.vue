<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1CommentList } from './index'
import { CommentListWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CommentListAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CommentListWikiStorybook"
    :component="D1CommentList"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1CommentList :list="[{ id: 1, authorName: 'Anna', content: 'Great product.', replies: [{ id: 2, authorName: 'Support', content: 'Thank you!' }] }]"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
