<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Chat } from './index'
import { ChatWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChatAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChatWikiStorybook"
    :component="D1Chat"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Chat
    empty-title="Start a conversation"
    :suggestions="[{ value: 'help', label: 'Explain architecture' }]"
  />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
