<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Drawer } from './index'
import { DrawerWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
import { DxtTestButton } from '@dxtmisha/test'
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1DrawerAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="DrawerWikiStorybook"
    :component="D1Drawer"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ classDemo }">
    <div :class="classDemo.item">
  <D1Drawer position="right">
    <template #control="{ binds }">
      <DxtTestButton v-bind="binds">Open Drawer</DxtTestButton>
    </template>
    <p>Panel content</p>
  </D1Drawer>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
