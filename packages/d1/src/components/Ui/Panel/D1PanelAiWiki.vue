<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Panel } from './index'
import { PanelWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1PanelAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="PanelWikiStorybook"
    :component="D1Panel"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1Panel v-bind="args">
    <span>Panel content</span>
  </D1Panel>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
