<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChatReactions } from './index'
import { ChatReactionsWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChatReactionsAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChatReactionsWikiStorybook"
    :component="D1ChatReactions"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1ChatReactions :list="[{ value: '👍', count: 12, selected: true }, { value: '❤️', count: 4 }]" addable/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
