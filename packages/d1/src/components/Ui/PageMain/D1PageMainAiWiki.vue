<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1PageMain } from './index'
import { PageMainWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1PageMainAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="PageMainWikiStorybook"
    :component="D1PageMain"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1PageMain v-bind="args">
    Main page content goes here.
  </D1PageMain>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
