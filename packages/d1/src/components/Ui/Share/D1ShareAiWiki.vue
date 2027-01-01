<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Share } from './index'
import { ShareWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1ShareAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="ShareWikiStorybook"
    :component="D1Share"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
