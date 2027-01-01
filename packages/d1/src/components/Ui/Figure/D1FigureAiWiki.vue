<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Figure } from './index'
import { FigureWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1FigureAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="FigureWikiStorybook"
    :component="D1Figure"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
