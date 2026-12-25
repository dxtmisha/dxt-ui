<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1NavigationPanel } from './index'
import { NavigationPanelWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1NavigationPanelAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="NavigationPanelWikiStorybook"
    :component="D1NavigationPanel"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
