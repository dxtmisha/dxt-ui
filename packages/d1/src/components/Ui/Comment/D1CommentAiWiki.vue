<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Comment } from './index'
import { CommentWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1CommentAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="CommentWikiStorybook"
    :component="D1Comment"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Comment author-name="Anna" content="Fast delivery!" :rating="5" likeable replyable/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
