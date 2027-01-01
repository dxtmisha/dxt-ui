<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChatListItem } from './index'
import { ChatListItemWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChatListItemAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChatListItemWikiStorybook"
    :component="D1ChatListItem"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1ChatListItem name="Anna" message="See you tomorrow!" time="12:30" :unread="2"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
