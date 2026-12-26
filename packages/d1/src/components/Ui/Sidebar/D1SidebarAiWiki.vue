<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Sidebar } from './index'
import { SidebarWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1SidebarAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="SidebarWikiStorybook"
    :component="D1Sidebar"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1Sidebar v-bind="args" adaptive="staticAlways" aria-label="Menu">
    <p>Menu</p>
  </D1Sidebar>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
