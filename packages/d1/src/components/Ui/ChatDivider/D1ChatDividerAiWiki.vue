<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1ChatDivider } from './index'
import { ChatDividerWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ChatDividerAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ChatDividerWikiStorybook"
    :component="D1ChatDivider"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1ChatDivider type="unread"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
