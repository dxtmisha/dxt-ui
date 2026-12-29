<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Tag } from './index'
import { TagWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1TagAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="TagWikiStorybook"
    :component="D1Tag"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Tag dot label="In stock" />
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
