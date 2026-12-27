<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Snippet } from './index'
import { SnippetWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1SnippetAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="SnippetWikiStorybook"
    :component="D1Snippet"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Snippet code value="npm install @dxtmisha/constructor"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
