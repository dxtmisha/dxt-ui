<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChatMessage } from './index'
import { ChatMessageWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChatMessageAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChatMessageWikiStorybook"
    :component="D1ChatMessage"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1ChatMessage
    role="assistant"
    author-name="Assistant"
    author-badge="AI"
    content="Ready to help with your workspace."
    time="Just now"
    copyable
    quotable
  />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
