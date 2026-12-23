<script setup lang="ts">
import { DxtTestWiki } from '@dxtmisha/test'
import { D1Link } from './index'
import { LinkWikiStorybook } from './wiki'

// :component-import [!] System label / Системная метка
// :component-import [!] System label / Системная метка

defineOptions({
  name: 'D1LinkAiWiki'
})
</script>

<template>
  <DxtTestWiki
    design="D1"
    :wiki="LinkWikiStorybook"
    :component="D1Link"
  >
    <!-- :component-render [!] System label / Системная метка -->
    <template #render="{ args, classDemo }">
    <div :class="classDemo.item">
  <D1Link v-bind="args" label="Documentation" href="#docs" icon="home" icon-trailing="arrow_forward"/>
</div>
    </template>
    <!-- :component-render [!] System label / Системная метка -->
  </DxtTestWiki>
</template>

<style lang="scss"></style>
